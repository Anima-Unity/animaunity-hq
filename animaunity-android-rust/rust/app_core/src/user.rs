use crate::auth::{
    get_tokio_runtime, send_authenticated_json, string_field,
};
use reqwest::Method;
use serde_json::{json, Value};
use crate::storage::{self, AuthUser};

fn string_field_alias(value: &Value, snake: &str, camel: &str) -> Option<String> {
    string_field(value, snake).or_else(|| string_field(value, camel))
}

fn i64_field_alias(value: &Value, snake: &str, camel: &str) -> Option<i64> {
    value
        .get(snake)
        .or_else(|| value.get(camel))
        .and_then(Value::as_i64)
}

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
        let url = format!(
            "{}/api/v1/users/me/profile",
            api_base_url.trim_end_matches('/')
        );
        let client = reqwest::Client::new();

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
            Ok(response) => response,
            Err(error) => {
                return ProfileResult {
                    success: false,
                    user: None,
                    message: Some(error),
                };
            }
        };

        let status = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        if status.is_success() {
            let user_val = if data.get("id").is_some() { data } else { data.get("user").unwrap_or(data) };

            if user_val
                .get("id")
                .and_then(Value::as_str)
                .is_none_or(|id| id.trim().is_empty())
            {
                return ProfileResult {
                    success: false,
                    user: None,
                    message: Some(
                        "Respons profil tidak memiliki ID pengguna yang valid.".to_string(),
                    ),
                };
            }

            let user = AuthUser {
                id: string_field(user_val, "id").unwrap_or_default(),
                name: string_field(user_val, "name").unwrap_or_default(),
                email: string_field(user_val, "email").unwrap_or_default(),
                role: string_field(user_val, "role").unwrap_or_default(),
                email_verified_at: string_field_alias(
                    user_val, "email_verified_at", "emailVerifiedAt"
                ),
                created_at: string_field_alias(user_val, "created_at", "createdAt"),
                avatar_url: string_field_alias(user_val, "avatar_url", "avatarUrl"),
                bio: string_field(user_val, "bio"),
                phone: string_field(user_val, "phone"),
                date_of_birth: string_field_alias(
                    user_val, "date_of_birth", "dateOfBirth"
                ),
                gender: string_field(user_val, "gender"),
                city: string_field(user_val, "city"),
                country: string_field(user_val, "country"),
                profile_version: i64_field_alias(
                    user_val, "profile_version", "profileVersion"
                ),
                deleted_at: string_field_alias(user_val, "deleted_at", "deletedAt"),
            };

            // Reload the session because the authenticated helper may have
            // rotated and persisted its access/refresh tokens.
            let mut session = match storage::load_session(&storage_dir, &master_key_hex) {
                Ok(Some(session)) => session,
                Ok(None) => {
                    return ProfileResult {
                        success: false,
                        user: None,
                        message: Some("Sesi hilang setelah mengambil profil".to_string()),
                    };
                }
                Err(error) => {
                    return ProfileResult {
                        success: false,
                        user: None,
                        message: Some(format!("Gagal memuat sesi lokal: {error}")),
                    };
                }
            };

            session.user = Some(user.clone());

            if let Err(error) =
                storage::save_session(&storage_dir, &master_key_hex, &session)
            {
                return ProfileResult {
                    success: true,
                    user: Some(user),
                    message: Some(format!(
                        "Profil berhasil diambil, tetapi session lokal gagal disimpan: {error}"
                    )),
                };
            }

            ProfileResult {
                success: true,
                user: Some(user),
                message: None,
            }
        } else {
            let message = string_field(&body, "detail")
                .or_else(|| string_field(&body, "message"))
                .or_else(|| string_field(&body, "error"))
                .or_else(|| string_field(&body, "title"))
                .unwrap_or_else(|| {
                    format!("Gagal mengambil profil (HTTP {})", status.as_u16())
                });

            ProfileResult {
                success: false,
                user: None,
                message: Some(message),
            }
        }
    });

    handle.await.unwrap_or_else(|e| ProfileResult {
        success: false,
        user: None,
        message: Some(format!("Task execution error: {e}")),
    })
}


#[derive(uniffi::Record, Debug, Clone)]
pub struct ProfileUpdateRequest {
    pub name: Option<String>,
    pub bio: Option<String>,
    pub phone: Option<String>,
    pub date_of_birth: Option<String>,
    pub gender: Option<String>,
    pub city: Option<String>,
    pub country: Option<String>,
    pub profile_version: Option<i64>,
}

#[uniffi::export]
pub async fn user_update_profile(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
    request: ProfileUpdateRequest,
) -> ProfileResult {
    let handle = get_tokio_runtime().spawn(async move {
        match storage::load_session(&storage_dir, &master_key_hex) {
            Ok(Some(_)) => {}
            Ok(None) => {
                return ProfileResult {
                    success: false,
                    user: None,
                    message: Some("Sesi tidak ditemukan. Silakan masuk kembali.".to_string()),
                };
            }
            Err(error) => {
                return ProfileResult {
                    success: false,
                    user: None,
                    message: Some(format!("Gagal membaca sesi lokal: {error}")),
                };
            }
        }

        let url = format!(
            "{}/api/v1/users/me/profile",
            api_base_url.trim_end_matches('/')
        );

        let body = json!({
            "name": request.name,
            "bio": request.bio,
            "phone": request.phone,
            "date_of_birth": request.date_of_birth,
            "gender": request.gender,
            "city": request.city,
            "country": request.country,
            "profile_version": request.profile_version,
        });

        let client = reqwest::Client::new();

        let response = match send_authenticated_json(
            &client,
            Method::PUT,
            &url,
            Some(body),
            &api_base_url,
            &storage_dir,
            &master_key_hex,
        )
        .await
        {
            Ok(response) => response,
            Err(error) => {
                return ProfileResult {
                    success: false,
                    user: None,
                    message: Some(error),
                };
            }
        };

        let status = response.status();

        if status.as_u16() == 409 {
            return ProfileResult {
                success: false,
                user: None,
                message: Some(
                    "Profil telah berubah. Muat ulang profil sebelum menyimpan kembali."
                        .to_string(),
                ),
            };
        }

        let response_body = response.json::<Value>().await.unwrap_or(Value::Null);

        if !status.is_success() {
            let message = string_field(&response_body, "detail")
                .or_else(|| string_field(&response_body, "message"))
                .or_else(|| string_field(&response_body, "error"))
                .or_else(|| string_field(&response_body, "title"))
                .unwrap_or_else(|| {
                    format!("Gagal memperbarui profil (HTTP {})", status.as_u16())
                });

            return ProfileResult {
                success: false,
                user: None,
                message: Some(message),
            };
        }

        let data = response_body.get("data").unwrap_or(&response_body);
        let user_value = if data.get("id").is_some() {
            data
        } else {
            data.get("user").unwrap_or(data)
        };

        if user_value
            .get("id")
            .and_then(Value::as_str)
            .is_none_or(|id| id.trim().is_empty())
        {
            return ProfileResult {
                success: false,
                user: None,
                message: Some(
                    "Respons pembaruan profil tidak memiliki ID pengguna yang valid."
                        .to_string(),
                ),
            };
        }

        let user = AuthUser {
            id: string_field(user_value, "id").unwrap_or_default(),
            name: string_field(user_value, "name").unwrap_or_default(),
            email: string_field(user_value, "email").unwrap_or_default(),
            role: string_field(user_value, "role").unwrap_or_default(),
            email_verified_at: string_field_alias(
                user_value, "email_verified_at", "emailVerifiedAt"
            ),
            created_at: string_field_alias(
                user_value, "created_at", "createdAt"
            ),
            avatar_url: string_field_alias(
                user_value, "avatar_url", "avatarUrl"
            ),
            bio: string_field(user_value, "bio"),
            phone: string_field(user_value, "phone"),
            date_of_birth: string_field_alias(
                user_value, "date_of_birth", "dateOfBirth"
            ),
            gender: string_field(user_value, "gender"),
            city: string_field(user_value, "city"),
            country: string_field(user_value, "country"),
            profile_version: i64_field_alias(
                user_value, "profile_version", "profileVersion"
            ),
            deleted_at: string_field_alias(
                user_value, "deleted_at", "deletedAt"
            ),
        };

        // Reload the session because the authenticated helper may have
        // rotated and persisted its access/refresh tokens.
        let mut session = match storage::load_session(&storage_dir, &master_key_hex) {
            Ok(Some(session)) => session,
            Ok(None) => {
                return ProfileResult {
                    success: true,
                    user: Some(user),
                    message: Some("Profil berhasil diperbarui, tetapi sesi lokal hilang.".to_string()),
                };
            }
            Err(error) => {
                return ProfileResult {
                    success: true,
                    user: Some(user),
                    message: Some(format!("Profil berhasil diperbarui, tetapi gagal memuat sesi lokal: {error}")),
                };
            }
        };

        session.user = Some(user.clone());

        if let Err(error) =
            storage::save_session(&storage_dir, &master_key_hex, &session)
        {
            return ProfileResult {
                success: true,
                user: Some(user),
                message: Some(format!(
                    "Profil berhasil diperbarui, tetapi session lokal gagal disimpan: {error}"
                )),
            };
        }

        ProfileResult {
            success: true,
            user: Some(user),
            message: None,
        }
    });

    handle.await.unwrap_or_else(|error| ProfileResult {
        success: false,
        user: None,
        message: Some(format!("Task execution error: {error}")),
    })
}
