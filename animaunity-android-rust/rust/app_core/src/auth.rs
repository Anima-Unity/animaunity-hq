use crate::storage::{self, AuthUser, SessionTokens};
use crate::user::ProfileResult;
use reqwest::{Method, Response};
use serde_json::{json, Value};
use std::io::Read;
use std::path::Path;
use std::sync::OnceLock;

static TOKEN_REFRESH_LOCK: OnceLock<tokio::sync::Mutex<()>> = OnceLock::new();

fn token_refresh_lock() -> &'static tokio::sync::Mutex<()> {
    TOKEN_REFRESH_LOCK.get_or_init(|| tokio::sync::Mutex::new(()))
}

fn same_session_user(left: &SessionTokens, right: &SessionTokens) -> bool {
    match (&left.user, &right.user) {
        (Some(left_user), Some(right_user)) => left_user.id == right_user.id,
        _ => false,
    }
}

fn same_session_request(left: &SessionTokens, right: &SessionTokens) -> bool {
    same_session_user(left, right) && left.access_token == right.access_token
}
use tokio::runtime::Runtime;

pub fn get_tokio_runtime() -> &'static Runtime {
    static RUNTIME: OnceLock<Runtime> = OnceLock::new();
    RUNTIME.get_or_init(|| {
        tokio::runtime::Builder::new_multi_thread()
            .enable_all()
            .build()
            .expect("Gagal menginisialisasi Tokio runtime")
    })
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct LoginResult {
    pub success: bool,
    pub mfa_required: bool,
    pub user: Option<AuthUser>,
    pub message: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct MfaSetupResult {
    pub success: bool,
    pub secret: Option<String>,
    pub qr_code_url: Option<String>,
    pub enabled: bool,
    pub message: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct MfaStatusResult {
    pub success: bool,
    pub enabled: bool,
    pub verified: bool,
    pub message: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct SessionCheckResult {
    pub has_session: bool,
    pub user: Option<AuthUser>,
    pub mfa_required: bool,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct AuthGenericResult {
    pub success: bool,
    pub message: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct EmailCheckResult {
    pub success: bool,
    pub exists: bool,
    pub verified: bool,
    pub email_verified_at: Option<String>,
    pub message: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct AvatarUploadResult {
    pub success: bool,
    pub avatar_url: Option<String>,
    pub message: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct SessionItem {
    pub id: String,
    pub user_id: String,
    pub created_at: String,
    pub expires_at: String,
    pub device_info: String,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct SessionListResult {
    pub success: bool,
    pub sessions: Vec<SessionItem>,
    pub active_count: u32,
    pub max_sessions: u32,
    pub message: Option<String>,
}

pub fn string_field(value: &Value, key: &str) -> Option<String> {
    value.get(key).and_then(Value::as_str).map(str::to_owned)
}

pub fn avatar_url_field(value: &Value) -> Option<String> {
    string_field(value, "avatar_url")
        .or_else(|| string_field(value, "avatarUrl"))
        .or_else(|| string_field(value, "profile_photo_path"))
        .or_else(|| string_field(value, "profilePhotoPath"))
}

fn extract_error_message(body: &Value) -> Option<String> {
    let data = body.get("data").unwrap_or(body);
    string_field(body, "detail")
        .or_else(|| string_field(body, "message"))
        .or_else(|| string_field(body, "error"))
        .or_else(|| string_field(data, "message"))
        .or_else(|| string_field(body, "title"))
}

fn parse_user_dto(value: &Value) -> Option<AuthUser> {
    Some(AuthUser {
        id: string_field(value, "id")?,
        name: string_field(value, "name")?,
        email: string_field(value, "email")?,
        role: string_field(value, "role").unwrap_or_default(),
        email_verified_at: string_field(value, "email_verified_at")
            .or_else(|| string_field(value, "emailVerifiedAt")),
        created_at: string_field(value, "created_at").or_else(|| string_field(value, "createdAt")),
        avatar_url: avatar_url_field(value),
        bio: string_field(value, "bio"),
        phone: string_field(value, "phone"),
        date_of_birth: string_field(value, "date_of_birth")
            .or_else(|| string_field(value, "dateOfBirth")),
        gender: string_field(value, "gender"),
        city: string_field(value, "city"),
        country: string_field(value, "country"),
        profile_version: value
            .get("profile_version")
            .or_else(|| value.get("profileVersion"))
            .and_then(Value::as_i64),
        deleted_at: string_field(value, "deleted_at").or_else(|| string_field(value, "deletedAt")),
    })
}

fn parse_auth_session_response(
    status_ok: bool,
    status_code: u16,
    body: &Value,
    storage_dir: &str,
    master_key_hex: &str,
    default_error_prefix: &str,
) -> LoginResult {
    let data = body.get("data").unwrap_or(body);
    let message = extract_error_message(body);

    let mfa_required = data
        .get("mfa_required")
        .and_then(Value::as_bool)
        .unwrap_or_else(|| {
            message
                .as_deref()
                .map(|m| {
                    let lower = m.to_lowercase();
                    lower.contains("mfa code required")
                        || lower.contains("two-factor")
                        || lower.contains("2fa required")
                })
                .unwrap_or(false)
        });

    let access_token = string_field(data, "token").or_else(|| string_field(data, "access_token"));
    let refresh_token = string_field(data, "refresh_token");
    let user = data.get("user").and_then(parse_user_dto);

    let success = status_ok && access_token.is_some() && refresh_token.is_some() && user.is_some();

    if success {
        if let (Some(access), Some(refresh)) = (access_token, refresh_token) {
            let tokens = SessionTokens {
                access_token: access,
                refresh_token: refresh,
                user: user.clone(),
                mfa_verified: true,
            };
            if let Err(e) = storage::save_session(storage_dir, master_key_hex, &tokens) {
                return LoginResult {
                    success: false,
                    mfa_required: false,
                    user: None,
                    message: Some(format!("Gagal menyimpan sesi terenkripsi: {e}")),
                };
            }
        }
    }

    LoginResult {
        success,
        mfa_required,
        user,
        message: if success {
            None
        } else {
            message.or_else(|| Some(format!("{default_error_prefix} (HTTP {status_code})")))
        },
    }
}

fn update_session_for_user<F>(
    storage_dir: &str,
    master_key_hex: &str,
    expected_session: &SessionTokens,
    update: F,
) -> Result<bool, String>
where
    F: FnOnce(&mut SessionTokens),
{
    let master_key = hex::decode(master_key_hex)
        .map_err(|error| format!("Master key lokal tidak valid: {error}"))?;

    let (mut session, expected_epoch) =
        match storage::load_session_with_epoch(storage_dir, &master_key)? {
            Some(session) => session,
            None => return Ok(false),
        };

    if !same_session_request(&session, expected_session) {
        return Ok(false);
    }

    update(&mut session);

    storage::save_session_if_epoch(storage_dir, &master_key, &session, expected_epoch)
}

fn parse_refresh_response(
    status_ok: bool,
    status_code: u16,
    body: &Value,
    current_session: &SessionTokens,
    storage_dir: &str,
    master_key: &[u8],
    expected_epoch: u64,
) -> LoginResult {
    let data = body.get("data").unwrap_or(body);
    let message = extract_error_message(body);

    let new_access = string_field(data, "access_token").or_else(|| string_field(data, "token"));
    let new_refresh = string_field(data, "refresh_token")
        .unwrap_or_else(|| current_session.refresh_token.clone());
    let updated_user = data
        .get("user")
        .and_then(parse_user_dto)
        .or_else(|| current_session.user.clone());

    if status_ok {
        if let Some(access_token) = new_access {
            let updated_tokens = SessionTokens {
                access_token,
                refresh_token: new_refresh,
                user: updated_user.clone(),
                mfa_verified: current_session.mfa_verified,
            };

            match storage::save_session_if_epoch(
                storage_dir,
                master_key,
                &updated_tokens,
                expected_epoch,
            ) {
                Ok(true) => {
                    return LoginResult {
                        success: true,
                        mfa_required: false,
                        user: updated_user,
                        message: None,
                    };
                }
                Ok(false) => {
                    return LoginResult {
                        success: false,
                        mfa_required: false,
                        user: updated_user,
                        message: Some("Sesi berubah selama pembaruan token".to_string()),
                    };
                }
                Err(error) => {
                    return LoginResult {
                        success: false,
                        mfa_required: false,
                        user: updated_user,
                        message: Some(format!("Gagal menyimpan token baru: {error}")),
                    };
                }
            }
        }
    }

    LoginResult {
        success: false,
        mfa_required: false,
        user: updated_user,
        message: message
            .or_else(|| Some(format!("Pembaruan sesi token gagal (HTTP {status_code})"))),
    }
}

async fn perform_token_refresh(
    client: &reqwest::Client,
    api_base_url: &str,
    storage_dir: &str,
    master_key_hex: &str,
    rejected_session: Option<&SessionTokens>,
) -> Result<SessionTokens, String> {
    let _refresh_guard = token_refresh_lock().lock().await;
    let master_key =
        hex::decode(master_key_hex).map_err(|error| format!("Master key tidak valid: {error}"))?;

    let (session, epoch) = storage::load_session_with_epoch(storage_dir, &master_key)?
        .ok_or_else(|| "Sesi tidak ditemukan".to_string())?;

    if let Some(rejected) = rejected_session {
        if session.access_token != rejected.access_token {
            if same_session_user(&session, rejected) {
                return Ok(session);
            }
            return Err("Sesi berubah. Silakan ulangi tindakan dengan akun aktif.".to_string());
        }
    }

    if session.refresh_token.trim().is_empty() {
        return Err("Refresh token tidak tersedia".to_string());
    }

    let url = format!("{}/api/v1/auth/refresh", api_base_url.trim_end_matches('/'));
    let response = client
        .post(&url)
        .json(&json!({ "refresh_token": session.refresh_token }))
        .send()
        .await
        .map_err(|error| format!("Koneksi refresh token gagal: {error}"))?;

    let status = response.status();
    let body = response.json::<Value>().await.unwrap_or(Value::Null);
    let parsed = parse_refresh_response(
        status.is_success(),
        status.as_u16(),
        &body,
        &session,
        storage_dir,
        &master_key,
        epoch,
    );

    if parsed.success {
        return storage::load_session(storage_dir, master_key_hex)?
            .ok_or_else(|| "Sesi hilang setelah pembaruan token".to_string());
    }

    if let Some(rejected) = rejected_session {
        if let Some((latest, _)) = storage::load_session_with_epoch(storage_dir, &master_key)? {
            if latest.access_token != rejected.access_token && same_session_user(&latest, rejected)
            {
                return Ok(latest);
            }
        }
    }

    Err(parsed
        .message
        .unwrap_or_else(|| "Sesi berakhir, silakan masuk kembali".to_string()))
}

pub(crate) async fn send_authenticated_json_with_session(
    client: &reqwest::Client,
    method: Method,
    url: &str,
    json_body: Option<Value>,
    api_base_url: &str,
    storage_dir: &str,
    master_key_hex: &str,
) -> Result<(Response, SessionTokens), String> {
    let session = storage::load_session(storage_dir, master_key_hex)?
        .ok_or_else(|| "Sesi tidak ditemukan. Silakan masuk terlebih dahulu.".to_string())?;

    let build_req = |token: &str| {
        let mut req = client
            .request(method.clone(), url)
            .header("Authorization", format!("Bearer {token}"));
        if let Some(ref payload) = json_body {
            req = req.json(payload);
        }
        req
    };

    let response = build_req(&session.access_token)
        .send()
        .await
        .map_err(|e| format!("Koneksi gagal: {e}"))?;

    if response.status() == reqwest::StatusCode::UNAUTHORIZED {
        let refreshed = perform_token_refresh(
            client,
            api_base_url,
            storage_dir,
            master_key_hex,
            Some(&session),
        )
        .await?;
        let retry = build_req(&refreshed.access_token)
            .send()
            .await
            .map_err(|e| format!("Koneksi ulang gagal: {e}"))?;
        Ok((retry, refreshed))
    } else {
        Ok((response, session))
    }
}

pub(crate) async fn send_authenticated_json(
    client: &reqwest::Client,
    method: Method,
    url: &str,
    json_body: Option<Value>,
    api_base_url: &str,
    storage_dir: &str,
    master_key_hex: &str,
) -> Result<Response, String> {
    send_authenticated_json_with_session(
        client,
        method,
        url,
        json_body,
        api_base_url,
        storage_dir,
        master_key_hex,
    )
    .await
    .map(|(response, _)| response)
}

// ============================================================================
// SESSION & TOKEN LIFECYCLE
// ============================================================================

#[uniffi::export]
pub async fn auth_check_session(storage_dir: String, master_key_hex: String) -> SessionCheckResult {
    let handle = get_tokio_runtime().spawn(async move {
        match storage::load_session(&storage_dir, &master_key_hex) {
            Ok(Some(session)) => SessionCheckResult {
                has_session: true,
                user: session.user,
                mfa_required: !session.mfa_verified,
            },
            _ => SessionCheckResult {
                has_session: false,
                user: None,
                mfa_required: false,
            },
        }
    });

    handle.await.unwrap_or(SessionCheckResult {
        has_session: false,
        user: None,
        mfa_required: false,
    })
}

/// 1. POST /api/v1/auth/login
#[uniffi::export]
pub async fn auth_login(
    api_base_url: String,
    email: String,
    password: String,
    mfa_code: Option<String>,
    storage_dir: String,
    master_key_hex: String,
) -> LoginResult {
    let handle = get_tokio_runtime().spawn(async move {
        let url = format!("{}/api/v1/auth/login", api_base_url.trim_end_matches('/'));
        let mut payload = json!({
            "email": email,
            "password": password
        });
        if let Some(code) = mfa_code.filter(|c| !c.trim().is_empty()) {
            payload["mfa_code"] = Value::String(code.trim().to_string());
        }

        let client = reqwest::Client::new();
        let response = match client.post(&url).json(&payload).send().await {
            Ok(res) => res,
            Err(err) => {
                return LoginResult {
                    success: false,
                    mfa_required: false,
                    user: None,
                    message: Some(format!("Koneksi gagal: {err}")),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);

        parse_auth_session_response(
            status.is_success(),
            status.as_u16(),
            &body,
            &storage_dir,
            &master_key_hex,
            "Login gagal",
        )
    });

    handle.await.unwrap_or_else(|e| LoginResult {
        success: false,
        mfa_required: false,
        user: None,
        message: Some(format!("Task execution error: {e}")),
    })
}

/// 2. POST /api/v1/auth/register
#[uniffi::export]
pub async fn auth_register(
    api_base_url: String,
    name: String,
    email: String,
    password: String,
    password_confirmation: String,
) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let url = format!(
            "{}/api/v1/auth/register",
            api_base_url.trim_end_matches('/')
        );
        let client = reqwest::Client::new();
        let response = match client
            .post(&url)
            .json(&json!({
                "name": name,
                "email": email,
                "password": password,
                "password_confirmation": password_confirmation
            }))
            .send()
            .await
        {
            Ok(res) => res,
            Err(err) => {
                return AuthGenericResult {
                    success: false,
                    message: Some(format!("Koneksi registrasi gagal: {err}")),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let msg = extract_error_message(&body);

        if status.is_success() {
            AuthGenericResult {
                success: true,
                message: msg,
            }
        } else {
            AuthGenericResult {
                success: false,
                message: msg
                    .or_else(|| Some(format!("Registrasi gagal (HTTP {})", status.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult {
        success: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

/// 3. POST /api/v1/auth/oauth2/login
#[uniffi::export]
pub async fn auth_oauth2(
    api_base_url: String,
    provider: String,
    id_token: String,
    mfa_code: Option<String>,
    storage_dir: String,
    master_key_hex: String,
) -> LoginResult {
    if provider.trim().is_empty() || id_token.trim().is_empty() {
        return LoginResult {
            success: false,
            mfa_required: false,
            user: None,
            message: Some("Provider atau ID token OAuth2 tidak valid.".to_string()),
        };
    }

    let handle = get_tokio_runtime().spawn(async move {
        let url = format!(
            "{}/api/v1/auth/oauth2/login",
            api_base_url.trim_end_matches('/')
        );

        let client = reqwest::Client::new();
        let response = match client
            .post(&url)
            .json(&json!({
                "provider": provider,
                "id_token": id_token,
                "mfa_code": mfa_code
            }))
            .send()
            .await
        {
            Ok(res) => res,
            Err(err) => {
                return LoginResult {
                    success: false,
                    mfa_required: false,
                    user: None,
                    message: Some(format!("Koneksi OAuth2 gagal: {err}")),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);

        parse_auth_session_response(
            status.is_success(),
            status.as_u16(),
            &body,
            &storage_dir,
            &master_key_hex,
            "Login OAuth2 gagal",
        )
    });

    handle.await.unwrap_or_else(|e| LoginResult {
        success: false,
        mfa_required: false,
        user: None,
        message: Some(format!("Task execution error: {e}")),
    })
}

/// 4. GET /api/v1/auth/me
#[uniffi::export]
pub async fn auth_get_me(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
) -> ProfileResult {
    let handle = get_tokio_runtime().spawn(async move {
        let client = reqwest::Client::new();
        let url = format!("{}/api/v1/auth/me", api_base_url.trim_end_matches('/'));
        let (response, request_session) = match send_authenticated_json_with_session(
            &client,
            Method::GET,
            &url,
            None,
            &api_base_url,
            &storage_dir,
            &master_key_hex,
        )
        .await
        {
            Ok(result) => result,
            Err(err) => {
                let cached = storage::load_session(&storage_dir, &master_key_hex)
                    .ok()
                    .flatten()
                    .and_then(|s| s.user);
                return ProfileResult {
                    success: false,
                    user: cached,
                    message: Some(err),
                };
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        if status.is_success() {
            let user_val = data.get("user").unwrap_or(data);
            if let Some(user) = parse_user_dto(user_val) {
                let persist_message = match update_session_for_user(
                    &storage_dir,
                    &master_key_hex,
                    &request_session,
                    |session| session.user = Some(user.clone()),
                ) {
                    Ok(true) => None,
                    Ok(false) => Some(
                        "Profil berhasil dimuat, tetapi sesi lokal berubah. Profil lokal tidak ditimpa."
                            .to_string(),
                    ),
                    Err(error) => Some(format!(
                        "Profil berhasil dimuat, tetapi gagal memperbarui sesi lokal: {error}"
                    )),
                };

                return ProfileResult {
                    success: true,
                    user: Some(user),
                    message: persist_message,
                };
            }
        }

        ProfileResult {
            success: false,
            user: storage::load_session(&storage_dir, &master_key_hex)
                .ok()
                .flatten()
                .and_then(|s| s.user),
            message: extract_error_message(&body)
                .or_else(|| Some(format!("Gagal mengambil profil sesi (HTTP {})", status.as_u16()))),
        }
    });

    handle.await.unwrap_or_else(|e| ProfileResult {
        success: false,
        user: None,
        message: Some(format!("Task execution error: {e}")),
    })
}

const MAX_AVATAR_SIZE_BYTES: u64 = 5 * 1024 * 1024;

fn avatar_mime_for_path(path: &Path) -> Result<&'static str, String> {
    match path
        .extension()
        .and_then(|ext| ext.to_str())
        .map(str::to_ascii_lowercase)
        .as_deref()
    {
        Some("jpg") | Some("jpeg") => Ok("image/jpeg"),
        Some("png") => Ok("image/png"),
        Some("webp") => Ok("image/webp"),
        _ => Err("Format avatar harus JPG, JPEG, PNG, atau WebP.".to_string()),
    }
}

fn validate_avatar_image(bytes: &[u8], mime: &str) -> Result<(), String> {
    if bytes.is_empty() {
        return Err("File gambar kosong.".to_string());
    }

    if bytes.len() as u64 > MAX_AVATAR_SIZE_BYTES {
        return Err("Ukuran avatar maksimal 5 MB.".to_string());
    }

    let valid = match mime {
        "image/jpeg" => bytes.starts_with(&[0xFF, 0xD8, 0xFF]),
        "image/png" => bytes.starts_with(b"\x89PNG\r\n\x1A\n"),
        "image/webp" => bytes.len() >= 12 && &bytes[0..4] == b"RIFF" && &bytes[8..12] == b"WEBP",
        _ => false,
    };

    if !valid {
        return Err("Isi file tidak sesuai dengan format gambar.".to_string());
    }

    Ok(())
}

fn is_valid_avatar_url(value: &str) -> bool {
    reqwest::Url::parse(value)
        .map(|url| matches!(url.scheme(), "http" | "https") && url.host_str().is_some())
        .unwrap_or(false)
}

/// 5. POST /api/v1/users/me/avatar
#[uniffi::export]
pub async fn auth_upload_avatar(
    api_base_url: String,
    file_path: String,
    storage_dir: String,
    master_key_hex: String,
) -> AvatarUploadResult {
    let handle = get_tokio_runtime().spawn(async move {
        let path = Path::new(&file_path);

        let mime = match avatar_mime_for_path(path) {
            Ok(mime) => mime,
            Err(message) => {
                return AvatarUploadResult {
                    success: false,
                    avatar_url: None,
                    message: Some(message),
                }
            }
        };

        let metadata = match std::fs::metadata(path) {
            Ok(metadata) => metadata,
            Err(error) => {
                return AvatarUploadResult {
                    success: false,
                    avatar_url: None,
                    message: Some(format!("Gagal membaca informasi file gambar: {error}")),
                }
            }
        };

        if !metadata.is_file() {
            return AvatarUploadResult {
                success: false,
                avatar_url: None,
                message: Some("Path avatar bukan file.".to_string()),
            };
        }

        if metadata.len() == 0 {
            return AvatarUploadResult {
                success: false,
                avatar_url: None,
                message: Some("File gambar kosong.".to_string()),
            };
        }

        if metadata.len() > MAX_AVATAR_SIZE_BYTES {
            return AvatarUploadResult {
                success: false,
                avatar_url: None,
                message: Some("Ukuran avatar maksimal 5 MB.".to_string()),
            };
        }

        let mut file = match std::fs::File::open(path) {
            Ok(file) => file,
            Err(error) => {
                return AvatarUploadResult {
                    success: false,
                    avatar_url: None,
                    message: Some(format!("Gagal membuka file gambar: {error}")),
                }
            }
        };

        let mut bytes = Vec::new();
        if let Err(error) = file
            .by_ref()
            .take(MAX_AVATAR_SIZE_BYTES + 1)
            .read_to_end(&mut bytes)
        {
            return AvatarUploadResult {
                success: false,
                avatar_url: None,
                message: Some(format!("Gagal membaca file gambar: {error}")),
            };
        }

        if let Err(message) = validate_avatar_image(&bytes, mime) {
            return AvatarUploadResult {
                success: false,
                avatar_url: None,
                message: Some(message),
            };
        }

        let file_name = path
            .file_name()
            .and_then(|name| name.to_str())
            .unwrap_or("avatar.jpg")
            .to_string();

        let client = reqwest::Client::new();
        let url = format!(
            "{}/api/v1/users/me/avatar",
            api_base_url.trim_end_matches('/')
        );

        let send_once = |token: String, data: Vec<u8>, fname: String| {
            let part = reqwest::multipart::Part::bytes(data)
                .file_name(fname)
                .mime_str(mime)
                .expect("MIME type valid");
            let form = reqwest::multipart::Form::new().part("file", part);
            client
                .post(&url)
                .header("Authorization", format!("Bearer {token}"))
                .multipart(form)
                .send()
        };

        let session = match storage::load_session(&storage_dir, &master_key_hex) {
            Ok(Some(session)) => session,
            _ => {
                return AvatarUploadResult {
                    success: false,
                    avatar_url: None,
                    message: Some("Sesi tidak ditemukan".to_string()),
                }
            }
        };

        let mut request_session = session.clone();
        let mut response = match send_once(
            session.access_token.clone(),
            bytes.clone(),
            file_name.clone(),
        )
        .await
        {
            Ok(response) => response,
            Err(error) => {
                return AvatarUploadResult {
                    success: false,
                    avatar_url: None,
                    message: Some(format!("Koneksi unggah avatar gagal: {error}")),
                }
            }
        };

        if response.status() == reqwest::StatusCode::UNAUTHORIZED {
            match perform_token_refresh(
                &client,
                &api_base_url,
                &storage_dir,
                &master_key_hex,
                Some(&session),
            )
            .await
            {
                Ok(refreshed) => {
                    request_session = refreshed.clone();
                    response = match send_once(
                        refreshed.access_token,
                        bytes,
                        file_name,
                    )
                    .await
                    {
                        Ok(response) => response,
                        Err(error) => {
                            return AvatarUploadResult {
                                success: false,
                                avatar_url: None,
                                message: Some(format!(
                                    "Koneksi ulang unggah avatar gagal: {error}"
                                )),
                            }
                        }
                    };
                }
                Err(error) => {
                    return AvatarUploadResult {
                        success: false,
                        avatar_url: None,
                        message: Some(error),
                    }
                }
            }
        }

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        if status.is_success() {
            let avatar_url = string_field(data, "avatar_url")
                .or_else(|| string_field(&body, "avatar_url"))
                .filter(|value| is_valid_avatar_url(value));

            let Some(avatar_url) = avatar_url else {
                return AvatarUploadResult {
                    success: false,
                    avatar_url: None,
                    message: Some(
                        "Server menerima upload tetapi tidak mengembalikan URL avatar yang valid."
                            .to_string(),
                    ),
                };
            };

            let master_key = match hex::decode(&master_key_hex) {
                Ok(key) => key,
                Err(error) => {
                    return AvatarUploadResult {
                        success: true,
                        avatar_url: Some(avatar_url),
                        message: Some(format!(
                            "Avatar berhasil diunggah, tetapi master key lokal tidak valid: {error}"
                        )),
                    };
                }
            };

            let (mut saved, expected_epoch) =
                match storage::load_session_with_epoch(&storage_dir, &master_key) {
                    Ok(Some(session)) => session,
                    Ok(None) => {
                        return AvatarUploadResult {
                            success: true,
                            avatar_url: Some(avatar_url),
                            message: Some(
                                "Avatar berhasil diunggah, tetapi sesi lokal tidak ditemukan."
                                    .to_string(),
                            ),
                        };
                    }
                    Err(error) => {
                        return AvatarUploadResult {
                            success: true,
                            avatar_url: Some(avatar_url),
                            message: Some(format!(
                                "Avatar berhasil diunggah, tetapi sesi lokal gagal dimuat: {error}"
                            )),
                        };
                    }
                };

            if !same_session_request(&saved, &request_session) {
                return AvatarUploadResult {
                    success: true,
                    avatar_url: Some(avatar_url),
                    message: Some(
                        "Avatar berhasil diunggah, tetapi akun aktif berubah. Sesi lokal tidak diperbarui."
                            .to_string(),
                    ),
                };
            }

            if let Some(ref mut user) = saved.user {
                user.avatar_url = Some(avatar_url.clone());
            }

            match storage::save_session_if_epoch(
                &storage_dir,
                &master_key,
                &saved,
                expected_epoch,
            ) {
                Ok(true) => {}
                Ok(false) => {
                    return AvatarUploadResult {
                        success: true,
                        avatar_url: Some(avatar_url),
                        message: Some(
                            "Avatar berhasil diunggah, tetapi sesi berubah saat penyimpanan. Sesi lokal tidak ditimpa."
                                .to_string(),
                        ),
                    };
                }
                Err(error) => {
                    return AvatarUploadResult {
                        success: true,
                        avatar_url: Some(avatar_url),
                        message: Some(format!(
                            "Avatar berhasil diunggah, tetapi sesi lokal gagal disimpan: {error}"
                        )),
                    };
                }
            }

            AvatarUploadResult {
                success: true,
                avatar_url: Some(avatar_url),
                message: None,
            }
        } else {
            AvatarUploadResult {
                success: false,
                avatar_url: None,
                message: extract_error_message(&body).or_else(|| {
                    Some(format!(
                        "Gagal mengunggah avatar (HTTP {})",
                        status.as_u16()
                    ))
                }),
            }
        }
    });

    handle.await.unwrap_or_else(|error| AvatarUploadResult {
        success: false,
        avatar_url: None,
        message: Some(format!("Task execution error: {error}")),
    })
}

/// 6. POST /api/v1/auth/logout
#[uniffi::export]
pub async fn auth_logout(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        if let Ok(Some(session)) = storage::load_session(&storage_dir, &master_key_hex) {
            if !session.access_token.trim().is_empty() {
                let url = format!("{}/api/v1/auth/logout", api_base_url.trim_end_matches('/'));
                let client = reqwest::Client::new();
                let _ = client
                    .post(&url)
                    .header("Authorization", format!("Bearer {}", session.access_token))
                    .send()
                    .await;
            }
        }

        match storage::clear_session(&storage_dir) {
            Ok(()) => AuthGenericResult {
                success: true,
                message: Some("Logged out successfully".to_string()),
            },
            Err(e) => AuthGenericResult {
                success: false,
                message: Some(e),
            },
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult {
        success: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

/// 7. POST /api/v1/auth/refresh
#[uniffi::export]
pub async fn auth_refresh_token(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
) -> LoginResult {
    let handle = get_tokio_runtime().spawn(async move {
        let client = reqwest::Client::new();
        match perform_token_refresh(&client, &api_base_url, &storage_dir, &master_key_hex, None)
            .await
        {
            Ok(session) => LoginResult {
                success: true,
                mfa_required: false,
                user: session.user,
                message: None,
            },
            Err(err) => LoginResult {
                success: false,
                mfa_required: false,
                user: None,
                message: Some(err),
            },
        }
    });

    handle.await.unwrap_or_else(|e| LoginResult {
        success: false,
        mfa_required: false,
        user: None,
        message: Some(format!("Task execution error: {e}")),
    })
}

/// 8. POST /api/v1/auth/revoke
#[uniffi::export]
pub async fn auth_revoke_token(
    api_base_url: String,
    refresh_token: Option<String>,
    storage_dir: String,
    master_key_hex: String,
) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let session = match storage::load_session(&storage_dir, &master_key_hex) {
            Ok(Some(s)) => s,
            _ => {
                return AuthGenericResult {
                    success: false,
                    message: Some("Sesi tidak ditemukan".to_string()),
                }
            }
        };

        let target_token = refresh_token
            .filter(|t| !t.trim().is_empty())
            .unwrap_or_else(|| session.refresh_token.clone());

        let url = format!("{}/api/v1/auth/revoke", api_base_url.trim_end_matches('/'));
        let client = reqwest::Client::new();
        let response = match send_authenticated_json(
            &client,
            Method::POST,
            &url,
            Some(json!({ "refresh_token": target_token })),
            &api_base_url,
            &storage_dir,
            &master_key_hex,
        )
        .await
        {
            Ok(res) => res,
            Err(err) => {
                return AuthGenericResult {
                    success: false,
                    message: Some(err),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        if status.is_success() {
            AuthGenericResult {
                success: true,
                message: Some("Token berhasil dicabut".to_string()),
            }
        } else {
            AuthGenericResult {
                success: false,
                message: extract_error_message(&body)
                    .or_else(|| Some(format!("Gagal mencabut token (HTTP {})", status.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult {
        success: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

// ============================================================================
// EMAIL VERIFICATION ENDPOINTS
// ============================================================================

/// 9. GET /api/v1/auth/email/check
#[uniffi::export]
pub async fn auth_check_email(api_base_url: String, email: String) -> EmailCheckResult {
    let handle = get_tokio_runtime().spawn(async move {
        let url = format!(
            "{}/api/v1/auth/email/check",
            api_base_url.trim_end_matches('/')
        );
        let client = reqwest::Client::new();
        let response = match client.get(&url).query(&[("email", &email)]).send().await {
            Ok(res) => res,
            Err(err) => {
                return EmailCheckResult {
                    success: false,
                    exists: false,
                    verified: false,
                    email_verified_at: None,
                    message: Some(format!("Koneksi cek email gagal: {err}")),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        if status.is_success() {
            let verified = data
                .get("verified")
                .and_then(Value::as_bool)
                .unwrap_or(false);
            let verified_at = string_field(data, "email_verified_at");
            EmailCheckResult {
                success: true,
                exists: true,
                verified,
                email_verified_at: verified_at,
                message: None,
            }
        } else if status == reqwest::StatusCode::NOT_FOUND {
            EmailCheckResult {
                success: true,
                exists: false,
                verified: false,
                email_verified_at: None,
                message: extract_error_message(&body)
                    .or_else(|| Some("Email belum terdaftar".to_string())),
            }
        } else {
            EmailCheckResult {
                success: false,
                exists: false,
                verified: false,
                email_verified_at: None,
                message: extract_error_message(&body)
                    .or_else(|| Some(format!("Cek email gagal (HTTP {})", status.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| EmailCheckResult {
        success: false,
        exists: false,
        verified: false,
        email_verified_at: None,
        message: Some(format!("Task execution error: {e}")),
    })
}

/// 10. GET /api/v1/auth/email/status
#[uniffi::export]
pub async fn auth_get_email_status(
    api_base_url: String,
    email: String,
    storage_dir: String,
    master_key_hex: String,
) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let url = format!(
            "{}/api/v1/auth/email/status",
            api_base_url.trim_end_matches('/')
        );
        let client = reqwest::Client::new();
        let mut req = client.get(&url);
        if !email.trim().is_empty() {
            req = req.query(&[("email", email.trim())]);
        } else if let Ok(Some(session)) = storage::load_session(&storage_dir, &master_key_hex) {
            req = req.header("Authorization", format!("Bearer {}", session.access_token));
        }

        let response = match req.send().await {
            Ok(res) => res,
            Err(err) => {
                return AuthGenericResult {
                    success: false,
                    message: Some(format!("Koneksi status email gagal: {err}")),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        let verified = data
            .get("verified")
            .and_then(Value::as_bool)
            .unwrap_or(false);
        let msg = extract_error_message(&body);

        if status.is_success() && verified {
            AuthGenericResult {
                success: true,
                message: msg,
            }
        } else if status.is_success() {
            AuthGenericResult {
                success: false,
                message: Some(
                    "Email belum diverifikasi. Silakan periksa kotak masuk atau folder spam Anda."
                        .to_string(),
                ),
            }
        } else {
            AuthGenericResult {
                success: false,
                message: msg
                    .or_else(|| Some(format!("Cek status email gagal (HTTP {})", status.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult {
        success: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

/// 11. POST /api/v1/auth/email/resend
#[uniffi::export]
pub async fn auth_resend_email_verification(
    api_base_url: String,
    email: String,
) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let url = format!(
            "{}/api/v1/auth/email/resend",
            api_base_url.trim_end_matches('/')
        );
        let client = reqwest::Client::new();
        let response = match client
            .post(&url)
            .json(&json!({ "email": email }))
            .send()
            .await
        {
            Ok(res) => res,
            Err(err) => {
                return AuthGenericResult {
                    success: false,
                    message: Some(format!("Koneksi kirim ulang email gagal: {err}")),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let msg = extract_error_message(&body);

        if status.is_success() {
            AuthGenericResult {
                success: true,
                message: msg,
            }
        } else {
            AuthGenericResult {
                success: false,
                message: msg
                    .or_else(|| Some(format!("Pengiriman ulang gagal (HTTP {})", status.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult {
        success: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

/// 12. POST /api/v1/auth/email/verify
#[uniffi::export]
pub async fn auth_verify_email(api_base_url: String, token: String) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let url = format!(
            "{}/api/v1/auth/email/verify",
            api_base_url.trim_end_matches('/')
        );
        let client = reqwest::Client::new();
        let response = match client
            .post(&url)
            .json(&json!({ "token": token }))
            .send()
            .await
        {
            Ok(res) => res,
            Err(err) => {
                return AuthGenericResult {
                    success: false,
                    message: Some(format!("Koneksi verifikasi email gagal: {err}")),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let msg = extract_error_message(&body);

        if status.is_success() {
            AuthGenericResult {
                success: true,
                message: msg,
            }
        } else {
            AuthGenericResult {
                success: false,
                message: msg
                    .or_else(|| Some(format!("Verifikasi email gagal (HTTP {})", status.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult {
        success: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

/// 13. GET /api/v1/auth/email/verify-link
#[uniffi::export]
pub async fn auth_verify_email_link(api_base_url: String, token: String) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let url = format!(
            "{}/api/v1/auth/email/verify-link",
            api_base_url.trim_end_matches('/')
        );
        let client = reqwest::Client::new();
        let response = match client.get(&url).query(&[("token", &token)]).send().await {
            Ok(res) => res,
            Err(err) => {
                return AuthGenericResult {
                    success: false,
                    message: Some(format!("Koneksi verifikasi tautan email gagal: {err}")),
                }
            }
        };

        let status = response.status();
        let raw_text = response.text().await.unwrap_or_default();
        let body = serde_json::from_str::<Value>(&raw_text).unwrap_or(Value::Null);
        let msg = extract_error_message(&body);

        if status.is_success() {
            AuthGenericResult {
                success: true,
                message: msg.or_else(|| Some("Email berhasil diverifikasi".to_string())),
            }
        } else {
            AuthGenericResult {
                success: false,
                message: msg.or_else(|| {
                    Some(format!(
                        "Tautan verifikasi tidak valid atau kedaluwarsa (HTTP {})",
                        status.as_u16()
                    ))
                }),
            }
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult {
        success: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

// ============================================================================
// PASSWORD RESET ENDPOINTS
// ============================================================================

/// 14. POST /api/v1/auth/password/forgot
#[uniffi::export]
pub async fn auth_forgot_password(api_base_url: String, email: String) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let url = format!(
            "{}/api/v1/auth/password/forgot",
            api_base_url.trim_end_matches('/')
        );
        let client = reqwest::Client::new();
        let response = match client
            .post(&url)
            .json(&json!({ "email": email }))
            .send()
            .await
        {
            Ok(res) => res,
            Err(err) => {
                return AuthGenericResult {
                    success: false,
                    message: Some(format!("Koneksi lupa kata sandi gagal: {err}")),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let msg = extract_error_message(&body);

        if status.is_success() {
            AuthGenericResult {
                success: true,
                message: msg,
            }
        } else {
            AuthGenericResult {
                success: false,
                message: msg.or_else(|| {
                    Some(format!(
                        "Permintaan reset kata sandi gagal (HTTP {})",
                        status.as_u16()
                    ))
                }),
            }
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult {
        success: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

/// POST /api/v1/auth/password/verify
#[uniffi::export]
pub async fn auth_verify_password_reset_token(
    api_base_url: String,
    token: String,
) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let url = format!(
            "{}/api/v1/auth/password/verify",
            api_base_url.trim_end_matches('/')
        );
        let client = reqwest::Client::new();
        let response = match client
            .post(&url)
            .json(&json!({ "token": token.trim() }))
            .send()
            .await
        {
            Ok(res) => res,
            Err(err) => {
                return AuthGenericResult {
                    success: false,
                    message: Some(format!("Koneksi verifikasi kode reset gagal: {err}")),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let msg = extract_error_message(&body);

        if status.is_success() {
            AuthGenericResult {
                success: true,
                message: msg,
            }
        } else {
            AuthGenericResult {
                success: false,
                message: msg.or_else(|| {
                    Some(format!(
                        "Kode verifikasi salah atau sudah kedaluwarsa (HTTP {})",
                        status.as_u16()
                    ))
                }),
            }
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult {
        success: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

/// 15. POST /api/v1/auth/password/reset
#[uniffi::export]
pub async fn auth_reset_password(
    api_base_url: String,
    token: String,
    new_password: String,
    new_password_confirmation: String,
) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let url = format!(
            "{}/api/v1/auth/password/reset",
            api_base_url.trim_end_matches('/')
        );
        let client = reqwest::Client::new();
        let response = match client
            .post(&url)
            .json(&json!({
                "token": token,
                "new_password": new_password,
                "new_password_confirmation": new_password_confirmation
            }))
            .send()
            .await
        {
            Ok(res) => res,
            Err(err) => {
                return AuthGenericResult {
                    success: false,
                    message: Some(format!("Koneksi reset kata sandi gagal: {err}")),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let msg = extract_error_message(&body);

        if status.is_success() {
            AuthGenericResult {
                success: true,
                message: msg,
            }
        } else {
            AuthGenericResult {
                success: false,
                message: msg
                    .or_else(|| Some(format!("Reset kata sandi gagal (HTTP {})", status.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult {
        success: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

// ============================================================================
// MULTI-FACTOR AUTHENTICATION (MFA) ENDPOINTS
// ============================================================================

/// 16. POST /api/v1/auth/mfa/setup
#[uniffi::export]
pub async fn auth_mfa_setup(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
) -> MfaSetupResult {
    let handle = get_tokio_runtime().spawn(async move {
        let client = reqwest::Client::new();
        let url = format!(
            "{}/api/v1/auth/mfa/setup",
            api_base_url.trim_end_matches('/')
        );

        let response = match send_authenticated_json(
            &client,
            Method::POST,
            &url,
            Some(json!({})),
            &api_base_url,
            &storage_dir,
            &master_key_hex,
        )
        .await
        {
            Ok(res) => res,
            Err(err) => {
                return MfaSetupResult {
                    success: false,
                    secret: None,
                    qr_code_url: None,
                    enabled: false,
                    message: Some(err),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        if status.is_success() {
            MfaSetupResult {
                success: true,
                secret: string_field(data, "secret"),
                qr_code_url: string_field(data, "qr_code_url")
                    .or_else(|| string_field(data, "qrCodeUrl")),
                enabled: data
                    .get("enabled")
                    .and_then(Value::as_bool)
                    .unwrap_or(false),
                message: None,
            }
        } else {
            MfaSetupResult {
                success: false,
                secret: None,
                qr_code_url: None,
                enabled: false,
                message: extract_error_message(&body)
                    .or_else(|| Some(format!("Setup MFA gagal (HTTP {})", status.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| MfaSetupResult {
        success: false,
        secret: None,
        qr_code_url: None,
        enabled: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

/// 17. POST /api/v1/auth/mfa/verify
#[uniffi::export]
pub async fn auth_mfa_verify(
    api_base_url: String,
    code: String,
    storage_dir: String,
    master_key_hex: String,
) -> MfaStatusResult {
    let handle = get_tokio_runtime().spawn(async move {
        let client = reqwest::Client::new();
        let url = format!(
            "{}/api/v1/auth/mfa/verify",
            api_base_url.trim_end_matches('/')
        );
        let (response, request_session) = match send_authenticated_json_with_session(
            &client,
            Method::POST,
            &url,
            Some(json!({ "code": code })),
            &api_base_url,
            &storage_dir,
            &master_key_hex,
        )
        .await
        {
            Ok(result) => result,
            Err(err) => {
                return MfaStatusResult {
                    success: false,
                    enabled: false,
                    verified: false,
                    message: Some(err),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        if status.is_success() {
            let enabled = data.get("enabled").and_then(Value::as_bool).unwrap_or(true);
            let persist_message = match update_session_for_user(
                &storage_dir,
                &master_key_hex,
                &request_session,
                |session| session.mfa_verified = true,
            ) {
                Ok(true) => "MFA berhasil diaktifkan".to_string(),
                Ok(false) => (
                    "MFA berhasil diverifikasi, tetapi sesi lokal berubah. Status lokal tidak ditimpa."
                ).to_string(),
                Err(error) => format!(
                    "MFA berhasil diverifikasi, tetapi gagal memperbarui sesi lokal: {error}"
                ),
            };

            MfaStatusResult {
                success: true,
                enabled,
                verified: true,
                message: Some(persist_message),
            }
        } else {
            MfaStatusResult {
                success: false,
                enabled: false,
                verified: false,
                message: extract_error_message(&body)
                    .or_else(|| Some(format!("Verifikasi MFA gagal (HTTP {})", status.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| MfaStatusResult {
        success: false,
        enabled: false,
        verified: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

/// 18. GET /api/v1/auth/mfa/status
#[uniffi::export]
pub async fn auth_mfa_status(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
) -> MfaStatusResult {
    let handle = get_tokio_runtime().spawn(async move {
        let client = reqwest::Client::new();
        let url = format!(
            "{}/api/v1/auth/mfa/status",
            api_base_url.trim_end_matches('/')
        );

        let response = match send_authenticated_json(
            &client,
            Method::GET,
            &url,
            None,
            &api_base_url,
            &storage_dir,
            &master_key_hex,
        )
        .await
        {
            Ok(res) => res,
            Err(err) => {
                return MfaStatusResult {
                    success: false,
                    enabled: false,
                    verified: false,
                    message: Some(err),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        if status.is_success() {
            let enabled = data
                .get("enabled")
                .and_then(Value::as_bool)
                .unwrap_or(false);
            let verified = data
                .get("verified")
                .and_then(Value::as_bool)
                .unwrap_or(enabled);
            MfaStatusResult {
                success: true,
                enabled,
                verified,
                message: None,
            }
        } else {
            MfaStatusResult {
                success: false,
                enabled: false,
                verified: false,
                message: extract_error_message(&body)
                    .or_else(|| Some(format!("Cek status MFA gagal (HTTP {})", status.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| MfaStatusResult {
        success: false,
        enabled: false,
        verified: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

/// 19. POST /api/v1/auth/mfa/disable
#[uniffi::export]
pub async fn auth_mfa_disable(
    api_base_url: String,
    code: String,
    storage_dir: String,
    master_key_hex: String,
) -> MfaStatusResult {
    let handle = get_tokio_runtime().spawn(async move {
        let client = reqwest::Client::new();
        let url = format!(
            "{}/api/v1/auth/mfa/disable",
            api_base_url.trim_end_matches('/')
        );

        let response = match send_authenticated_json(
            &client,
            Method::POST,
            &url,
            Some(json!({ "code": code })),
            &api_base_url,
            &storage_dir,
            &master_key_hex,
        )
        .await
        {
            Ok(res) => res,
            Err(err) => {
                return MfaStatusResult {
                    success: false,
                    enabled: true,
                    verified: true,
                    message: Some(err),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);

        if status.is_success() {
            MfaStatusResult {
                success: true,
                enabled: false,
                verified: false,
                message: Some("MFA berhasil dinonaktifkan".to_string()),
            }
        } else {
            MfaStatusResult {
                success: false,
                enabled: true,
                verified: true,
                message: extract_error_message(&body).or_else(|| {
                    Some(format!(
                        "Gagal menonaktifkan MFA (HTTP {})",
                        status.as_u16()
                    ))
                }),
            }
        }
    });

    handle.await.unwrap_or_else(|e| MfaStatusResult {
        success: false,
        enabled: true,
        verified: true,
        message: Some(format!("Task execution error: {e}")),
    })
}

/// 20. POST /api/v1/auth/mfa/reset-request
#[uniffi::export]
pub async fn auth_mfa_reset_request(api_base_url: String, email: String) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let url = format!(
            "{}/api/v1/auth/mfa/reset-request",
            api_base_url.trim_end_matches('/')
        );
        let client = reqwest::Client::new();
        let response = match client
            .post(&url)
            .json(&json!({ "email": email }))
            .send()
            .await
        {
            Ok(res) => res,
            Err(err) => {
                return AuthGenericResult {
                    success: false,
                    message: Some(format!("Koneksi reset MFA gagal: {err}")),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let msg = extract_error_message(&body);

        if status.is_success() {
            AuthGenericResult {
                success: true,
                message: msg,
            }
        } else {
            AuthGenericResult {
                success: false,
                message: msg.or_else(|| {
                    Some(format!(
                        "Permintaan reset MFA gagal (HTTP {})",
                        status.as_u16()
                    ))
                }),
            }
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult {
        success: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

/// 21. POST /api/v1/auth/mfa/reset-verify
#[uniffi::export]
pub async fn auth_mfa_reset_verify(
    api_base_url: String,
    email: String,
    otp_code: String,
) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let url = format!(
            "{}/api/v1/auth/mfa/reset-verify",
            api_base_url.trim_end_matches('/')
        );
        let client = reqwest::Client::new();
        let response = match client
            .post(&url)
            .json(&json!({
                "email": email,
                "otp_code": otp_code
            }))
            .send()
            .await
        {
            Ok(res) => res,
            Err(err) => {
                return AuthGenericResult {
                    success: false,
                    message: Some(format!("Koneksi verifikasi reset MFA gagal: {err}")),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let msg = extract_error_message(&body);

        if status.is_success() {
            AuthGenericResult {
                success: true,
                message: msg.or_else(|| Some("MFA berhasil direset".to_string())),
            }
        } else {
            AuthGenericResult {
                success: false,
                message: msg.or_else(|| {
                    Some(format!(
                        "Verifikasi OTP reset MFA gagal (HTTP {})",
                        status.as_u16()
                    ))
                }),
            }
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult {
        success: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

// ============================================================================
// SESSION MANAGEMENT ENDPOINTS
// ============================================================================

fn parse_sessions_payload(body: &Value) -> (Vec<SessionItem>, u32, u32) {
    let items = body
        .get("data")
        .and_then(Value::as_array)
        .map(|arr| {
            arr.iter()
                .filter_map(|item| {
                    Some(SessionItem {
                        id: string_field(item, "id")?,
                        user_id: string_field(item, "userId")
                            .or_else(|| string_field(item, "user_id"))
                            .unwrap_or_default(),
                        created_at: string_field(item, "createdAt")
                            .or_else(|| string_field(item, "created_at"))
                            .unwrap_or_default(),
                        expires_at: string_field(item, "expiresAt")
                            .or_else(|| string_field(item, "expires_at"))
                            .unwrap_or_default(),
                        device_info: string_field(item, "deviceInfo")
                            .or_else(|| string_field(item, "device_info"))
                            .unwrap_or_else(|| "Unknown".to_string()),
                    })
                })
                .collect::<Vec<_>>()
        })
        .unwrap_or_default();

    let meta = body.get("meta").unwrap_or(&Value::Null);
    let active_count = meta
        .get("active_count")
        .and_then(Value::as_u64)
        .map(|v| v as u32)
        .unwrap_or(items.len() as u32);
    let max_sessions = meta
        .get("max_sessions")
        .and_then(Value::as_u64)
        .map(|v| v as u32)
        .unwrap_or(3);

    (items, active_count, max_sessions)
}

/// 22. GET /api/v1/auth/sessions
#[uniffi::export]
pub async fn auth_get_sessions(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
) -> SessionListResult {
    let handle = get_tokio_runtime().spawn(async move {
        let client = reqwest::Client::new();
        let url = format!(
            "{}/api/v1/auth/sessions",
            api_base_url.trim_end_matches('/')
        );

        let response = match send_authenticated_json(
            &client,
            Method::GET,
            &url,
            None,
            &api_base_url,
            &storage_dir,
            &master_key_hex,
        )
        .await
        {
            Ok(res) => res,
            Err(err) => {
                return SessionListResult {
                    success: false,
                    sessions: vec![],
                    active_count: 0,
                    max_sessions: 3,
                    message: Some(err),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);

        if status.is_success() {
            let (sessions, active_count, max_sessions) = parse_sessions_payload(&body);
            SessionListResult {
                success: true,
                sessions,
                active_count,
                max_sessions,
                message: None,
            }
        } else {
            SessionListResult {
                success: false,
                sessions: vec![],
                active_count: 0,
                max_sessions: 3,
                message: extract_error_message(&body).or_else(|| {
                    Some(format!(
                        "Gagal mengambil daftar sesi (HTTP {})",
                        status.as_u16()
                    ))
                }),
            }
        }
    });

    handle.await.unwrap_or_else(|e| SessionListResult {
        success: false,
        sessions: vec![],
        active_count: 0,
        max_sessions: 3,
        message: Some(format!("Task execution error: {e}")),
    })
}

/// 23. DELETE /api/v1/auth/sessions/{sessionId}
#[uniffi::export]
pub async fn auth_revoke_session(
    api_base_url: String,
    session_id: String,
    storage_dir: String,
    master_key_hex: String,
) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let client = reqwest::Client::new();
        let url = format!(
            "{}/api/v1/auth/sessions/{}",
            api_base_url.trim_end_matches('/'),
            session_id.trim()
        );

        let response = match send_authenticated_json(
            &client,
            Method::DELETE,
            &url,
            None,
            &api_base_url,
            &storage_dir,
            &master_key_hex,
        )
        .await
        {
            Ok(res) => res,
            Err(err) => {
                return AuthGenericResult {
                    success: false,
                    message: Some(err),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);

        if status.is_success() {
            AuthGenericResult {
                success: true,
                message: extract_error_message(&body)
                    .or_else(|| Some("Sesi perangkat berhasil dicabut".to_string())),
            }
        } else {
            AuthGenericResult {
                success: false,
                message: extract_error_message(&body)
                    .or_else(|| Some(format!("Gagal mencabut sesi (HTTP {})", status.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult {
        success: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

/// 24. DELETE /api/v1/auth/sessions/others
#[uniffi::export]
pub async fn auth_revoke_other_sessions(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let client = reqwest::Client::new();
        let url = format!(
            "{}/api/v1/auth/sessions/others",
            api_base_url.trim_end_matches('/')
        );

        let response = match send_authenticated_json(
            &client,
            Method::DELETE,
            &url,
            None,
            &api_base_url,
            &storage_dir,
            &master_key_hex,
        )
        .await
        {
            Ok(res) => res,
            Err(err) => {
                return AuthGenericResult {
                    success: false,
                    message: Some(err),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);

        if status.is_success() {
            AuthGenericResult {
                success: true,
                message: extract_error_message(&body)
                    .or_else(|| Some("Sesi perangkat lain berhasil dicabut".to_string())),
            }
        } else {
            AuthGenericResult {
                success: false,
                message: extract_error_message(&body).or_else(|| {
                    Some(format!(
                        "Gagal mencabut sesi lainnya (HTTP {})",
                        status.as_u16()
                    ))
                }),
            }
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult {
        success: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

/// 25. DELETE /api/v1/auth/sessions
#[uniffi::export]
pub async fn auth_revoke_all_sessions(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let client = reqwest::Client::new();
        let url = format!(
            "{}/api/v1/auth/sessions",
            api_base_url.trim_end_matches('/')
        );

        let response = match send_authenticated_json(
            &client,
            Method::DELETE,
            &url,
            None,
            &api_base_url,
            &storage_dir,
            &master_key_hex,
        )
        .await
        {
            Ok(res) => res,
            Err(err) => {
                return AuthGenericResult {
                    success: false,
                    message: Some(err),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);

        if status.is_success() {
            let _ = storage::clear_session(&storage_dir);
            AuthGenericResult {
                success: true,
                message: extract_error_message(&body)
                    .or_else(|| Some("Seluruh sesi berhasil dicabut".to_string())),
            }
        } else {
            AuthGenericResult {
                success: false,
                message: extract_error_message(&body).or_else(|| {
                    Some(format!(
                        "Gagal mencabut semua sesi (HTTP {})",
                        status.as_u16()
                    ))
                }),
            }
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult {
        success: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_avatar_url_field_prefers_canonical_snake_case() {
        let payload = json!({
            "avatar_url": "https://example.com/canonical.webp",
            "avatarUrl": "https://example.com/camel.webp",
            "profile_photo_path": "https://example.com/legacy.webp"
        });

        assert_eq!(
            avatar_url_field(&payload).as_deref(),
            Some("https://example.com/canonical.webp")
        );
    }

    #[test]
    fn test_avatar_url_field_supports_canonical_camel_case() {
        let payload = json!({
            "avatarUrl": "https://example.com/canonical.webp",
            "profile_photo_path": "https://example.com/legacy.webp"
        });

        assert_eq!(
            avatar_url_field(&payload).as_deref(),
            Some("https://example.com/canonical.webp")
        );
    }

    #[test]
    fn test_avatar_url_field_falls_back_to_legacy_snake_case() {
        let payload = json!({
            "profile_photo_path": "https://example.com/legacy.webp"
        });

        assert_eq!(
            avatar_url_field(&payload).as_deref(),
            Some("https://example.com/legacy.webp")
        );
    }

    #[test]
    fn test_avatar_url_field_falls_back_to_legacy_camel_case() {
        let payload = json!({
            "profilePhotoPath": "https://example.com/legacy.webp"
        });

        assert_eq!(
            avatar_url_field(&payload).as_deref(),
            Some("https://example.com/legacy.webp")
        );
    }

    #[test]
    fn test_avatar_url_field_returns_none_without_avatar() {
        assert_eq!(avatar_url_field(&json!({})), None);
    }

    #[test]
    fn test_parse_user_dto_profile_fields_and_camel_case() {
        let payload = json!({
            "id": "user-123",
            "name": "Anima User",
            "email": "user@animaunity.id",
            "role": "USER",
            "emailVerifiedAt": "2026-01-01T00:00:00Z",
            "createdAt": "2025-01-01T00:00:00Z",
            "avatarUrl": "https://example.com/avatar.webp",
            "bio": "Pet lover",
            "phone": "+628123456789",
            "dateOfBirth": "1998-05-20",
            "gender": "MALE",
            "city": "Bekasi",
            "country": "Indonesia",
            "profileVersion": 7,
            "deletedAt": null
        });

        let user = parse_user_dto(&payload).expect("user DTO should parse");

        assert_eq!(user.id, "user-123");
        assert_eq!(user.bio.as_deref(), Some("Pet lover"));
        assert_eq!(user.phone.as_deref(), Some("+628123456789"));
        assert_eq!(user.date_of_birth.as_deref(), Some("1998-05-20"));
        assert_eq!(user.gender.as_deref(), Some("MALE"));
        assert_eq!(user.city.as_deref(), Some("Bekasi"));
        assert_eq!(user.country.as_deref(), Some("Indonesia"));
        assert_eq!(user.profile_version, Some(7));
        assert_eq!(
            user.avatar_url.as_deref(),
            Some("https://example.com/avatar.webp")
        );
        assert!(user.deleted_at.is_none());
    }

    #[test]
    fn test_parse_user_dto_snake_case_profile_fields() {
        let payload = json!({
            "id": "user-456",
            "name": "Test User",
            "email": "test@example.com",
            "bio": "Hello",
            "date_of_birth": "2000-01-01",
            "profile_version": 12,
            "deleted_at": "2026-01-01T00:00:00Z"
        });

        let user = parse_user_dto(&payload).expect("user DTO should parse");

        assert_eq!(user.bio.as_deref(), Some("Hello"));
        assert_eq!(user.date_of_birth.as_deref(), Some("2000-01-01"));
        assert_eq!(user.profile_version, Some(12));
        assert_eq!(user.deleted_at.as_deref(), Some("2026-01-01T00:00:00Z"));
    }

    #[test]
    fn test_parse_oauth2_login_response() {
        let temp_dir = std::env::temp_dir().join("animaunity_test_oauth2_parse_v2");
        let storage_dir = temp_dir.to_str().unwrap();
        let master_key = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";

        let payload = json!({
            "message": "OAuth2 login successful",
            "token": "jwt_access_token_sample",
            "refresh_token": "refresh_token_sample",
            "user": {
                "id": "4542100d-5239-4f51-8e83-1b23ddd13089",
                "name": "Anima Unity",
                "email": "animaunityapp@gmail.com",
                "role": "user",
                "email_verified_at": "2026-05-21T11:49:49.359807",
                "created_at": "2026-05-21T11:49:49.359836"
            }
        });

        let result = parse_auth_session_response(
            true,
            200,
            &payload,
            storage_dir,
            master_key,
            "Login OAuth2 gagal",
        );

        assert!(result.success);
        assert!(!result.mfa_required);
        let user = result.user.expect("User harus ter-parse");
        assert_eq!(user.email, "animaunityapp@gmail.com");

        let saved = storage::load_session(storage_dir, master_key)
            .unwrap()
            .unwrap();
        assert_eq!(saved.access_token, "jwt_access_token_sample");
        let _ = storage::clear_session(storage_dir);
    }

    #[test]
    fn test_parse_mfa_required_login_response() {
        let payload = json!({
            "message": "MFA code required"
        });

        let result = parse_auth_session_response(
            false,
            401,
            &payload,
            "/tmp/nonexistent",
            "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
            "Login gagal",
        );

        assert!(!result.success);
        assert!(result.mfa_required);
        assert_eq!(result.message.as_deref(), Some("MFA code required"));
    }

    #[test]
    fn test_parse_refresh_and_sessions_payload() {
        let temp_dir = std::env::temp_dir().join("animaunity_test_refresh_sessions");
        let storage_dir = temp_dir.to_str().unwrap();
        let master_key = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";

        let initial = SessionTokens {
            access_token: "old_access".to_string(),
            refresh_token: "old_refresh".to_string(),
            user: Some(AuthUser {
                id: "u1".to_string(),
                name: "Zi".to_string(),
                email: "zi@animaunity.id".to_string(),
                role: "user".to_string(),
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
        };
        storage::save_session(storage_dir, master_key, &initial).unwrap();

        let refresh_body = json!({
            "data": {
                "access_token": "new_access_123",
                "refresh_token": "new_refresh_456",
                "token_type": "Bearer",
                "expires_in": 3600
            }
        });
        let master_key_bytes = hex::decode(master_key).unwrap();
        let (_, expected_epoch) = storage::load_session_with_epoch(storage_dir, &master_key_bytes)
            .unwrap()
            .unwrap();

        let refreshed = parse_refresh_response(
            true,
            200,
            &refresh_body,
            &initial,
            storage_dir,
            &master_key_bytes,
            expected_epoch,
        );
        assert!(refreshed.success);
        let loaded = storage::load_session(storage_dir, master_key)
            .unwrap()
            .unwrap();
        assert_eq!(loaded.access_token, "new_access_123");
        assert_eq!(loaded.refresh_token, "new_refresh_456");

        let sessions_body = json!({
            "data": [
                {
                    "id": "sess-1",
                    "userId": "u1",
                    "createdAt": "2026-11-13T10:00:00",
                    "expiresAt": "2026-11-20T10:00:00",
                    "deviceInfo": "Android 15"
                }
            ],
            "meta": {
                "active_count": 1,
                "max_sessions": 3
            }
        });
        let (sessions, active, max) = parse_sessions_payload(&sessions_body);
        assert_eq!(sessions.len(), 1);
        assert_eq!(sessions[0].id, "sess-1");
        assert_eq!(sessions[0].device_info, "Android 15");
        assert_eq!(active, 1);
        assert_eq!(max, 3);

        let _ = storage::clear_session(storage_dir);
    }

    #[test]
    fn test_avatar_mime_accepts_only_supported_extensions() {
        assert_eq!(
            avatar_mime_for_path(Path::new("avatar.jpg")).unwrap(),
            "image/jpeg"
        );
        assert_eq!(
            avatar_mime_for_path(Path::new("avatar.JPEG")).unwrap(),
            "image/jpeg"
        );
        assert_eq!(
            avatar_mime_for_path(Path::new("avatar.png")).unwrap(),
            "image/png"
        );
        assert_eq!(
            avatar_mime_for_path(Path::new("avatar.webp")).unwrap(),
            "image/webp"
        );
        assert!(avatar_mime_for_path(Path::new("avatar.gif")).is_err());
        assert!(avatar_mime_for_path(Path::new("avatar.heic")).is_err());
        assert!(avatar_mime_for_path(Path::new("avatar")).is_err());
    }

    #[test]
    fn test_validate_avatar_image_checks_format_signature() {
        let jpeg = [0xFF, 0xD8, 0xFF, 0x00];
        let png = b"\x89PNG\r\n\x1A\n";
        let webp = b"RIFF\x00\x00\x00\x00WEBP";

        assert!(validate_avatar_image(&jpeg, "image/jpeg").is_ok());
        assert!(validate_avatar_image(png, "image/png").is_ok());
        assert!(validate_avatar_image(webp, "image/webp").is_ok());

        assert!(validate_avatar_image(&jpeg, "image/png").is_err());
        assert!(validate_avatar_image(&[], "image/jpeg").is_err());
        assert!(validate_avatar_image(b"not-an-image", "image/jpeg").is_err());
    }

    #[test]
    fn test_avatar_url_requires_valid_http_or_https_url() {
        assert!(is_valid_avatar_url("https://cdn.example.com/avatar.webp"));
        assert!(is_valid_avatar_url("http://localhost/avatar.jpg"));
        assert!(!is_valid_avatar_url(""));
        assert!(!is_valid_avatar_url("javascript:alert(1)"));
        assert!(!is_valid_avatar_url("file:///tmp/avatar.jpg"));
        assert!(!is_valid_avatar_url("not-a-url"));
    }
}
