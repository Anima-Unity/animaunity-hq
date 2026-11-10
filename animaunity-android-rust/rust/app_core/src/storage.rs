use aes_gcm::{
    aead::{Aead, KeyInit},
    Aes256Gcm, Nonce,
};
use serde::{Deserialize, Serialize};
use std::fs;
use std::path::PathBuf;

#[derive(uniffi::Record, Serialize, Deserialize, Debug, Clone)]
pub struct AuthUser {
    pub id: String,
    pub name: String,
    pub email: String,
    pub role: String,
    pub email_verified_at: Option<String>,
    pub created_at: Option<String>,
    pub avatar_url: Option<String>,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct SessionTokens {
    pub access_token: String,
    pub refresh_token: String,
    pub user: Option<AuthUser>,
    pub mfa_verified: bool,
}

pub fn get_session_file_path(storage_dir: &str) -> PathBuf {
    PathBuf::from(storage_dir).join("session.enc")
}

pub fn save_session(storage_dir: &str, master_key_hex: &str, tokens: &SessionTokens) -> Result<(), String> {
    let key_bytes = hex::decode(master_key_hex).map_err(|e| format!("Master key hex tidak valid: {e}"))?;
    if key_bytes.len() != 32 {
        return Err("Master key harus berukuran 32 bytes (64 karakter hex)".to_string());
    }

    let cipher = Aes256Gcm::new_from_slice(&key_bytes).map_err(|e| format!("Inisialisasi AES gagal: {e}"))?;
    let nonce_bytes = [0u8; 12];
    let nonce = Nonce::from_slice(&nonce_bytes);

    let json_data = serde_json::to_vec(tokens).map_err(|e| format!("Serialisasi token gagal: {e}"))?;
    let ciphertext = cipher.encrypt(nonce, json_data.as_ref()).map_err(|e| format!("Enkripsi gagal: {e}"))?;

    let path = get_session_file_path(storage_dir);
    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent).map_err(|e| format!("Gagal membuat direktori storage: {e}"))?;
    }
    fs::write(path, ciphertext).map_err(|e| format!("Gagal menulis berkas sesi terenkripsi: {e}"))?;

    Ok(())
}

pub fn load_session(storage_dir: &str, master_key_hex: &str) -> Result<Option<SessionTokens>, String> {
    let path = get_session_file_path(storage_dir);
    if !path.exists() {
        return Ok(None);
    }

    let key_bytes = hex::decode(master_key_hex).map_err(|e| format!("Master key hex tidak valid: {e}"))?;
    if key_bytes.len() != 32 {
        return Err("Master key harus berukuran 32 bytes".to_string());
    }

    let ciphertext = fs::read(&path).map_err(|e| format!("Membaca berkas sesi gagal: {e}"))?;
    let cipher = Aes256Gcm::new_from_slice(&key_bytes).map_err(|e| format!("Inisialisasi AES gagal: {e}"))?;
    let nonce_bytes = [0u8; 12];
    let nonce = Nonce::from_slice(&nonce_bytes);

    let plaintext = cipher.decrypt(nonce, ciphertext.as_ref()).map_err(|e| format!("Dekripsi sesi gagal: {e}"))?;
    let tokens: SessionTokens = serde_json::from_slice(&plaintext).map_err(|e| format!("Deserialisasi sesi gagal: {e}"))?;

    Ok(Some(tokens))
}

pub fn clear_session(storage_dir: &str) -> Result<(), String> {
    let path = get_session_file_path(storage_dir);
    if path.exists() {
        fs::remove_file(path).map_err(|e| format!("Menghapus berkas sesi gagal: {e}"))?;
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_session_encryption_decryption_cycle() {
        let temp_dir = std::env::temp_dir().join("animaunity_test_storage_slice2");
        let storage_dir = temp_dir.to_str().unwrap();
        let master_key = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";

        let user = AuthUser {
            id: "usr_1".to_string(),
            name: "Dinda".to_string(),
            email: "dinda@gmail.com".to_string(),
            role: "user".to_string(),
            email_verified_at: None,
            created_at: None,
            avatar_url: None,
        };

        let tokens = SessionTokens {
            access_token: "access_token_test_123".to_string(),
            refresh_token: "refresh_token_test_456".to_string(),
            user: Some(user),
            mfa_verified: true,
        };

        save_session(storage_dir, master_key, &tokens).unwrap();

        let loaded = load_session(storage_dir, master_key).unwrap().unwrap();
        assert_eq!(loaded.access_token, "access_token_test_123");
        assert_eq!(loaded.user.unwrap().email, "dinda@gmail.com");
        assert!(loaded.mfa_verified);

        clear_session(storage_dir).unwrap();
        assert!(load_session(storage_dir, master_key).unwrap().is_none());
    }
}
