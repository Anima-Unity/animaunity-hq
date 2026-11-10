uniffi::setup_scaffolding!();

use serde_json::{json, Value};
use std::sync::Mutex;

static SESSION: Mutex<Option<(String, String)>> = Mutex::new(None);

#[derive(uniffi::Record)]
pub struct AuthUser {
    pub id: String,
    pub name: String,
    pub email: String,
    pub role: String,
    pub email_verified_at: Option<String>,
    pub created_at: Option<String>,
    pub avatar_url: Option<String>,
}

#[derive(uniffi::Record)]
pub struct LoginResult {
    pub success: bool,
    pub mfa_required: bool,
    pub user: Option<AuthUser>,
    pub message: Option<String>,
}

fn string_field(value: &Value, key: &str) -> Option<String> {
    value.get(key).and_then(Value::as_str).map(str::to_owned)
}

#[uniffi::export]
pub fn login(api_base_url: String, email: String, password: String) -> LoginResult {
    let url = format!("{}/auth/login", api_base_url.trim_end_matches('/'));

    let response = reqwest::blocking::Client::new()
        .post(url)
        .json(&json!({"email": email, "password": password}))
        .send();

    let response = match response {
        Ok(response) => response,
        Err(error) => return LoginResult {
            success: false,
            mfa_required: false,
            user: None,
            message: Some(format!("Koneksi gagal: {error}")),
        },
    };

    let status = response.status();
    let body = response.json::<Value>().unwrap_or(Value::Null);
    let data = body.get("data").unwrap_or(&body);

    let message = string_field(&body, "message")
        .or_else(|| string_field(&body, "error"))
        .or_else(|| string_field(data, "message"));

    let mfa_required = message.as_deref()
        .map(|m| {
            let m = m.to_lowercase();
            m.contains("mfa") || m.contains("two-factor") || m.contains("2fa")
        })
        .unwrap_or(false);

    let access_token = string_field(data, "token")
        .or_else(|| string_field(data, "access_token"));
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

    let success = status.is_success()
        && access_token.is_some()
        && refresh_token.is_some()
        && user.is_some();

    if success {
        if let (Some(access), Some(refresh)) = (access_token, refresh_token) {
            if let Ok(mut session) = SESSION.lock() {
                *session = Some((access, refresh));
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
            message.or_else(|| Some(format!("Login gagal (HTTP {})", status.as_u16())))
        },
    }
}

#[uniffi::export]
pub fn clear_session() {
    if let Ok(mut session) = SESSION.lock() {
        *session = None;
    }
}

#[uniffi::export]
pub fn greet(name: String) -> String {
    format!("Hello, {name}! Rust is running on Android.")
}
