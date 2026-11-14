use crate::auth::{get_tokio_runtime, string_field};
use crate::storage;
use reqwest::multipart::{Form, Part};
use serde_json::{json, Map, Value};
use std::path::Path;

#[derive(uniffi::Record, Debug, Clone)]
pub struct PetPhotoItem {
    pub id: String,
    pub photo_url: String,
    pub is_primary: bool,
    pub sort_order: i32,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct PetItem {
    pub id: String,
    pub shelter_id: Option<String>,
    pub shelter_name: String,
    pub user_id: Option<String>,
    pub name: String,
    pub species: Option<String>,
    pub breed: Option<String>,
    pub color: Option<String>,
    pub date_of_birth: Option<String>,
    pub age_months: Option<i32>,
    pub gender: Option<String>,
    pub size: Option<String>,
    pub distinctive_features: Option<String>,
    pub microchip_id: Option<String>,
    pub photo_path: Option<String>,
    pub photo_urls: Vec<String>,
    pub photos: Vec<PetPhotoItem>,
    pub description: Option<String>,
    pub status: String,
    pub created_at: String,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct PetListResult {
    pub success: bool,
    pub pets: Vec<PetItem>,
    pub total_elements: u64,
    pub total_pages: u32,
    pub message: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct PetDetailResult {
    pub success: bool,
    pub pet: Option<PetItem>,
    pub message: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct PetMedicalRecordItem {
    pub id: String,
    pub pet_id: String,
    pub record_type: String,
    pub title: String,
    pub diagnosis: Option<String>,
    pub prescription: Option<String>,
    pub clinic_name: Option<String>,
    pub vet_name: Option<String>,
    pub record_date: String,
    pub next_due_date: Option<String>,
    pub weight_kg: Option<f64>,
    pub notes: Option<String>,
    pub created_at: String,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct PetMedicalListResult {
    pub success: bool,
    pub records: Vec<PetMedicalRecordItem>,
    pub message: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct PetGenericResult {
    pub success: bool,
    pub message: Option<String>,
}

fn extract_pet_error(body: &Value) -> Option<String> {
    let data = body.get("data").unwrap_or(body);
    string_field(body, "detail")
        .or_else(|| string_field(body, "message"))
        .or_else(|| string_field(body, "error"))
        .or_else(|| string_field(data, "message"))
        .or_else(|| string_field(body, "title"))
}

fn parse_pet_photo(value: &Value) -> Option<PetPhotoItem> {
    Some(PetPhotoItem {
        id: string_field(value, "id")?,
        photo_url: string_field(value, "photoUrl")
            .or_else(|| string_field(value, "photo_url"))?,
        is_primary: value
            .get("isPrimary")
            .or_else(|| value.get("is_primary"))
            .and_then(Value::as_bool)
            .unwrap_or(false),
        sort_order: value
            .get("sortOrder")
            .or_else(|| value.get("sort_order"))
            .and_then(Value::as_i64)
            .unwrap_or(0) as i32,
    })
}

pub fn parse_pet_item(value: &Value) -> Option<PetItem> {
    let photo_urls = value
        .get("photoUrls")
        .or_else(|| value.get("photo_urls"))
        .and_then(Value::as_array)
        .map(|arr| {
            arr.iter()
                .filter_map(Value::as_str)
                .map(str::to_owned)
                .collect::<Vec<_>>()
        })
        .unwrap_or_default();

    let photos = value
        .get("photos")
        .and_then(Value::as_array)
        .map(|arr| arr.iter().filter_map(parse_pet_photo).collect::<Vec<_>>())
        .unwrap_or_default();

    let age_months = value
        .get("ageMonths")
        .or_else(|| value.get("age_months"))
        .and_then(Value::as_i64)
        .map(|v| v as i32);

    Some(PetItem {
        id: string_field(value, "id")?,
        shelter_id: string_field(value, "shelterId")
            .or_else(|| string_field(value, "shelter_id")),
        shelter_name: string_field(value, "shelterName")
            .or_else(|| string_field(value, "shelter_name"))
            .unwrap_or_else(|| "Mandiri".to_string()),
        user_id: string_field(value, "userId").or_else(|| string_field(value, "user_id")),
        name: string_field(value, "name")?,
        species: string_field(value, "species"),
        breed: string_field(value, "breed"),
        color: string_field(value, "color"),
        date_of_birth: string_field(value, "dateOfBirth")
            .or_else(|| string_field(value, "date_of_birth")),
        age_months,
        gender: string_field(value, "gender"),
        size: string_field(value, "size"),
        distinctive_features: string_field(value, "distinctiveFeatures")
            .or_else(|| string_field(value, "distinctive_features")),
        microchip_id: string_field(value, "microchipId")
            .or_else(|| string_field(value, "microchip_id")),
        photo_path: string_field(value, "photoPath")
            .or_else(|| string_field(value, "photo_path")),
        photo_urls,
        photos,
        description: string_field(value, "description"),
        status: string_field(value, "status").unwrap_or_else(|| "AVAILABLE".to_string()),
        created_at: string_field(value, "createdAt")
            .or_else(|| string_field(value, "created_at"))
            .unwrap_or_default(),
    })
}

pub fn parse_pet_list_payload(body: &Value) -> (Vec<PetItem>, u64, u32) {
    let data = body.get("data").unwrap_or(body);
    let items_val = if data.is_array() {
        data.as_array()
    } else {
        data.get("content")
            .and_then(Value::as_array)
            .or_else(|| data.get("items").and_then(Value::as_array))
    };

    let pets = items_val
        .map(|arr| arr.iter().filter_map(parse_pet_item).collect::<Vec<_>>())
        .unwrap_or_default();

    let total_elements = data
        .get("totalElements")
        .or_else(|| data.get("total_elements"))
        .and_then(Value::as_u64)
        .unwrap_or(pets.len() as u64);

    let total_pages = data
        .get("totalPages")
        .or_else(|| data.get("total_pages"))
        .and_then(Value::as_u64)
        .unwrap_or(1) as u32;

    (pets, total_elements, total_pages)
}

pub fn parse_medical_record(value: &Value) -> Option<PetMedicalRecordItem> {
    let weight_kg = value
        .get("weightKg")
        .or_else(|| value.get("weight_kg"))
        .and_then(|v| v.as_f64().or_else(|| v.as_str().and_then(|s| s.parse().ok())));

    Some(PetMedicalRecordItem {
        id: string_field(value, "id")?,
        pet_id: string_field(value, "petId")
            .or_else(|| string_field(value, "pet_id"))
            .unwrap_or_default(),
        record_type: string_field(value, "type").unwrap_or_else(|| "CHECKUP".to_string()),
        title: string_field(value, "title").unwrap_or_default(),
        diagnosis: string_field(value, "diagnosis"),
        prescription: string_field(value, "prescription"),
        clinic_name: string_field(value, "clinicName")
            .or_else(|| string_field(value, "clinic_name")),
        vet_name: string_field(value, "vetName").or_else(|| string_field(value, "vet_name")),
        record_date: string_field(value, "recordDate")
            .or_else(|| string_field(value, "record_date"))
            .unwrap_or_default(),
        next_due_date: string_field(value, "nextDueDate")
            .or_else(|| string_field(value, "next_due_date")),
        weight_kg,
        notes: string_field(value, "notes"),
        created_at: string_field(value, "createdAt")
            .or_else(|| string_field(value, "created_at"))
            .unwrap_or_default(),
    })
}

fn load_bearer_token(storage_dir: &str, master_key_hex: &str) -> Result<String, String> {
    match storage::load_session(storage_dir, master_key_hex) {
        Ok(Some(session)) if !session.access_token.is_empty() => Ok(session.access_token),
        Ok(_) => Err("Sesi tidak ditemukan. Silakan login terlebih dahulu.".to_string()),
        Err(e) => Err(format!("Gagal membaca sesi: {e}")),
    }
}

#[uniffi::export]
pub async fn pets_get_catalog(
    api_base_url: String,
    status: Option<String>,
    species: Option<String>,
    search: Option<String>,
    page: u32,
    size: u32,
) -> PetListResult {
    let handle = get_tokio_runtime().spawn(async move {
        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/pets");
        let mut query: Vec<(String, String)> = vec![
            ("page".to_string(), page.to_string()),
            ("size".to_string(), size.to_string()),
        ];
        if let Some(st) = status.filter(|s| !s.trim().is_empty()) {
            query.push(("status".to_string(), st));
        }
        if let Some(sp) = species.filter(|s| !s.trim().is_empty()) {
            query.push(("species".to_string(), sp));
        }
        if let Some(q) = search.filter(|s| !s.trim().is_empty()) {
            query.push(("search".to_string(), q));
        }

        let client = reqwest::Client::new();
        let response = match client.get(&url).query(&query).send().await {
            Ok(res) => res,
            Err(err) => {
                return PetListResult {
                    success: false,
                    pets: Vec::new(),
                    total_elements: 0,
                    total_pages: 0,
                    message: Some(format!("Koneksi katalog hewan gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        if status_code.is_success() {
            let (pets, total_elements, total_pages) = parse_pet_list_payload(&body);
            PetListResult {
                success: true,
                pets,
                total_elements,
                total_pages,
                message: None,
            }
        } else {
            PetListResult {
                success: false,
                pets: Vec::new(),
                total_elements: 0,
                total_pages: 0,
                message: extract_pet_error(&body)
                    .or_else(|| Some(format!("Gagal memuat katalog hewan (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| PetListResult {
        success: false,
        pets: Vec::new(),
        total_elements: 0,
        total_pages: 0,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
pub async fn pets_get_my_pets(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
    status: Option<String>,
    search: Option<String>,
    page: u32,
    size: u32,
) -> PetListResult {
    let handle = get_tokio_runtime().spawn(async move {
        let token = match load_bearer_token(&storage_dir, &master_key_hex) {
            Ok(t) => t,
            Err(msg) => {
                return PetListResult {
                    success: false,
                    pets: Vec::new(),
                    total_elements: 0,
                    total_pages: 0,
                    message: Some(msg),
                }
            }
        };

        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/pets/my-pets");
        let mut query: Vec<(String, String)> = vec![
            ("page".to_string(), page.to_string()),
            ("size".to_string(), size.to_string()),
        ];
        if let Some(st) = status.filter(|s| !s.trim().is_empty()) {
            query.push(("status".to_string(), st));
        }
        if let Some(q) = search.filter(|s| !s.trim().is_empty()) {
            query.push(("search".to_string(), q));
        }

        let client = reqwest::Client::new();
        let response = match client
            .get(&url)
            .bearer_auth(&token)
            .query(&query)
            .send()
            .await
        {
            Ok(res) => res,
            Err(err) => {
                return PetListResult {
                    success: false,
                    pets: Vec::new(),
                    total_elements: 0,
                    total_pages: 0,
                    message: Some(format!("Koneksi daftar hewan gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        if status_code.is_success() {
            let (pets, total_elements, total_pages) = parse_pet_list_payload(&body);
            PetListResult {
                success: true,
                pets,
                total_elements,
                total_pages,
                message: None,
            }
        } else {
            PetListResult {
                success: false,
                pets: Vec::new(),
                total_elements: 0,
                total_pages: 0,
                message: extract_pet_error(&body)
                    .or_else(|| Some(format!("Gagal memuat hewan saya (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| PetListResult {
        success: false,
        pets: Vec::new(),
        total_elements: 0,
        total_pages: 0,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
pub async fn pets_get_by_id(api_base_url: String, pet_id: String) -> PetDetailResult {
    let handle = get_tokio_runtime().spawn(async move {
        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/pets/{pet_id}");
        let client = reqwest::Client::new();
        let response = match client.get(&url).send().await {
            Ok(res) => res,
            Err(err) => {
                return PetDetailResult {
                    success: false,
                    pet: None,
                    message: Some(format!("Koneksi detail hewan gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        if status_code.is_success() {
            let pet = parse_pet_item(data);
            PetDetailResult {
                success: pet.is_some(),
                pet,
                message: None,
            }
        } else {
            PetDetailResult {
                success: false,
                pet: None,
                message: extract_pet_error(&body)
                    .or_else(|| Some(format!("Detail hewan tidak ditemukan (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| PetDetailResult {
        success: false,
        pet: None,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
#[allow(clippy::too_many_arguments)]
pub async fn pets_create(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
    name: String,
    species: Option<String>,
    breed: Option<String>,
    color: Option<String>,
    date_of_birth: Option<String>,
    age_months: Option<i32>,
    gender: Option<String>,
    size: Option<String>,
    distinctive_features: Option<String>,
    microchip_id: Option<String>,
    description: Option<String>,
) -> PetDetailResult {
    let handle = get_tokio_runtime().spawn(async move {
        let token = match load_bearer_token(&storage_dir, &master_key_hex) {
            Ok(t) => t,
            Err(msg) => {
                return PetDetailResult {
                    success: false,
                    pet: None,
                    message: Some(msg),
                }
            }
        };

        let mut payload = Map::new();
        payload.insert("name".to_string(), Value::String(name));
        if let Some(v) = species.filter(|s| !s.trim().is_empty()) {
            payload.insert("species".to_string(), Value::String(v));
        }
        if let Some(v) = breed.filter(|s| !s.trim().is_empty()) {
            payload.insert("breed".to_string(), Value::String(v));
        }
        if let Some(v) = color.filter(|s| !s.trim().is_empty()) {
            payload.insert("color".to_string(), Value::String(v));
        }
        if let Some(v) = date_of_birth.filter(|s| !s.trim().is_empty()) {
            payload.insert("dateOfBirth".to_string(), Value::String(v));
        }
        if let Some(v) = age_months {
            payload.insert("ageMonths".to_string(), json!(v));
        }
        if let Some(v) = gender.filter(|s| !s.trim().is_empty()) {
            payload.insert("gender".to_string(), Value::String(v));
        }
        if let Some(v) = size.filter(|s| !s.trim().is_empty()) {
            payload.insert("size".to_string(), Value::String(v));
        }
        if let Some(v) = distinctive_features.filter(|s| !s.trim().is_empty()) {
            payload.insert("distinctiveFeatures".to_string(), Value::String(v));
        }
        if let Some(v) = microchip_id.filter(|s| !s.trim().is_empty()) {
            payload.insert("microchipId".to_string(), Value::String(v));
        }
        if let Some(v) = description.filter(|s| !s.trim().is_empty()) {
            payload.insert("description".to_string(), Value::String(v));
        }

        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/pets");
        let client = reqwest::Client::new();
        let response = match client
            .post(&url)
            .bearer_auth(&token)
            .json(&Value::Object(payload))
            .send()
            .await
        {
            Ok(res) => res,
            Err(err) => {
                return PetDetailResult {
                    success: false,
                    pet: None,
                    message: Some(format!("Koneksi simpan hewan gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        if status_code.is_success() {
            let pet = parse_pet_item(data);
            PetDetailResult {
                success: pet.is_some(),
                pet,
                message: None,
            }
        } else {
            PetDetailResult {
                success: false,
                pet: None,
                message: extract_pet_error(&body)
                    .or_else(|| Some(format!("Gagal menambahkan hewan (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| PetDetailResult {
        success: false,
        pet: None,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
#[allow(clippy::too_many_arguments)]
pub async fn pets_update(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
    pet_id: String,
    name: Option<String>,
    species: Option<String>,
    breed: Option<String>,
    color: Option<String>,
    date_of_birth: Option<String>,
    age_months: Option<i32>,
    gender: Option<String>,
    size: Option<String>,
    distinctive_features: Option<String>,
    status: Option<String>,
    description: Option<String>,
) -> PetDetailResult {
    let handle = get_tokio_runtime().spawn(async move {
        let token = match load_bearer_token(&storage_dir, &master_key_hex) {
            Ok(t) => t,
            Err(msg) => {
                return PetDetailResult {
                    success: false,
                    pet: None,
                    message: Some(msg),
                }
            }
        };

        let mut payload = Map::new();
        if let Some(v) = name.filter(|s| !s.trim().is_empty()) {
            payload.insert("name".to_string(), Value::String(v));
        }
        if let Some(v) = species.filter(|s| !s.trim().is_empty()) {
            payload.insert("species".to_string(), Value::String(v));
        }
        if let Some(v) = breed.filter(|s| !s.trim().is_empty()) {
            payload.insert("breed".to_string(), Value::String(v));
        }
        if let Some(v) = color.filter(|s| !s.trim().is_empty()) {
            payload.insert("color".to_string(), Value::String(v));
        }
        if let Some(v) = date_of_birth.filter(|s| !s.trim().is_empty()) {
            payload.insert("dateOfBirth".to_string(), Value::String(v));
        }
        if let Some(v) = age_months {
            payload.insert("ageMonths".to_string(), json!(v));
        }
        if let Some(v) = gender.filter(|s| !s.trim().is_empty()) {
            payload.insert("gender".to_string(), Value::String(v));
        }
        if let Some(v) = size.filter(|s| !s.trim().is_empty()) {
            payload.insert("size".to_string(), Value::String(v));
        }
        if let Some(v) = distinctive_features.filter(|s| !s.trim().is_empty()) {
            payload.insert("distinctiveFeatures".to_string(), Value::String(v));
        }
        if let Some(v) = status.filter(|s| !s.trim().is_empty()) {
            payload.insert("status".to_string(), Value::String(v));
        }
        if let Some(v) = description.filter(|s| !s.trim().is_empty()) {
            payload.insert("description".to_string(), Value::String(v));
        }

        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/pets/{pet_id}");
        let client = reqwest::Client::new();
        let response = match client
            .put(&url)
            .bearer_auth(&token)
            .json(&Value::Object(payload))
            .send()
            .await
        {
            Ok(res) => res,
            Err(err) => {
                return PetDetailResult {
                    success: false,
                    pet: None,
                    message: Some(format!("Koneksi pembaruan hewan gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        if status_code.is_success() {
            let pet = parse_pet_item(data);
            PetDetailResult {
                success: pet.is_some(),
                pet,
                message: None,
            }
        } else {
            PetDetailResult {
                success: false,
                pet: None,
                message: extract_pet_error(&body)
                    .or_else(|| Some(format!("Gagal memperbarui profil hewan (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| PetDetailResult {
        success: false,
        pet: None,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
pub async fn pets_delete(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
    pet_id: String,
) -> PetGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let token = match load_bearer_token(&storage_dir, &master_key_hex) {
            Ok(t) => t,
            Err(msg) => {
                return PetGenericResult {
                    success: false,
                    message: Some(msg),
                }
            }
        };

        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/pets/{pet_id}");
        let client = reqwest::Client::new();
        let response = match client.delete(&url).bearer_auth(&token).send().await {
            Ok(res) => res,
            Err(err) => {
                return PetGenericResult {
                    success: false,
                    message: Some(format!("Koneksi hapus hewan gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        if status_code.is_success() {
            PetGenericResult {
                success: true,
                message: string_field(&body, "message")
                    .or_else(|| Some("Profil hewan berhasil dihapus".to_string())),
            }
        } else {
            PetGenericResult {
                success: false,
                message: extract_pet_error(&body)
                    .or_else(|| Some(format!("Gagal menghapus hewan (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| PetGenericResult {
        success: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
pub async fn pets_upload_photo(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
    pet_id: String,
    file_path: String,
) -> PetDetailResult {
    let handle = get_tokio_runtime().spawn(async move {
        let token = match load_bearer_token(&storage_dir, &master_key_hex) {
            Ok(t) => t,
            Err(msg) => {
                return PetDetailResult {
                    success: false,
                    pet: None,
                    message: Some(msg),
                }
            }
        };

        let path = Path::new(&file_path);
        let bytes = match std::fs::read(path) {
            Ok(b) => b,
            Err(err) => {
                return PetDetailResult {
                    success: false,
                    pet: None,
                    message: Some(format!("Gagal membaca file foto: {err}")),
                }
            }
        };

        let file_name = path
            .file_name()
            .and_then(|n| n.to_str())
            .unwrap_or("pet_photo.jpg")
            .to_string();

        let mime = if file_name.to_lowercase().ends_with(".png") {
            "image/png"
        } else if file_name.to_lowercase().ends_with(".webp") {
            "image/webp"
        } else {
            "image/jpeg"
        };

        let part = match Part::bytes(bytes).file_name(file_name).mime_str(mime) {
            Ok(p) => p,
            Err(err) => {
                return PetDetailResult {
                    success: false,
                    pet: None,
                    message: Some(format!("Format file foto tidak valid: {err}")),
                }
            }
        };

        let form = Form::new().part("file", part);
        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/pets/{pet_id}/photos");
        let client = reqwest::Client::new();
        let response = match client
            .post(&url)
            .bearer_auth(&token)
            .multipart(form)
            .send()
            .await
        {
            Ok(res) => res,
            Err(err) => {
                return PetDetailResult {
                    success: false,
                    pet: None,
                    message: Some(format!("Upload foto hewan gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        if status_code.is_success() {
            let pet = parse_pet_item(data);
            PetDetailResult {
                success: pet.is_some(),
                pet,
                message: None,
            }
        } else {
            PetDetailResult {
                success: false,
                pet: None,
                message: extract_pet_error(&body)
                    .or_else(|| Some(format!("Gagal mengunggah foto (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| PetDetailResult {
        success: false,
        pet: None,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
pub async fn pets_delete_photo(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
    pet_id: String,
    photo_id: String,
) -> PetDetailResult {
    let handle = get_tokio_runtime().spawn(async move {
        let token = match load_bearer_token(&storage_dir, &master_key_hex) {
            Ok(t) => t,
            Err(msg) => {
                return PetDetailResult {
                    success: false,
                    pet: None,
                    message: Some(msg),
                }
            }
        };

        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/pets/{pet_id}/photos/{photo_id}");
        let client = reqwest::Client::new();
        let response = match client.delete(&url).bearer_auth(&token).send().await {
            Ok(res) => res,
            Err(err) => {
                return PetDetailResult {
                    success: false,
                    pet: None,
                    message: Some(format!("Hapus foto hewan gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        if status_code.is_success() {
            let pet = parse_pet_item(data);
            PetDetailResult {
                success: pet.is_some(),
                pet,
                message: None,
            }
        } else {
            PetDetailResult {
                success: false,
                pet: None,
                message: extract_pet_error(&body)
                    .or_else(|| Some(format!("Gagal menghapus foto (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| PetDetailResult {
        success: false,
        pet: None,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
pub async fn pets_get_medical_records(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
    pet_id: String,
) -> PetMedicalListResult {
    let handle = get_tokio_runtime().spawn(async move {
        let token = match load_bearer_token(&storage_dir, &master_key_hex) {
            Ok(t) => t,
            Err(msg) => {
                return PetMedicalListResult {
                    success: false,
                    records: Vec::new(),
                    message: Some(msg),
                }
            }
        };

        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/pets/{pet_id}/medical-records");
        let client = reqwest::Client::new();
        let response = match client.get(&url).bearer_auth(&token).send().await {
            Ok(res) => res,
            Err(err) => {
                return PetMedicalListResult {
                    success: false,
                    records: Vec::new(),
                    message: Some(format!("Koneksi rekam medis gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        if status_code.is_success() {
            let records = data
                .as_array()
                .map(|arr| arr.iter().filter_map(parse_medical_record).collect::<Vec<_>>())
                .unwrap_or_default();
            PetMedicalListResult {
                success: true,
                records,
                message: None,
            }
        } else {
            PetMedicalListResult {
                success: false,
                records: Vec::new(),
                message: extract_pet_error(&body)
                    .or_else(|| Some(format!("Gagal memuat rekam medis (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| PetMedicalListResult {
        success: false,
        records: Vec::new(),
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
#[allow(clippy::too_many_arguments)]
pub async fn pets_create_medical_record(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
    pet_id: String,
    record_type: String,
    title: String,
    record_date: String,
    diagnosis: Option<String>,
    prescription: Option<String>,
    clinic_name: Option<String>,
    vet_name: Option<String>,
    notes: Option<String>,
    weight_kg: Option<f64>,
    next_due_date: Option<String>,
) -> PetGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let token = match load_bearer_token(&storage_dir, &master_key_hex) {
            Ok(t) => t,
            Err(msg) => {
                return PetGenericResult {
                    success: false,
                    message: Some(msg),
                }
            }
        };

        let mut payload = Map::new();
        payload.insert("type".to_string(), Value::String(record_type));
        payload.insert("title".to_string(), Value::String(title));
        payload.insert("recordDate".to_string(), Value::String(record_date));
        if let Some(v) = diagnosis.filter(|s| !s.trim().is_empty()) {
            payload.insert("diagnosis".to_string(), Value::String(v));
        }
        if let Some(v) = prescription.filter(|s| !s.trim().is_empty()) {
            payload.insert("prescription".to_string(), Value::String(v));
        }
        if let Some(v) = clinic_name.filter(|s| !s.trim().is_empty()) {
            payload.insert("clinicName".to_string(), Value::String(v));
        }
        if let Some(v) = vet_name.filter(|s| !s.trim().is_empty()) {
            payload.insert("vetName".to_string(), Value::String(v));
        }
        if let Some(v) = notes.filter(|s| !s.trim().is_empty()) {
            payload.insert("notes".to_string(), Value::String(v));
        }
        if let Some(v) = weight_kg {
            payload.insert("weightKg".to_string(), json!(v));
        }
        if let Some(v) = next_due_date.filter(|s| !s.trim().is_empty()) {
            payload.insert("nextDueDate".to_string(), Value::String(v));
        }

        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/pets/{pet_id}/medical-records");
        let client = reqwest::Client::new();
        let response = match client
            .post(&url)
            .bearer_auth(&token)
            .json(&Value::Object(payload))
            .send()
            .await
        {
            Ok(res) => res,
            Err(err) => {
                return PetGenericResult {
                    success: false,
                    message: Some(format!("Simpan rekam medis gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        if status_code.is_success() {
            PetGenericResult {
                success: true,
                message: None,
            }
        } else {
            PetGenericResult {
                success: false,
                message: extract_pet_error(&body)
                    .or_else(|| Some(format!("Gagal mencatat rekam medis (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| PetGenericResult {
        success: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_parse_paged_pet_list_and_medical_record() {
        let paged = json!({
            "content": [
                {
                    "id": "c7890123-4183-42e1-950c-d49d97274092",
                    "shelterId": null,
                    "shelterName": "Mandiri",
                    "userId": "u-123",
                    "name": "Bruno",
                    "species": "Dog",
                    "breed": "Golden Retriever",
                    "color": "Golden",
                    "dateOfBirth": "2024-01-15",
                    "ageMonths": 14,
                    "gender": "MALE",
                    "size": "LARGE",
                    "microchipId": "ID-985141002341234",
                    "photoPath": "https://cdn.example.com/bruno.jpg",
                    "photoUrls": ["https://cdn.example.com/bruno.jpg"],
                    "photos": [
                        {
                            "id": "p-1",
                            "photoUrl": "https://cdn.example.com/bruno.jpg",
                            "isPrimary": true,
                            "sortOrder": 0
                        }
                    ],
                    "description": "Sangat ramah.",
                    "status": "AVAILABLE",
                    "createdAt": "2026-11-14T12:00:00Z"
                }
            ],
            "totalElements": 1,
            "totalPages": 1
        });

        let (pets, total, pages) = parse_pet_list_payload(&paged);
        assert_eq!(total, 1);
        assert_eq!(pages, 1);
        assert_eq!(pets.len(), 1);
        assert_eq!(pets[0].name, "Bruno");
        assert_eq!(pets[0].age_months, Some(14));
        assert_eq!(pets[0].photos.len(), 1);

        let med = json!({
            "id": "m-1",
            "petId": "c7890123-4183-42e1-950c-d49d97274092",
            "type": "VACCINE",
            "title": "Rabies Booster",
            "clinicName": "Klinik Satwa Sejahtera",
            "vetName": "drh. Sarah Amelia",
            "recordDate": "2026-08-29",
            "nextDueDate": "2027-08-29",
            "weightKg": 12.4,
            "notes": "Sehat",
            "createdAt": "2026-08-29T09:00:00Z"
        });
        let rec = parse_medical_record(&med).unwrap();
        assert_eq!(rec.record_type, "VACCINE");
        assert_eq!(rec.weight_kg, Some(12.4));
    }
}
