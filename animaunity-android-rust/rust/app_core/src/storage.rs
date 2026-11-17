use std::collections::HashMap;
use std::fs::{self, File, OpenOptions};
use std::io::{ErrorKind, Read, Write};
use std::path::{Component, Path, PathBuf};
use std::sync::atomic::{AtomicBool, AtomicU64, Ordering};
use std::sync::{Arc, Mutex, OnceLock};

use aes_gcm::aead::{Aead, AeadCore, KeyInit, OsRng, Payload};
use aes_gcm::{Aes256Gcm, Nonce};
use serde::{Deserialize, Serialize};
use zeroize::Zeroizing;

const SESSION_FILE_NAME: &str = "session.enc";
const TEMP_FILE_PREFIX: &str = "session.enc.tmp";
const MAGIC_PREFIX: &[u8; 4] = b"AUSE";
const FORMAT_VERSION_V1: u8 = 0x01;
const HEADER_V1: &[u8; 5] = b"AUSE\x01";
const NONCE_LEN: usize = 12;
const GCM_TAG_LEN: usize = 16;
const MIN_JSON_LEN: usize = 2; // "{}"
const MIN_SESSION_V1_BYTES: usize = HEADER_V1.len() + NONCE_LEN + MIN_JSON_LEN + GCM_TAG_LEN; // 35 bytes
const MAX_SESSION_BYTES: u64 = 65_536; // 64 KiB hard cap
const MASTER_KEY_LEN: usize = 32;
const MASTER_KEY_HEX_LEN: usize = 64;

static STORAGE_REGISTRY: OnceLock<Mutex<HashMap<PathBuf, Arc<SessionStorage>>>> = OnceLock::new();
static TEMP_NONCE_COUNTER: AtomicU64 = AtomicU64::new(1);

#[derive(uniffi::Record, Serialize, Deserialize, Debug, Clone)]
pub struct AuthUser {
    pub id: String,
    pub name: String,
    pub email: String,
    pub role: String,
    pub email_verified_at: Option<String>,
    pub created_at: Option<String>,
    pub avatar_url: Option<String>,

    #[serde(default)]
    pub bio: Option<String>,
    #[serde(default)]
    pub phone: Option<String>,
    #[serde(default)]
    pub date_of_birth: Option<String>,
    #[serde(default)]
    pub gender: Option<String>,
    #[serde(default)]
    pub city: Option<String>,
    #[serde(default)]
    pub country: Option<String>,
    #[serde(default)]
    pub profile_version: Option<i64>,
    #[serde(default)]
    pub deleted_at: Option<String>,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct SessionTokens {
    pub access_token: String,
    pub refresh_token: String,
    pub user: Option<AuthUser>,
    #[serde(default)]
    pub mfa_verified: bool,
}

pub fn get_session_file_path(storage_dir: &str) -> PathBuf {
    PathBuf::from(storage_dir).join(SESSION_FILE_NAME)
}

pub(crate) struct SessionStorage {
    lock: Mutex<()>,
    epoch: AtomicU64,
    temp_cleaned: AtomicBool,
}

impl SessionStorage {
    fn new() -> Self {
        Self {
            lock: Mutex::new(()),
            epoch: AtomicU64::new(1),
            temp_cleaned: AtomicBool::new(false),
        }
    }

    #[cfg(test)]
    pub(crate) fn new_isolated() -> Self {
        Self::new()
    }

    #[cfg(test)]
    pub(crate) fn current_epoch(&self) -> u64 {
        self.epoch.load(Ordering::SeqCst)
    }
}

struct TempFileGuard {
    path: PathBuf,
    committed: bool,
}

impl TempFileGuard {
    fn new(path: PathBuf) -> Self {
        Self {
            path,
            committed: false,
        }
    }

    fn mark_committed(&mut self) {
        self.committed = true;
    }
}

impl Drop for TempFileGuard {
    fn drop(&mut self) {
        if !self.committed {
            let _ = fs::remove_file(&self.path);
        }
    }
}

fn registry() -> &'static Mutex<HashMap<PathBuf, Arc<SessionStorage>>> {
    STORAGE_REGISTRY.get_or_init(|| Mutex::new(HashMap::new()))
}

fn bind_cipher(master_key: &[u8]) -> Result<Aes256Gcm, String> {
    if master_key.len() != MASTER_KEY_LEN {
        return Err("Panjang kunci enkripsi sesi tidak valid".to_string());
    }
    Aes256Gcm::new_from_slice(master_key)
        .map_err(|_| "Kunci enkripsi sesi tidak dapat diinisialisasi".to_string())
}

fn decode_hex_key(master_key_hex: &str) -> Result<Zeroizing<Vec<u8>>, String> {
    if master_key_hex.len() != MASTER_KEY_HEX_LEN {
        return Err("Panjang kunci enkripsi sesi tidak valid".to_string());
    }
    let decoded = hex::decode(master_key_hex)
        .map_err(|_| "Format kunci enkripsi sesi tidak valid".to_string())?;
    if decoded.len() != MASTER_KEY_LEN {
        return Err("Panjang kunci enkripsi sesi tidak valid".to_string());
    }
    Ok(Zeroizing::new(decoded))
}

fn validate_storage_dir_non_empty(storage_dir: &str) -> Result<(), String> {
    if storage_dir.trim().is_empty() {
        return Err("Direktori penyimpanan sesi tidak valid".to_string());
    }
    Ok(())
}

fn to_absolute_path(storage_dir: &str) -> Result<PathBuf, String> {
    let raw = Path::new(storage_dir);
    if raw.is_absolute() {
        Ok(raw.to_path_buf())
    } else {
        let cwd = std::env::current_dir()
            .map_err(|_| "Gagal menyelesaikan jalur direktori kerja sesi".to_string())?;
        Ok(cwd.join(raw))
    }
}

fn normalize_lexical_path(abs_path: &Path) -> PathBuf {
    let mut normalized = PathBuf::new();
    for component in abs_path.components() {
        match component {
            Component::Prefix(prefix) => normalized.push(prefix.as_os_str()),
            Component::RootDir => normalized.push(component.as_os_str()),
            Component::CurDir => {}
            Component::ParentDir => {
                normalized.pop();
            }
            Component::Normal(segment) => normalized.push(segment),
        }
    }
    normalized
}

fn resolve_canonical_candidate(abs_path: &Path) -> Result<PathBuf, String> {
    let lexical = normalize_lexical_path(abs_path);

    if let Ok(canonical) = fs::canonicalize(&lexical) {
        return Ok(canonical);
    }

    let mut current: &Path = lexical.as_path();
    let mut tail: Vec<std::ffi::OsString> = Vec::new();

    loop {
        if let Ok(canonical_ancestor) = fs::canonicalize(current) {
            let mut resolved = canonical_ancestor;
            for segment in tail.into_iter().rev() {
                resolved.push(segment);
            }
            return Ok(resolved);
        }

        match (current.parent(), current.file_name()) {
            (Some(parent), Some(name)) => {
                tail.push(name.to_os_string());
                current = parent;
            }
            _ => {
                return Err("Gagal menyelesaikan jalur kanonik penyimpanan sesi".to_string());
            }
        }
    }
}

fn coordinator_for_read(storage_dir: &str) -> Result<(Arc<SessionStorage>, PathBuf), String> {
    let abs_path = to_absolute_path(storage_dir)?;
    let candidate = resolve_canonical_candidate(&abs_path)?;

    let mut reg = registry()
        .lock()
        .unwrap_or_else(|poisoned| poisoned.into_inner());

    if let Some(existing) = reg.get(&candidate) {
        return Ok((Arc::clone(existing), candidate));
    }

    let coordinator = Arc::new(SessionStorage::new());
    reg.insert(candidate.clone(), Arc::clone(&coordinator));
    Ok((coordinator, candidate))
}

fn ensure_coordinator_for_write(storage_dir: &str) -> Result<(Arc<SessionStorage>, PathBuf), String> {
    let abs_path = to_absolute_path(storage_dir)?;
    let candidate = resolve_canonical_candidate(&abs_path)?;

    let mut reg = registry()
        .lock()
        .unwrap_or_else(|poisoned| poisoned.into_inner());

    if let Some(existing) = reg.get(&candidate) {
        if candidate.is_dir() {
            return Ok((Arc::clone(existing), candidate));
        }
    }

    fs::create_dir_all(&candidate)
        .map_err(|_| "Gagal menyiapkan direktori penyimpanan sesi".to_string())?;

    let canonical = fs::canonicalize(&candidate)
        .map_err(|_| "Gagal memverifikasi direktori penyimpanan sesi".to_string())?;

    if !canonical.is_dir() {
        return Err("Jalur penyimpanan sesi bukan direktori yang valid".to_string());
    }

    if let Some(existing) = reg.get(&canonical) {
        let shared = Arc::clone(existing);
        if candidate != canonical {
            reg.insert(candidate, Arc::clone(&shared));
        }
        return Ok((shared, canonical));
    }

    if let Some(existing_by_candidate) = reg.get(&candidate) {
        let shared = Arc::clone(existing_by_candidate);
        reg.insert(canonical.clone(), Arc::clone(&shared));
        return Ok((shared, canonical));
    }

    let coordinator = Arc::new(SessionStorage::new());
    reg.insert(canonical.clone(), Arc::clone(&coordinator));
    if candidate != canonical {
        reg.insert(candidate, Arc::clone(&coordinator));
    }
    Ok((coordinator, canonical))
}

fn cleanup_stale_temp_files_best_effort(storage: &SessionStorage, dir_path: &Path) {
    if storage.temp_cleaned.load(Ordering::Acquire) {
        return;
    }

    let entries = match fs::read_dir(dir_path) {
        Ok(entries) => entries,
        Err(_) => return, // Retry pada operasi berikutnya
    };

    let mut all_cleaned = true;
    for entry_res in entries {
        let entry = match entry_res {
            Ok(e) => e,
            Err(_) => {
                all_cleaned = false;
                continue;
            }
        };

        let file_name = entry.file_name();
        let name_str = file_name.to_string_lossy();
        if name_str == TEMP_FILE_PREFIX || name_str.starts_with("session.enc.tmp.") {
            if fs::remove_file(entry.path()).is_err() {
                all_cleaned = false;
            }
        }
    }

    if all_cleaned {
        storage.temp_cleaned.store(true, Ordering::Release);
    }
}

fn open_regular_file_readonly(path: &Path) -> Result<Option<File>, String> {
    let mut options = OpenOptions::new();
    options.read(true);

    #[cfg(unix)]
    {
        use std::os::unix::fs::OpenOptionsExt;
        options.custom_flags(libc::O_NOFOLLOW | libc::O_NONBLOCK);
    }

    let file = match options.open(path) {
        Ok(f) => f,
        Err(e) if e.kind() == ErrorKind::NotFound => return Ok(None),
        Err(_) => return Err("Gagal membuka berkas sesi secara aman".to_string()),
    };

    let meta = file
        .metadata()
        .map_err(|_| "Gagal membaca metadata berkas sesi".to_string())?;
    if !meta.file_type().is_file() {
        return Err("Berkas sesi bukan berkas reguler yang valid".to_string());
    }

    Ok(Some(file))
}

fn remove_session_file_best_effort(path: &Path) {
    let _ = fs::remove_file(path);
}

fn encrypt_v1_payload(cipher: &Aes256Gcm, tokens: &SessionTokens) -> Result<Vec<u8>, String> {
    let plaintext = Zeroizing::new(
        serde_json::to_vec(tokens)
            .map_err(|_| "Gagal menyusun data sesi untuk penyimpanan".to_string())?,
    );

    let nonce = Aes256Gcm::generate_nonce(&mut OsRng);
    let ciphertext = cipher
        .encrypt(
            &nonce,
            Payload {
                msg: plaintext.as_slice(),
                aad: HEADER_V1,
            },
        )
        .map_err(|_| "Gagal mengenkripsi berkas sesi".to_string())?;

    let mut out = Vec::with_capacity(HEADER_V1.len() + NONCE_LEN + ciphertext.len());
    out.extend_from_slice(HEADER_V1);
    out.extend_from_slice(nonce.as_slice());
    out.extend_from_slice(&ciphertext);
    Ok(out)
}

fn decrypt_v1_payload(
    cipher: &Aes256Gcm,
    nonce_bytes: &[u8],
    ciphertext: &[u8],
) -> Result<SessionTokens, ()> {
    let nonce = Nonce::from_slice(nonce_bytes);
    let plaintext = Zeroizing::new(
        cipher
            .decrypt(
                nonce,
                Payload {
                    msg: ciphertext,
                    aad: HEADER_V1,
                },
            )
            .map_err(|_| ())?,
    );

    let tokens: SessionTokens = serde_json::from_slice(plaintext.as_slice()).map_err(|_| ())?;
    if tokens.access_token.trim().is_empty() {
        return Err(());
    }
    Ok(tokens)
}

fn generate_unique_temp_path(dir_path: &Path) -> PathBuf {
    let seq = TEMP_NONCE_COUNTER.fetch_add(1, Ordering::Relaxed);
    let mut rand_bytes = [0u8; 4];
    aes_gcm::aead::rand_core::RngCore::fill_bytes(&mut OsRng, &mut rand_bytes);
    let rand_hex = hex::encode(rand_bytes);
    dir_path.join(format!("{TEMP_FILE_PREFIX}.{seq}.{rand_hex}"))
}

fn sync_parent_dir_best_effort(dir_path: &Path) {
    if let Ok(dir_file) = File::open(dir_path) {
        let _ = dir_file.sync_all();
    }
}

fn atomic_write_and_advance_epoch(
    storage: &SessionStorage,
    dir_path: &Path,
    payload: &[u8],
) -> Result<u64, String> {
    let tmp_path = generate_unique_temp_path(dir_path);
    let mut guard = TempFileGuard::new(tmp_path.clone());

    let mut options = OpenOptions::new();
    options.write(true).create_new(true);

    #[cfg(unix)]
    {
        use std::os::unix::fs::OpenOptionsExt;
        options.mode(0o600);
    }

    let mut tmp_file = options
        .open(&tmp_path)
        .map_err(|_| "Gagal membuat berkas sementara sesi".to_string())?;

    tmp_file
        .write_all(payload)
        .map_err(|_| "Gagal menulis berkas sesi".to_string())?;

    tmp_file
        .sync_all()
        .map_err(|_| "Gagal menyinkronkan berkas sesi ke penyimpanan".to_string())?;

    drop(tmp_file);

    let final_path = dir_path.join(SESSION_FILE_NAME);
    fs::rename(&tmp_path, &final_path)
        .map_err(|_| "Gagal memfinalisasi berkas sesi".to_string())?;

    // Commit point tercapai: file final sudah terganti secara atomik di VFS.
    guard.mark_committed();
    let new_epoch = storage.epoch.fetch_add(1, Ordering::SeqCst) + 1;

    sync_parent_dir_best_effort(dir_path);
    Ok(new_epoch)
}

fn load_with_storage(
    storage: &SessionStorage,
    dir_path: &Path,
    cipher: &Aes256Gcm,
) -> Result<Option<(SessionTokens, u64)>, String> {
    let _guard = storage
        .lock
        .lock()
        .unwrap_or_else(|poisoned| poisoned.into_inner());

    cleanup_stale_temp_files_best_effort(storage, dir_path);

    let session_path = dir_path.join(SESSION_FILE_NAME);
    let file = match open_regular_file_readonly(&session_path)? {
        Some(f) => f,
        None => {
            if !dir_path.exists() {
                return Ok(None);
            }
            return Ok(None);
        }
    };

    let mut buf = Vec::with_capacity(4096);
    file.take(MAX_SESSION_BYTES + 1)
        .read_to_end(&mut buf)
        .map_err(|_| "Gagal membaca berkas sesi".to_string())?;

    if buf.len() as u64 > MAX_SESSION_BYTES {
        return Err("Ukuran berkas sesi melebihi batas aman".to_string());
    }

    // Berkas kosong atau terpotong (< 5 byte header) -> hapus bersih
    if buf.len() < HEADER_V1.len() {
        remove_session_file_best_effort(&session_path);
        return Ok(None);
    }

    // Berkas legacy tanpa magic header "AUSE" -> hapus bersih satu kali
    if &buf[0..4] != MAGIC_PREFIX {
        remove_session_file_best_effort(&session_path);
        return Ok(None);
    }

    let version = buf[4];
    if version == 0x00 {
        remove_session_file_best_effort(&session_path);
        return Ok(None);
    }

    // Format versi masa depan (> 0x01) -> JANGAN DIHAPUS
    if version > FORMAT_VERSION_V1 {
        return Err("Versi format berkas sesi tidak didukung".to_string());
    }

    // Format v1 tetapi ukuran kurang dari minimum valid (35 byte)
    if buf.len() < MIN_SESSION_V1_BYTES {
        remove_session_file_best_effort(&session_path);
        return Ok(None);
    }

    let nonce_start = HEADER_V1.len();
    let cipher_start = nonce_start + NONCE_LEN;
    let nonce_bytes = &buf[nonce_start..cipher_start];
    let ciphertext = &buf[cipher_start..];

    match decrypt_v1_payload(cipher, nonce_bytes, ciphertext) {
        Ok(tokens) => {
            let epoch = storage.epoch.load(Ordering::SeqCst);
            Ok(Some((tokens, epoch)))
        }
        Err(()) => {
            remove_session_file_best_effort(&session_path);
            Ok(None)
        }
    }
}

fn save_new_with_storage(
    storage: &SessionStorage,
    dir_path: &Path,
    cipher: &Aes256Gcm,
    tokens: &SessionTokens,
) -> Result<u64, String> {
    let payload = encrypt_v1_payload(cipher, tokens)?;

    let _guard = storage
        .lock
        .lock()
        .unwrap_or_else(|poisoned| poisoned.into_inner());

    cleanup_stale_temp_files_best_effort(storage, dir_path);
    atomic_write_and_advance_epoch(storage, dir_path, &payload)
}

fn save_if_epoch_with_storage(
    storage: &SessionStorage,
    dir_path: &Path,
    cipher: &Aes256Gcm,
    tokens: &SessionTokens,
    expected_epoch: u64,
) -> Result<bool, String> {
    let payload = encrypt_v1_payload(cipher, tokens)?;

    let _guard = storage
        .lock
        .lock()
        .unwrap_or_else(|poisoned| poisoned.into_inner());

    cleanup_stale_temp_files_best_effort(storage, dir_path);

    if storage.epoch.load(Ordering::SeqCst) != expected_epoch {
        return Ok(false);
    }

    atomic_write_and_advance_epoch(storage, dir_path, &payload)?;
    Ok(true)
}

fn clear_with_storage(storage: &SessionStorage, dir_path: &Path) -> Result<(), String> {
    let _guard = storage
        .lock
        .lock()
        .unwrap_or_else(|poisoned| poisoned.into_inner());

    // Naikkan epoch terlebih dahulu agar seluruh in-flight refresh langsung dibatalkan
    storage.epoch.fetch_add(1, Ordering::SeqCst);

    cleanup_stale_temp_files_best_effort(storage, dir_path);

    let session_path = dir_path.join(SESSION_FILE_NAME);
    match fs::remove_file(&session_path) {
        Ok(()) => Ok(()),
        Err(e) if e.kind() == ErrorKind::NotFound => Ok(()),
        Err(_) => Err("Gagal menghapus berkas sesi dari penyimpanan".to_string()),
    }
}

pub fn load_session_with_epoch(
    storage_dir: &str,
    master_key: &[u8],
) -> Result<Option<(SessionTokens, u64)>, String> {
    let cipher = bind_cipher(master_key)?;
    validate_storage_dir_non_empty(storage_dir)?;
    let (storage, dir_path) = coordinator_for_read(storage_dir)?;
    load_with_storage(&storage, &dir_path, &cipher)
}

pub fn save_session_new(
    storage_dir: &str,
    master_key: &[u8],
    tokens: &SessionTokens,
) -> Result<u64, String> {
    let cipher = bind_cipher(master_key)?;
    validate_storage_dir_non_empty(storage_dir)?;
    let (storage, dir_path) = ensure_coordinator_for_write(storage_dir)?;
    save_new_with_storage(&storage, &dir_path, &cipher, tokens)
}

pub fn save_session_if_epoch(
    storage_dir: &str,
    master_key: &[u8],
    tokens: &SessionTokens,
    expected_epoch: u64,
) -> Result<bool, String> {
    let cipher = bind_cipher(master_key)?;
    validate_storage_dir_non_empty(storage_dir)?;
    let (storage, dir_path) = ensure_coordinator_for_write(storage_dir)?;
    save_if_epoch_with_storage(&storage, &dir_path, &cipher, tokens, expected_epoch)
}

pub fn clear_session(storage_dir: &str) -> Result<(), String> {
    validate_storage_dir_non_empty(storage_dir)?;
    let (storage, dir_path) = coordinator_for_read(storage_dir)?;
    clear_with_storage(&storage, &dir_path)
}

// Transitional hex wrappers untuk menjaga kompatibilitas modul Rust lain pada Unit 1A
pub fn save_session(storage_dir: &str, master_key_hex: &str, tokens: &SessionTokens) -> Result<(), String> {
    let key_bytes = decode_hex_key(master_key_hex)?;
    let cipher = bind_cipher(key_bytes.as_slice())?;
    validate_storage_dir_non_empty(storage_dir)?;
    let (storage, dir_path) = ensure_coordinator_for_write(storage_dir)?;
    save_new_with_storage(&storage, &dir_path, &cipher, tokens)?;
    Ok(())
}

pub fn load_session(storage_dir: &str, master_key_hex: &str) -> Result<Option<SessionTokens>, String> {
    let key_bytes = decode_hex_key(master_key_hex)?;
    let cipher = bind_cipher(key_bytes.as_slice())?;
    validate_storage_dir_non_empty(storage_dir)?;
    let (storage, dir_path) = coordinator_for_read(storage_dir)?;
    Ok(load_with_storage(&storage, &dir_path, &cipher)?.map(|(tokens, _)| tokens))
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::sync::Barrier;
    use std::thread;

    struct TestDir {
        path: PathBuf,
    }

    impl TestDir {
        fn new(label: &str) -> Self {
            let seq = TEMP_NONCE_COUNTER.fetch_add(1, Ordering::Relaxed);
            let dir = std::env::temp_dir().join(format!(
                "anima_storage_test_{}_{}_{}",
                std::process::id(),
                label,
                seq
            ));
            let _ = fs::remove_dir_all(&dir);
            fs::create_dir_all(&dir).expect("gagal membuat temp test dir");
            Self { path: dir }
        }
    }

    impl Drop for TestDir {
        fn drop(&mut self) {
            let _ = fs::remove_dir_all(&self.path);
        }
    }

    fn sample_key() -> [u8; 32] {
        [0x42u8; 32]
    }

    fn sample_tokens(tag: &str) -> SessionTokens {
        SessionTokens {
            access_token: format!("access_{tag}"),
            refresh_token: format!("refresh_{tag}"),
            user: Some(AuthUser {
                id: "usr-001".to_string(),
                name: "Tester".to_string(),
                email: "tester@animaunity.local".to_string(),
                role: "USER".to_string(),
                email_verified_at: None,
                created_at: None,
                avatar_url: None,
                bio: None,
                phone: None,
                date_of_birth: None,
                gender: None,
                city: None,
                country: None,
                profile_version: None,
                deleted_at: None,
            }),
            mfa_verified: true,
        }
    }

    #[test]
    fn test_legacy_session_without_profile_fields_deserializes() {
        let legacy = serde_json::json!({
            "access_token": "legacy_access",
            "refresh_token": "legacy_refresh",
            "user": {
                "id": "legacy-user",
                "name": "Legacy User",
                "email": "legacy@example.com",
                "role": "USER",
                "email_verified_at": null,
                "created_at": null,
                "avatar_url": null
            },
            "mfa_verified": true
        });

        let session: SessionTokens =
            serde_json::from_value(legacy).expect("legacy session should deserialize");

        let user = session.user.expect("legacy user should exist");
        assert_eq!(user.id, "legacy-user");
        assert!(user.bio.is_none());
        assert!(user.phone.is_none());
        assert!(user.date_of_birth.is_none());
        assert!(user.gender.is_none());
        assert!(user.city.is_none());
        assert!(user.country.is_none());
        assert!(user.profile_version.is_none());
        assert!(user.deleted_at.is_none());
    }

    #[test]
    fn test_1_aes_gcm_roundtrip_and_aad_tamper_detection() {
        let dir = TestDir::new("roundtrip_aad");
        let storage = SessionStorage::new_isolated();
        let key = sample_key();
        let cipher = bind_cipher(&key).unwrap();
        let tokens = sample_tokens("v1");

        let epoch = save_new_with_storage(&storage, &dir.path, &cipher, &tokens).unwrap();
        assert_eq!(epoch, 2);

        let raw = fs::read(dir.path.join(SESSION_FILE_NAME)).unwrap();
        assert_eq!(&raw[0..5], HEADER_V1);

        // 1) Pengujian langsung kriptografis AAD: ciphertext & tag sama, AAD diubah -> decrypt gagal
        let nonce_slice = &raw[5..17];
        let ciphertext_and_tag = &raw[17..];
        let direct_tampered_aad = cipher.decrypt(
            Nonce::from_slice(nonce_slice),
            Payload {
                msg: ciphertext_and_tag,
                aad: b"AUSE\x02",
            },
        );
        assert!(direct_tampered_aad.is_err());

        // 2) Roundtrip normal berhasil
        let (loaded, loaded_epoch) = load_with_storage(&storage, &dir.path, &cipher)
            .unwrap()
            .expect("sesi harus ditemukan");
        assert_eq!(loaded.access_token, "access_v1");
        assert_eq!(loaded.refresh_token, "refresh_v1");
        assert_eq!(loaded_epoch, 2);

        // 3) Tamper 1 byte pada ciphertext di disk -> ditolak & file korup dihapus
        let mut tampered_file = raw.clone();
        let last_idx = tampered_file.len() - 1;
        tampered_file[last_idx] ^= 0xFF;
        fs::write(dir.path.join(SESSION_FILE_NAME), &tampered_file).unwrap();

        let after_tamper = load_with_storage(&storage, &dir.path, &cipher).unwrap();
        assert!(after_tamper.is_none());
        assert!(!dir.path.join(SESSION_FILE_NAME).exists());
    }

    #[test]
    fn test_2_random_nonce_differs_across_consecutive_writes() {
        let dir = TestDir::new("random_nonce");
        let storage = SessionStorage::new_isolated();
        let cipher = bind_cipher(&sample_key()).unwrap();
        let tokens = sample_tokens("same_payload");

        save_new_with_storage(&storage, &dir.path, &cipher, &tokens).unwrap();
        let first_bytes = fs::read(dir.path.join(SESSION_FILE_NAME)).unwrap();

        save_new_with_storage(&storage, &dir.path, &cipher, &tokens).unwrap();
        let second_bytes = fs::read(dir.path.join(SESSION_FILE_NAME)).unwrap();

        assert_ne!(&first_bytes[5..17], &second_bytes[5..17]);
        assert_ne!(&first_bytes[17..], &second_bytes[17..]);
    }

    #[test]
    fn test_3_corrupt_truncated_and_oversized_files() {
        let dir = TestDir::new("corrupt_truncated_oversized");
        let storage = SessionStorage::new_isolated();
        let cipher = bind_cipher(&sample_key()).unwrap();
        let file_path = dir.path.join(SESSION_FILE_NAME);

        // Empty (0 byte) -> dihapus & Ok(None)
        fs::write(&file_path, b"").unwrap();
        assert!(load_with_storage(&storage, &dir.path, &cipher).unwrap().is_none());
        assert!(!file_path.exists());

        // Truncated header (3 byte) -> dihapus & Ok(None)
        fs::write(&file_path, b"AUS").unwrap();
        assert!(load_with_storage(&storage, &dir.path, &cipher).unwrap().is_none());
        assert!(!file_path.exists());

        // Truncated v1 (< 35 byte) -> dihapus & Ok(None)
        fs::write(&file_path, b"AUSE\x01short_payload").unwrap();
        assert!(load_with_storage(&storage, &dir.path, &cipher).unwrap().is_none());
        assert!(!file_path.exists());

        // Oversized (> 64 KiB) -> ditolak dengan Err tanpa membaca berlebihan
        let oversized = vec![0x41u8; (MAX_SESSION_BYTES as usize) + 128];
        fs::write(&file_path, &oversized).unwrap();
        let err = load_with_storage(&storage, &dir.path, &cipher).unwrap_err();
        assert!(err.contains("melebihi batas aman"));
    }

    #[test]
    #[cfg(unix)]
    fn test_4_symlink_and_non_regular_file_rejection() {
        let dir = TestDir::new("symlink_non_regular");
        let storage = SessionStorage::new_isolated();
        let cipher = bind_cipher(&sample_key()).unwrap();
        let file_path = dir.path.join(SESSION_FILE_NAME);

        // 1) Symlink session.enc -> ditolak oleh O_NOFOLLOW
        let decoy_target = dir.path.join("decoy.txt");
        fs::write(&decoy_target, b"decoy").unwrap();
        std::os::unix::fs::symlink(&decoy_target, &file_path).unwrap();
        assert!(load_with_storage(&storage, &dir.path, &cipher).is_err());
        fs::remove_file(&file_path).unwrap();

        // 2) Direktori bernama session.enc -> ditolak oleh fstat is_file()
        fs::create_dir(&file_path).unwrap();
        assert!(load_with_storage(&storage, &dir.path, &cipher).is_err());
    }

    #[test]
    fn test_5_atomic_write_failure_preserves_existing_session() {
        let dir = TestDir::new("atomic_write_fail");
        let storage = SessionStorage::new_isolated();
        let cipher = bind_cipher(&sample_key()).unwrap();
        let initial_epoch = storage.current_epoch();

        // Paksa rename gagal secara deterministik (bahkan untuk root) dengan menjadikan session.enc sebagai direktori
        let target_dir = dir.path.join(SESSION_FILE_NAME);
        fs::create_dir(&target_dir).unwrap();

        let res = save_new_with_storage(&storage, &dir.path, &cipher, &sample_tokens("fail"));
        assert!(res.is_err());
        assert_eq!(storage.current_epoch(), initial_epoch);

        // Pastikan tidak ada file sementara tertinggal setelah TempFileGuard drop
        let leftovers: Vec<_> = fs::read_dir(&dir.path)
            .unwrap()
            .filter_map(|e| e.ok())
            .filter(|e| e.file_name().to_string_lossy().starts_with(TEMP_FILE_PREFIX))
            .collect();
        assert!(leftovers.is_empty());
    }

    #[test]
    fn test_6_concurrent_save_load_clear_stress() {
        let dir = TestDir::new("concurrent_stress");
        let storage = Arc::new(SessionStorage::new_isolated());
        let key = sample_key();
        let barrier = Arc::new(Barrier::new(12));
        let mut handles = Vec::new();

        for i in 0..12 {
            let st = Arc::clone(&storage);
            let p = dir.path.clone();
            let b = Arc::clone(&barrier);
            handles.push(thread::spawn(move || {
                let cipher = bind_cipher(&key).unwrap();
                b.wait();
                for iter in 0..15 {
                    match i % 3 {
                        0 => {
                            let tok = sample_tokens(&format!("t{i}_{iter}"));
                            save_new_with_storage(&st, &p, &cipher, &tok).unwrap();
                        }
                        1 => {
                            let _ = load_with_storage(&st, &p, &cipher).unwrap();
                        }
                        _ => {
                            clear_with_storage(&st, &p).unwrap();
                        }
                    }
                }
            }));
        }

        for h in handles {
            h.join().expect("thread tidak boleh panic");
        }
    }

    #[test]
    fn test_7_epoch_invalidation_on_logout_and_new_login() {
        let dir = TestDir::new("epoch_race");
        let storage = SessionStorage::new_isolated();
        let cipher = bind_cipher(&sample_key()).unwrap();

        // Login awal
        save_new_with_storage(&storage, &dir.path, &cipher, &sample_tokens("initial")).unwrap();
        let (_tokens, epoch_before_logout) = load_with_storage(&storage, &dir.path, &cipher)
            .unwrap()
            .unwrap();

        // Skenario A: Logout terjadi saat refresh sedang berjalan
        clear_with_storage(&storage, &dir.path).unwrap();
        let wrote_after_logout = save_if_epoch_with_storage(
            &storage,
            &dir.path,
            &cipher,
            &sample_tokens("stale_refreshed"),
            epoch_before_logout,
        )
        .unwrap();
        assert!(!wrote_after_logout);
        assert!(load_with_storage(&storage, &dir.path, &cipher).unwrap().is_none());

        // Skenario B: Login baru terjadi saat refresh sesi lama sedang berjalan
        save_new_with_storage(&storage, &dir.path, &cipher, &sample_tokens("account_a")).unwrap();
        let (_tok_a, epoch_a) = load_with_storage(&storage, &dir.path, &cipher)
            .unwrap()
            .unwrap();

        save_new_with_storage(&storage, &dir.path, &cipher, &sample_tokens("account_b")).unwrap();
        let wrote_stale_a = save_if_epoch_with_storage(
            &storage,
            &dir.path,
            &cipher,
            &sample_tokens("account_a_refreshed"),
            epoch_a,
        )
        .unwrap();
        assert!(!wrote_stale_a);

        let (active, _) = load_with_storage(&storage, &dir.path, &cipher)
            .unwrap()
            .unwrap();
        assert_eq!(active.access_token, "access_account_b");
    }

    #[test]
    fn test_8_legacy_and_unsupported_future_version_handling() {
        let dir = TestDir::new("legacy_and_future");
        let storage = SessionStorage::new_isolated();
        let cipher = bind_cipher(&sample_key()).unwrap();
        let file_path = dir.path.join(SESSION_FILE_NAME);

        // Legacy ciphertext tanpa magic header AUSE -> dihapus otomatis & Ok(None)
        fs::write(&file_path, b"legacy_raw_aes_gcm_ciphertext_bytes").unwrap();
        assert!(load_with_storage(&storage, &dir.path, &cipher).unwrap().is_none());
        assert!(!file_path.exists());

        // Versi masa depan AUSE\x02 -> Err dan TIDAK dihapus
        let future_bytes = b"AUSE\x02future_encrypted_session_payload_123456";
        fs::write(&file_path, future_bytes).unwrap();
        let res = load_with_storage(&storage, &dir.path, &cipher);
        assert!(res.is_err());
        assert!(file_path.exists());
    }

    #[test]
    fn test_9_startup_temp_cleanup_and_retry_behavior() {
        let dir = TestDir::new("temp_cleanup");
        let storage = SessionStorage::new_isolated();
        let cipher = bind_cipher(&sample_key()).unwrap();

        // Jika direktori belum ada saat load pertama, temp_cleaned tetap false agar bisa retry
        let missing_subdir = dir.path.join("not_yet_created");
        assert!(load_with_storage(&storage, &missing_subdir, &cipher).unwrap().is_none());
        assert!(!storage.temp_cleaned.load(Ordering::Acquire));

        // Buat direktori + sisa temp file yatim
        fs::create_dir_all(&missing_subdir).unwrap();
        let orphan_tmp = missing_subdir.join("session.enc.tmp.99.deadbeef");
        fs::write(&orphan_tmp, b"partial").unwrap();

        assert!(load_with_storage(&storage, &missing_subdir, &cipher).unwrap().is_none());
        assert!(!orphan_tmp.exists());
        assert!(storage.temp_cleaned.load(Ordering::Acquire));
    }

    #[test]
    #[cfg(unix)]
    fn test_10_registry_path_variations_share_single_coordinator() {
        let base = TestDir::new("reg_variations");
        let real_dir = base.path.join("real_sessions");
        fs::create_dir_all(&real_dir).unwrap();

        let link_a = base.path.join("link_a");
        let link_b = base.path.join("link_b");
        std::os::unix::fs::symlink(&real_dir, &link_a).unwrap();
        std::os::unix::fs::symlink(&real_dir, &link_b).unwrap();

        let (c_plain, _) = coordinator_for_read(real_dir.to_str().unwrap()).unwrap();
        let (c_slash, _) = coordinator_for_read(&format!("{}/", real_dir.display())).unwrap();
        let (c_dotdot, _) =
            coordinator_for_read(&format!("{}/./sub/..", real_dir.display())).unwrap();
        let (c_link_a, _) = coordinator_for_read(link_a.to_str().unwrap()).unwrap();
        let (c_link_b, _) = coordinator_for_read(link_b.to_str().unwrap()).unwrap();

        assert!(Arc::ptr_eq(&c_plain, &c_slash));
        assert!(Arc::ptr_eq(&c_plain, &c_dotdot));
        assert!(Arc::ptr_eq(&c_plain, &c_link_a));
        assert!(Arc::ptr_eq(&c_plain, &c_link_b));
    }

    #[test]
    #[cfg(unix)]
    fn test_11_registry_concurrent_provisional_and_canonical_collision() {
        let base = TestDir::new("reg_collision");
        let real_parent = base.path.join("real_parent");
        fs::create_dir_all(&real_parent).unwrap();

        let alias_parent = base.path.join("alias_parent");
        std::os::unix::fs::symlink(&real_parent, &alias_parent).unwrap();

        // Target direktori anak belum ada saat 16 thread mulai secara bersamaan
        let path_via_alias = format!("{}/app_sessions/", alias_parent.display());
        let path_via_real = format!("{}/./app_sessions", real_parent.display());

        let barrier = Arc::new(Barrier::new(16));
        let mut handles = Vec::new();

        for idx in 0..16 {
            let b = Arc::clone(&barrier);
            let target = if idx % 2 == 0 {
                path_via_alias.clone()
            } else {
                path_via_real.clone()
            };
            handles.push(thread::spawn(move || {
                b.wait();
                let (coord, _) = ensure_coordinator_for_write(&target).unwrap();
                coord
            }));
        }

        let coordinators: Vec<Arc<SessionStorage>> =
            handles.into_iter().map(|h| h.join().unwrap()).collect();

        for pair in coordinators.windows(2) {
            assert!(
                Arc::ptr_eq(&pair[0], &pair[1]),
                "Semua thread harus memperoleh instance SessionStorage yang sama"
            );
        }
    }

    #[test]
    fn test_12_invalid_key_rejected_before_touching_filesystem() {
        let base = TestDir::new("invalid_key_no_fs");
        let uncreated_dir = base.path.join("must_not_exist");
        let uncreated_str = uncreated_dir.to_str().unwrap();

        // Kunci byte terlalu pendek (16 byte) -> Err sebelum menyentuh filesystem
        let res_short = save_session_new(uncreated_str, &[0x11u8; 16], &sample_tokens("x"));
        assert!(res_short.is_err());
        assert!(!uncreated_dir.exists());

        // Kunci hex terlalu pendek (32 char) -> Err sebelum menyentuh filesystem
        let res_hex = save_session(uncreated_str, "0123456789abcdef0123456789abcdef", &sample_tokens("x"));
        assert!(res_hex.is_err());
        assert!(!uncreated_dir.exists());
    }
}
