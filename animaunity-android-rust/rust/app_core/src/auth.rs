use crate::storage::{self, AuthUser, SessionTokens};
use serde_json::{json, Value};
use std::sync::OnceLock;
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

pub fn string_field(value: &Value, key: &str) -> Option<String> {
    value.get(key).and_then(Value::as_str).map(str::to_owned)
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

    let message = string_field(body, "message")
        .or_else(|| string_field(body, "error"))
        .or_else(|| string_field(data, "message"));

    let mfa_required = data
        .get("mfa_required")
        .and_then(Value::as_bool)
        .unwrap_or_else(|| {
            message
                .as_deref()
                .map(|m| {
                    let m = m.to_lowercase();
                    m.contains("mfa") || m.contains("two-factor") || m.contains("2fa")
                })
                .unwrap_or(false)
        });

    let access_token =
        string_field(data, "token").or_else(|| string_field(data, "access_token"));
    let refresh_token = string_field(data, "refresh_token");

    let user = data.get("user").and_then(|value| {
        Some(AuthUser {
            id: string_field(value, "id")?,
            name: string_field(value, "name")?,
            email: string_field(value, "email")?,
            role: string_field(value, "role").unwrap_or_default(),
            email_verified_at: string_field(value, "email_verified_at"),
            created_at: string_field(value, "created_at"),
            avatar_url: string_field(value, "avatar_url"),
        })
    });

    let success =
        status_ok && access_token.is_some() && refresh_token.is_some() && user.is_some();

    if success {
        if let (Some(access), Some(refresh)) = (access_token, refresh_token) {
            let tokens = SessionTokens {
                access_token: access,
                refresh_token: refresh,
                user: user.clone(),
                mfa_verified: !mfa_required,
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

#[uniffi::export]
pub async fn auth_check_session(
    storage_dir: String,
    master_key_hex: String,
) -> SessionCheckResult {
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

#[uniffi::export]
pub async fn auth_login(
    api_base_url: String,
    email: String,
    password: String,
    storage_dir: String,
    master_key_hex: String,
) -> LoginResult {
    let handle = get_tokio_runtime().spawn(async move {
        let url = format!("{}/api/v1/auth/login", api_base_url.trim_end_matches('/'));

        let client = reqwest::Client::new();
        let response = client
            .post(&url)
            .json(&json!({"email": email, "password": password}))
            .send()
            .await;

        let response = match response {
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

#[uniffi::export]
pub async fn auth_oauth2(
    api_base_url: String,
    provider: String,
    id_token: String,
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
        let response = client
            .post(&url)
            .json(&json!({
                "provider": provider,
                "id_token": id_token
            }))
            .send()
            .await;

        let response = match response {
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

#[uniffi::export]
pub async fn auth_register(
    api_base_url: String,
    name: String,
    email: String,
    password: String,
) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let url = format!("{}/api/v1/auth/register", api_base_url.trim_end_matches('/'));
        let client = reqwest::Client::new();
        let response = client
            .post(&url)
            .json(&json!({
                "name": name,
                "email": email,
                "password": password,
                "passwordConfirmation": password,
                "password_confirmation": password
            }))
            .send()
            .await;

        let response = match response {
            Ok(res) => res,
            Err(err) => return AuthGenericResult { success: false, message: Some(format!("Koneksi register gagal: {err}")) }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let msg = string_field(&body, "message").or_else(|| string_field(&body, "error"));

        if status.is_success() {
            AuthGenericResult { success: true, message: msg }
        } else {
            AuthGenericResult {
                success: false,
                message: msg.or_else(|| Some(format!("Registrasi gagal (HTTP {})", status.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult { success: false, message: Some(format!("Task execution error: {e}")) })
}

#[uniffi::export]
pub async fn auth_verify_email(
    api_base_url: String,
    code: String,
) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let url = format!("{}/api/v1/auth/email/verify", api_base_url.trim_end_matches('/'));
        let client = reqwest::Client::new();
        let response = client
            .post(&url)
            .json(&json!({ "code": code }))
            .send()
            .await;

        let response = match response {
            Ok(res) => res,
            Err(err) => return AuthGenericResult { success: false, message: Some(format!("Koneksi verifikasi email gagal: {err}")) }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let msg = string_field(&body, "message").or_else(|| string_field(&body, "error"));

        if status.is_success() {
            AuthGenericResult { success: true, message: msg }
        } else {
            AuthGenericResult {
                success: false,
                message: msg.or_else(|| Some(format!("Verifikasi email gagal (HTTP {})", status.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult { success: false, message: Some(format!("Task execution error: {e}")) })
}

#[uniffi::export]
pub async fn auth_verify_email_link(
    api_base_url: String,
    token: String,
) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let url = format!("{}/api/v1/auth/email/verify-link?token={}", api_base_url.trim_end_matches('/'), token);
        let client = reqwest::Client::new();
        let response = client.get(&url).send().await;

        let response = match response {
            Ok(res) => res,
            Err(err) => return AuthGenericResult { success: false, message: Some(format!("Koneksi verifikasi tautan email gagal: {err}")) }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let msg = string_field(&body, "message").or_else(|| string_field(&body, "error"));

        if status.is_success() {
            AuthGenericResult { success: true, message: msg }
        } else {
            AuthGenericResult {
                success: false,
                message: msg.or_else(|| Some(format!("Verifikasi email gagal (HTTP {})", status.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult { success: false, message: Some(format!("Task execution error: {e}")) })
}

#[uniffi::export]
pub async fn auth_get_email_status(
    api_base_url: String,
    email: String,
) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let url = format!("{}/api/v1/auth/email/status", api_base_url.trim_end_matches('/'));
        let client = reqwest::Client::new();
        let response = client.get(&url).query(&[("email", &email)]).send().await;

        let response = match response {
            Ok(res) => res,
            Err(err) => return AuthGenericResult { success: false, message: Some(format!("Koneksi status email gagal: {err}")) }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        let verified = data.get("verified").and_then(Value::as_bool).unwrap_or(false);
        let msg = string_field(&body, "message").or_else(|| string_field(&body, "error"));

        if status.is_success() && verified {
            AuthGenericResult { success: true, message: msg }
        } else if status.is_success() {
            AuthGenericResult {
                success: false,
                message: Some("Email belum diverifikasi. Silakan periksa kotak masuk atau folder spam Anda.".to_string()),
            }
        } else {
            AuthGenericResult {
                success: false,
                message: msg.or_else(|| Some(format!("Cek status email gagal (HTTP {})", status.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult { success: false, message: Some(format!("Task execution error: {e}")) })
}

#[uniffi::export]
pub async fn auth_resend_email_verification(
    api_base_url: String,
    email: String,
) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let url = format!("{}/api/v1/auth/email/resend", api_base_url.trim_end_matches('/'));
        let client = reqwest::Client::new();
        let response = client
            .post(&url)
            .json(&json!({ "email": email }))
            .send()
            .await;

        let response = match response {
            Ok(res) => res,
            Err(err) => return AuthGenericResult { success: false, message: Some(format!("Koneksi ulang email gagal: {err}")) }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let msg = string_field(&body, "message").or_else(|| string_field(&body, "error"));

        if status.is_success() {
            AuthGenericResult { success: true, message: msg }
        } else {
            AuthGenericResult {
                success: false,
                message: msg.or_else(|| Some(format!("Pengiriman ulang gagal (HTTP {})", status.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult { success: false, message: Some(format!("Task execution error: {e}")) })
}

#[uniffi::export]
pub async fn auth_forgot_password(
    api_base_url: String,
    email: String,
) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let url = format!("{}/api/v1/auth/password/forgot", api_base_url.trim_end_matches('/'));
        let client = reqwest::Client::new();
        let response = client
            .post(&url)
            .json(&json!({ "email": email }))
            .send()
            .await;

        let response = match response {
            Ok(res) => res,
            Err(err) => return AuthGenericResult { success: false, message: Some(format!("Koneksi forgot password gagal: {err}")) }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let msg = string_field(&body, "message").or_else(|| string_field(&body, "error"));

        if status.is_success() {
            AuthGenericResult { success: true, message: msg }
        } else {
            AuthGenericResult {
                success: false,
                message: msg.or_else(|| Some(format!("Permintaan lupa password gagal (HTTP {})", status.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult { success: false, message: Some(format!("Task execution error: {e}")) })
}

#[uniffi::export]
pub async fn auth_reset_password(
    api_base_url: String,
    email: String,
    code: String,
    new_password: String,
) -> AuthGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let url = format!("{}/api/v1/auth/password/reset", api_base_url.trim_end_matches('/'));
        let client = reqwest::Client::new();
        let response = client
            .post(&url)
            .json(&json!({
                "email": email,
                "code": code,
                "password": new_password,
                "passwordConfirmation": new_password,
                "password_confirmation": new_password
            }))
            .send()
            .await;

        let response = match response {
            Ok(res) => res,
            Err(err) => return AuthGenericResult { success: false, message: Some(format!("Koneksi reset password gagal: {err}")) }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let msg = string_field(&body, "message").or_else(|| string_field(&body, "error"));

        if status.is_success() {
            AuthGenericResult { success: true, message: msg }
        } else {
            AuthGenericResult {
                success: false,
                message: msg.or_else(|| Some(format!("Reset password gagal (HTTP {})", status.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| AuthGenericResult { success: false, message: Some(format!("Task execution error: {e}")) })
}

#[uniffi::export]
pub async fn auth_verify_mfa(
    api_base_url: String,
    code: String,
    storage_dir: String,
    master_key_hex: String,
) -> LoginResult {
    let handle = get_tokio_runtime().spawn(async move {
        let mut tokens = match storage::load_session(&storage_dir, &master_key_hex) {
            Ok(Some(t)) => t,
            _ => {
                return LoginResult {
                    success: false,
                    mfa_required: true,
                    user: None,
                    message: Some("Sesi MFA tidak ditemukan".to_string()),
                }
            }
        };

        let url = format!("{}/api/v1/auth/mfa/verify", api_base_url.trim_end_matches('/'));
        let client = reqwest::Client::new();
        let response = client
            .post(&url)
            .header("Authorization", format!("Bearer {}", tokens.access_token))
            .json(&json!({ "code": code }))
            .send()
            .await;

        let response = match response {
            Ok(res) => res,
            Err(err) => {
                return LoginResult {
                    success: false,
                    mfa_required: true,
                    user: None,
                    message: Some(format!("Koneksi verifikasi MFA gagal: {err}")),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        if status.is_success() {
            tokens.mfa_verified = true;
            if let Some(new_token) = string_field(data, "token").or_else(|| string_field(data, "access_token")) {
                tokens.access_token = new_token;
            }
            if let Some(new_refresh) = string_field(data, "refresh_token") {
                tokens.refresh_token = new_refresh;
            }
            let _ = storage::save_session(&storage_dir, &master_key_hex, &tokens);

            LoginResult {
                success: true,
                mfa_required: false,
                user: tokens.user,
                message: None,
            }
        } else {
            let msg = string_field(&body, "message")
                .unwrap_or_else(|| format!("Verifikasi MFA gagal (HTTP {})", status.as_u16()));
            LoginResult {
                success: false,
                mfa_required: true,
                user: None,
                message: Some(msg),
            }
        }
    });

    handle.await.unwrap_or_else(|e| LoginResult {
        success: false,
        mfa_required: true,
        user: None,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
pub async fn auth_get_mfa_status(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
) -> MfaStatusResult {
    let handle = get_tokio_runtime().spawn(async move {
        let tokens = match storage::load_session(&storage_dir, &master_key_hex) {
            Ok(Some(t)) => t,
            Ok(None) => {
                return MfaStatusResult {
                    success: false,
                    enabled: false,
                    verified: false,
                    message: Some("Sesi tidak ditemukan".to_string()),
                }
            }
            Err(e) => {
                return MfaStatusResult {
                    success: false,
                    enabled: false,
                    verified: false,
                    message: Some(format!("Gagal membaca sesi: {e}")),
                }
            }
        };

        let url = format!("{}/api/v1/auth/mfa/status", api_base_url.trim_end_matches('/'));
        let client = reqwest::Client::new();
        let response = client
            .get(&url)
            .header("Authorization", format!("Bearer {}", tokens.access_token))
            .send()
            .await;

        let response = match response {
            Ok(res) => res,
            Err(err) => {
                return MfaStatusResult {
                    success: false,
                    enabled: false,
                    verified: false,
                    message: Some(format!("Koneksi MFA status gagal: {err}")),
                }
            }
        };

        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        let enabled = data.get("enabled").and_then(Value::as_bool).unwrap_or(false);
        let verified = data.get("verified").and_then(Value::as_bool).unwrap_or(false);

        MfaStatusResult {
            success: true,
            enabled,
            verified,
            message: None,
        }
    });

    handle.await.unwrap_or_else(|e| MfaStatusResult {
        success: false,
        enabled: false,
        verified: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
pub async fn auth_logout(storage_dir: String) -> bool {
    storage::clear_session(&storage_dir).is_ok()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_parse_oauth2_login_response() {
        let temp_dir = std::env::temp_dir().join("animaunity_test_oauth2_parse");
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
        assert_eq!(user.name, "Anima Unity");

        let saved = storage::load_session(storage_dir, master_key).unwrap().unwrap();
        assert_eq!(saved.access_token, "jwt_access_token_sample");
        assert_eq!(saved.refresh_token, "refresh_token_sample");

        let _ = storage::clear_session(storage_dir);
    }
}
