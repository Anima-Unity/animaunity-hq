use crate::auth::{get_tokio_runtime, string_field};
use crate::storage::{self, AuthUser};
use serde_json::Value;

#[derive(uniffi::Record, Debug, Clone)]
pub struct ProfileResult {
    pub success: bool,
    pub user: Option<AuthUser>,
    pub message: Option<String>,
}

#[uniffi::export]
pub async fn user_get_profile(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
) -> ProfileResult {
    let handle = get_tokio_runtime().spawn(async move {
        let mut session = match storage::load_session(&storage_dir, &master_key_hex) {
            Ok(Some(s)) => s,
            _ => {
                return ProfileResult {
                    success: false,
                    user: None,
                    message: Some("Sesi tidak ditemukan".to_string()),
                }
            }
        };

        let url = format!("{}/api/v1/users/me/profile", api_base_url.trim_end_matches('/'));
        let client = reqwest::Client::new();
        let response = client
            .get(&url)
            .header("Authorization", format!("Bearer {}", session.access_token))
            .send()
            .await;

        let response = match response {
            Ok(res) => res,
            Err(err) => {
                return ProfileResult {
                    success: false,
                    user: session.user,
                    message: Some(format!("Koneksi profil gagal: {err}")),
                }
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        if status.is_success() {
            let user_val = if data.get("id").is_some() { data } else { data.get("user").unwrap_or(data) };
            let user = AuthUser {
                id: string_field(user_val, "id").unwrap_or_default(),
                name: string_field(user_val, "name").unwrap_or_default(),
                email: string_field(user_val, "email").unwrap_or_default(),
                role: string_field(user_val, "role").unwrap_or_default(),
                email_verified_at: string_field(user_val, "email_verified_at"),
                created_at: string_field(user_val, "created_at"),
                avatar_url: string_field(user_val, "avatar_url"),
            };

            session.user = Some(user.clone());
            let _ = storage::save_session(&storage_dir, &master_key_hex, &session);

            ProfileResult {
                success: true,
                user: Some(user),
                message: None,
            }
        } else {
            ProfileResult {
                success: false,
                user: session.user,
                message: Some(format!("Gagal mengambil profil (HTTP {})", status.as_u16())),
            }
        }
    });

    handle.await.unwrap_or_else(|e| ProfileResult {
        success: false,
        user: None,
        message: Some(format!("Task execution error: {e}")),
    })
}
