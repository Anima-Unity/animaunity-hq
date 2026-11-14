use crate::auth::{get_tokio_runtime, string_field};
use crate::storage;
use serde_json::{json, Map, Value};

#[derive(uniffi::Record, Debug, Clone)]
pub struct VetClinicItem {
    pub id: String,
    pub name: String,
    pub tagline: Option<String>,
    pub address: String,
    pub city: String,
    pub phone: String,
    pub whatsapp: Option<String>,
    pub doctor_in_charge: String,
    pub doctor_title: String,
    pub lead_doctor_id: Option<String>,
    pub rating: f64,
    pub total_reviews: i32,
    pub is_open: bool,
    pub is_emergency_24h: bool,
    pub is_verified: bool,
    pub facilities: Vec<String>,
    pub image_url: Option<String>,
    pub banner_url: Option<String>,
    pub consultation_fee: Option<String>,
    pub operating_hours: Option<String>,
    pub distance_str: Option<String>,
    pub eta_str: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct VetClinicListResult {
    pub success: bool,
    pub clinics: Vec<VetClinicItem>,
    pub message: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct VetDoctorScheduleItem {
    pub id: Option<String>,
    pub day_of_week: String,
    pub start_time: String,
    pub end_time: String,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct VetDoctorItem {
    pub id: String,
    pub user_id: String,
    pub clinic_id: Option<String>,
    pub clinic_name: Option<String>,
    pub full_name: String,
    pub title: Option<String>,
    pub license_number: String,
    pub specialization: Option<String>,
    pub bio: Option<String>,
    pub photo_url: Option<String>,
    pub consultation_fee: Option<String>,
    pub is_lead_doctor: bool,
    pub status: String,
    pub schedules: Vec<VetDoctorScheduleItem>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct VetDoctorListResult {
    pub success: bool,
    pub doctors: Vec<VetDoctorItem>,
    pub message: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct VetAppointmentItem {
    pub id: String,
    pub doctor_profile_id: String,
    pub doctor_name: String,
    pub clinic_id: Option<String>,
    pub clinic_name: Option<String>,
    pub pet_id: String,
    pub pet_name: String,
    pub appointment_date: String,
    pub start_time: String,
    pub end_time: String,
    pub notes: Option<String>,
    pub status: String,
    pub created_at: String,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct VetAppointmentListResult {
    pub success: bool,
    pub appointments: Vec<VetAppointmentItem>,
    pub message: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct VetAppointmentDetailResult {
    pub success: bool,
    pub appointment: Option<VetAppointmentItem>,
    pub message: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct VetReviewItem {
    pub id: String,
    pub clinic_id: String,
    pub clinic_name: String,
    pub doctor_name: Option<String>,
    pub reviewer_name: String,
    pub rating: i32,
    pub comment: Option<String>,
    pub doctor_reply: Option<String>,
    pub created_at: String,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct VetReviewListResult {
    pub success: bool,
    pub reviews: Vec<VetReviewItem>,
    pub message: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct VetGenericResult {
    pub success: bool,
    pub message: Option<String>,
}

fn extract_vet_error(body: &Value) -> Option<String> {
    let data = body.get("data").unwrap_or(body);
    string_field(body, "detail")
        .or_else(|| string_field(body, "message"))
        .or_else(|| string_field(body, "error"))
        .or_else(|| string_field(data, "message"))
        .or_else(|| string_field(body, "title"))
}

fn load_required_token(storage_dir: &str, master_key_hex: &str) -> Result<String, String> {
    match storage::load_session(storage_dir, master_key_hex) {
        Ok(Some(session)) if !session.access_token.is_empty() => Ok(session.access_token),
        Ok(_) => Err("Sesi tidak ditemukan. Silakan login terlebih dahulu.".to_string()),
        Err(e) => Err(format!("Gagal membaca sesi: {e}")),
    }
}

pub fn parse_vet_clinic(value: &Value) -> Option<VetClinicItem> {
    let bool_field = |camel: &str, snake: &str, default: bool| -> bool {
        value
            .get(camel)
            .or_else(|| value.get(snake))
            .and_then(Value::as_bool)
            .unwrap_or(default)
    };
    let rating = value
        .get("rating")
        .and_then(|v| v.as_f64().or_else(|| v.as_str().and_then(|s| s.parse().ok())))
        .unwrap_or(0.0);
    let total_reviews = value
        .get("totalReviews")
        .or_else(|| value.get("total_reviews"))
        .and_then(Value::as_i64)
        .unwrap_or(0) as i32;
    let facilities = value
        .get("facilities")
        .and_then(Value::as_array)
        .map(|arr| {
            arr.iter()
                .filter_map(Value::as_str)
                .map(str::to_owned)
                .collect::<Vec<_>>()
        })
        .unwrap_or_default();

    Some(VetClinicItem {
        id: string_field(value, "id")?,
        name: string_field(value, "name")?,
        tagline: string_field(value, "tagline"),
        address: string_field(value, "address").unwrap_or_default(),
        city: string_field(value, "city").unwrap_or_default(),
        phone: string_field(value, "phone").unwrap_or_default(),
        whatsapp: string_field(value, "whatsapp"),
        doctor_in_charge: string_field(value, "doctorInCharge")
            .or_else(|| string_field(value, "doctor_in_charge"))
            .unwrap_or_else(|| "Dokter Hewan".to_string()),
        doctor_title: string_field(value, "doctorTitle")
            .or_else(|| string_field(value, "doctor_title"))
            .unwrap_or_default(),
        lead_doctor_id: string_field(value, "leadDoctorId")
            .or_else(|| string_field(value, "lead_doctor_id")),
        rating,
        total_reviews,
        is_open: bool_field("isOpen", "is_open", true),
        is_emergency_24h: bool_field("isEmergency24h", "is_emergency_24h", false),
        is_verified: bool_field("isVerified", "is_verified", true),
        facilities,
        image_url: string_field(value, "imageUrl").or_else(|| string_field(value, "image_url")),
        banner_url: string_field(value, "bannerUrl").or_else(|| string_field(value, "banner_url")),
        consultation_fee: string_field(value, "consultationFee")
            .or_else(|| string_field(value, "consultation_fee")),
        operating_hours: string_field(value, "operatingHours")
            .or_else(|| string_field(value, "operating_hours")),
        distance_str: string_field(value, "distanceStr")
            .or_else(|| string_field(value, "distance_str")),
        eta_str: string_field(value, "etaStr").or_else(|| string_field(value, "eta_str")),
    })
}

fn parse_doctor_schedule(value: &Value) -> Option<VetDoctorScheduleItem> {
    Some(VetDoctorScheduleItem {
        id: string_field(value, "id"),
        day_of_week: string_field(value, "dayOfWeek")
            .or_else(|| string_field(value, "day_of_week"))?,
        start_time: string_field(value, "startTime")
            .or_else(|| string_field(value, "start_time"))
            .unwrap_or_default(),
        end_time: string_field(value, "endTime")
            .or_else(|| string_field(value, "end_time"))
            .unwrap_or_default(),
    })
}

pub fn parse_vet_doctor(value: &Value) -> Option<VetDoctorItem> {
    let schedules = value
        .get("schedules")
        .and_then(Value::as_array)
        .map(|arr| {
            arr.iter()
                .filter_map(parse_doctor_schedule)
                .collect::<Vec<_>>()
        })
        .unwrap_or_default();

    Some(VetDoctorItem {
        id: string_field(value, "id")?,
        user_id: string_field(value, "userId")
            .or_else(|| string_field(value, "user_id"))
            .unwrap_or_default(),
        clinic_id: string_field(value, "clinicId").or_else(|| string_field(value, "clinic_id")),
        clinic_name: string_field(value, "clinicName")
            .or_else(|| string_field(value, "clinic_name")),
        full_name: string_field(value, "fullName")
            .or_else(|| string_field(value, "full_name"))?,
        title: string_field(value, "title"),
        license_number: string_field(value, "licenseNumber")
            .or_else(|| string_field(value, "license_number"))
            .unwrap_or_default(),
        specialization: string_field(value, "specialization"),
        bio: string_field(value, "bio"),
        photo_url: string_field(value, "photoUrl").or_else(|| string_field(value, "photo_url")),
        consultation_fee: string_field(value, "consultationFee")
            .or_else(|| string_field(value, "consultation_fee")),
        is_lead_doctor: value
            .get("isLeadDoctor")
            .or_else(|| value.get("is_lead_doctor"))
            .and_then(Value::as_bool)
            .unwrap_or(false),
        status: string_field(value, "status").unwrap_or_else(|| "APPROVED".to_string()),
        schedules,
    })
}

pub fn parse_vet_appointment(value: &Value) -> Option<VetAppointmentItem> {
    Some(VetAppointmentItem {
        id: string_field(value, "id")?,
        doctor_profile_id: string_field(value, "doctorProfileId")
            .or_else(|| string_field(value, "doctor_profile_id"))
            .unwrap_or_default(),
        doctor_name: string_field(value, "doctorName")
            .or_else(|| string_field(value, "doctor_name"))
            .unwrap_or_else(|| "Dokter Hewan".to_string()),
        clinic_id: string_field(value, "clinicId").or_else(|| string_field(value, "clinic_id")),
        clinic_name: string_field(value, "clinicName")
            .or_else(|| string_field(value, "clinic_name")),
        pet_id: string_field(value, "petId")
            .or_else(|| string_field(value, "pet_id"))
            .unwrap_or_default(),
        pet_name: string_field(value, "petName")
            .or_else(|| string_field(value, "pet_name"))
            .unwrap_or_default(),
        appointment_date: string_field(value, "appointmentDate")
            .or_else(|| string_field(value, "appointment_date"))
            .unwrap_or_default(),
        start_time: string_field(value, "startTime")
            .or_else(|| string_field(value, "start_time"))
            .unwrap_or_default(),
        end_time: string_field(value, "endTime")
            .or_else(|| string_field(value, "end_time"))
            .unwrap_or_default(),
        notes: string_field(value, "notes"),
        status: string_field(value, "status").unwrap_or_else(|| "PENDING".to_string()),
        created_at: string_field(value, "createdAt")
            .or_else(|| string_field(value, "created_at"))
            .unwrap_or_default(),
    })
}

pub fn parse_vet_review(value: &Value) -> Option<VetReviewItem> {
    Some(VetReviewItem {
        id: string_field(value, "id")?,
        clinic_id: string_field(value, "clinicId")
            .or_else(|| string_field(value, "clinic_id"))
            .unwrap_or_default(),
        clinic_name: string_field(value, "clinicName")
            .or_else(|| string_field(value, "clinic_name"))
            .unwrap_or_default(),
        doctor_name: string_field(value, "doctorName")
            .or_else(|| string_field(value, "doctor_name")),
        reviewer_name: string_field(value, "reviewerName")
            .or_else(|| string_field(value, "reviewer_name"))
            .unwrap_or_else(|| "Pemilik Hewan".to_string()),
        rating: value.get("rating").and_then(Value::as_i64).unwrap_or(5) as i32,
        comment: string_field(value, "comment"),
        doctor_reply: string_field(value, "doctorReply")
            .or_else(|| string_field(value, "doctor_reply")),
        created_at: string_field(value, "createdAt")
            .or_else(|| string_field(value, "created_at"))
            .unwrap_or_default(),
    })
}

#[uniffi::export]
pub async fn vet_get_clinics(
    api_base_url: String,
    lat: Option<f64>,
    lon: Option<f64>,
    search: Option<String>,
    city: Option<String>,
) -> VetClinicListResult {
    let handle = get_tokio_runtime().spawn(async move {
        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/vets");
        let mut query: Vec<(String, String)> = Vec::new();
        if let Some(la) = lat {
            query.push(("lat".to_string(), la.to_string()));
        }
        if let Some(lo) = lon {
            query.push(("lon".to_string(), lo.to_string()));
        }
        if let Some(q) = search.filter(|s| !s.trim().is_empty()) {
            query.push(("search".to_string(), q));
        }
        if let Some(c) = city.filter(|s| !s.trim().is_empty()) {
            query.push(("city".to_string(), c));
        }

        let client = reqwest::Client::new();
        let response = match client.get(&url).query(&query).send().await {
            Ok(res) => res,
            Err(err) => {
                return VetClinicListResult {
                    success: false,
                    clinics: Vec::new(),
                    message: Some(format!("Koneksi direktori klinik gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        if status_code.is_success() {
            let clinics = data
                .as_array()
                .map(|arr| arr.iter().filter_map(parse_vet_clinic).collect::<Vec<_>>())
                .unwrap_or_default();
            VetClinicListResult {
                success: true,
                clinics,
                message: None,
            }
        } else {
            VetClinicListResult {
                success: false,
                clinics: Vec::new(),
                message: extract_vet_error(&body)
                    .or_else(|| Some(format!("Gagal memuat daftar klinik (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| VetClinicListResult {
        success: false,
        clinics: Vec::new(),
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
pub async fn vet_get_clinic_doctors(
    api_base_url: String,
    clinic_id: String,
) -> VetDoctorListResult {
    let handle = get_tokio_runtime().spawn(async move {
        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/vets/clinics/{clinic_id}/doctors");
        let client = reqwest::Client::new();
        let response = match client.get(&url).send().await {
            Ok(res) => res,
            Err(err) => {
                return VetDoctorListResult {
                    success: false,
                    doctors: Vec::new(),
                    message: Some(format!("Koneksi daftar dokter gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        if status_code.is_success() {
            let doctors = data
                .as_array()
                .map(|arr| arr.iter().filter_map(parse_vet_doctor).collect::<Vec<_>>())
                .unwrap_or_default();
            VetDoctorListResult {
                success: true,
                doctors,
                message: None,
            }
        } else {
            VetDoctorListResult {
                success: false,
                doctors: Vec::new(),
                message: extract_vet_error(&body)
                    .or_else(|| Some(format!("Gagal memuat dokter klinik (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| VetDoctorListResult {
        success: false,
        doctors: Vec::new(),
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
pub async fn vet_get_my_appointments(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
) -> VetAppointmentListResult {
    let handle = get_tokio_runtime().spawn(async move {
        let token = match load_required_token(&storage_dir, &master_key_hex) {
            Ok(t) => t,
            Err(msg) => {
                return VetAppointmentListResult {
                    success: false,
                    appointments: Vec::new(),
                    message: Some(msg),
                }
            }
        };

        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/vets/appointments/me");
        let client = reqwest::Client::new();
        let response = match client.get(&url).bearer_auth(&token).send().await {
            Ok(res) => res,
            Err(err) => {
                return VetAppointmentListResult {
                    success: false,
                    appointments: Vec::new(),
                    message: Some(format!("Koneksi janji temu gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        if status_code.is_success() {
            let appointments = data
                .as_array()
                .map(|arr| {
                    arr.iter()
                        .filter_map(parse_vet_appointment)
                        .collect::<Vec<_>>()
                })
                .unwrap_or_default();
            VetAppointmentListResult {
                success: true,
                appointments,
                message: None,
            }
        } else {
            VetAppointmentListResult {
                success: false,
                appointments: Vec::new(),
                message: extract_vet_error(&body)
                    .or_else(|| Some(format!("Gagal memuat janji temu (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| VetAppointmentListResult {
        success: false,
        appointments: Vec::new(),
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
#[allow(clippy::too_many_arguments)]
pub async fn vet_create_appointment(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
    doctor_profile_id: String,
    pet_id: String,
    appointment_date: String,
    start_time: String,
    end_time: String,
    notes: Option<String>,
) -> VetAppointmentDetailResult {
    let handle = get_tokio_runtime().spawn(async move {
        let token = match load_required_token(&storage_dir, &master_key_hex) {
            Ok(t) => t,
            Err(msg) => {
                return VetAppointmentDetailResult {
                    success: false,
                    appointment: None,
                    message: Some(msg),
                }
            }
        };

        let mut payload = Map::new();
        payload.insert("doctorProfileId".to_string(), Value::String(doctor_profile_id));
        payload.insert("petId".to_string(), Value::String(pet_id));
        payload.insert("appointmentDate".to_string(), Value::String(appointment_date));
        payload.insert("startTime".to_string(), Value::String(start_time));
        payload.insert("endTime".to_string(), Value::String(end_time));
        if let Some(n) = notes.filter(|s| !s.trim().is_empty()) {
            payload.insert("notes".to_string(), Value::String(n));
        }

        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/vets/appointments");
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
                return VetAppointmentDetailResult {
                    success: false,
                    appointment: None,
                    message: Some(format!("Koneksi reservasi janji temu gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        if status_code.is_success() {
            let appointment = parse_vet_appointment(data);
            VetAppointmentDetailResult {
                success: appointment.is_some(),
                appointment,
                message: None,
            }
        } else {
            VetAppointmentDetailResult {
                success: false,
                appointment: None,
                message: extract_vet_error(&body)
                    .or_else(|| Some(format!("Gagal membuat reservasi (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| VetAppointmentDetailResult {
        success: false,
        appointment: None,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
pub async fn vet_update_appointment_status(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
    appointment_id: String,
    status: String,
) -> VetAppointmentDetailResult {
    let handle = get_tokio_runtime().spawn(async move {
        let token = match load_required_token(&storage_dir, &master_key_hex) {
            Ok(t) => t,
            Err(msg) => {
                return VetAppointmentDetailResult {
                    success: false,
                    appointment: None,
                    message: Some(msg),
                }
            }
        };

        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/vets/appointments/{appointment_id}/status");
        let client = reqwest::Client::new();
        let response = match client
            .patch(&url)
            .bearer_auth(&token)
            .json(&json!({ "status": status }))
            .send()
            .await
        {
            Ok(res) => res,
            Err(err) => {
                return VetAppointmentDetailResult {
                    success: false,
                    appointment: None,
                    message: Some(format!("Koneksi ubah status janji temu gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        if status_code.is_success() {
            let appointment = parse_vet_appointment(data);
            VetAppointmentDetailResult {
                success: appointment.is_some(),
                appointment,
                message: None,
            }
        } else {
            VetAppointmentDetailResult {
                success: false,
                appointment: None,
                message: extract_vet_error(&body)
                    .or_else(|| Some(format!("Gagal memperbarui status janji temu (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| VetAppointmentDetailResult {
        success: false,
        appointment: None,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
pub async fn vet_get_clinic_reviews(
    api_base_url: String,
    clinic_id: String,
) -> VetReviewListResult {
    let handle = get_tokio_runtime().spawn(async move {
        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/vets/clinics/{clinic_id}/reviews");
        let client = reqwest::Client::new();
        let response = match client.get(&url).send().await {
            Ok(res) => res,
            Err(err) => {
                return VetReviewListResult {
                    success: false,
                    reviews: Vec::new(),
                    message: Some(format!("Koneksi ulasan klinik gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);

        if status_code.is_success() {
            let reviews = data
                .as_array()
                .map(|arr| arr.iter().filter_map(parse_vet_review).collect::<Vec<_>>())
                .unwrap_or_default();
            VetReviewListResult {
                success: true,
                reviews,
                message: None,
            }
        } else {
            VetReviewListResult {
                success: false,
                reviews: Vec::new(),
                message: extract_vet_error(&body)
                    .or_else(|| Some(format!("Gagal memuat ulasan klinik (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| VetReviewListResult {
        success: false,
        reviews: Vec::new(),
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
pub async fn vet_create_review(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
    appointment_id: String,
    rating: i32,
    comment: Option<String>,
) -> VetGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let token = match load_required_token(&storage_dir, &master_key_hex) {
            Ok(t) => t,
            Err(msg) => {
                return VetGenericResult {
                    success: false,
                    message: Some(msg),
                }
            }
        };

        let mut payload = Map::new();
        payload.insert("appointmentId".to_string(), Value::String(appointment_id));
        payload.insert("rating".to_string(), json!(rating));
        if let Some(c) = comment.filter(|s| !s.trim().is_empty()) {
            payload.insert("comment".to_string(), Value::String(c));
        }

        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/vets/reviews");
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
                return VetGenericResult {
                    success: false,
                    message: Some(format!("Koneksi kirim ulasan gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        if status_code.is_success() {
            VetGenericResult {
                success: true,
                message: Some("Ulasan berhasil dikirim".to_string()),
            }
        } else {
            VetGenericResult {
                success: false,
                message: extract_vet_error(&body)
                    .or_else(|| Some(format!("Gagal mengirimkan ulasan (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| VetGenericResult {
        success: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_parse_vet_clinic_and_appointment() {
        let clinic_json = json!({
            "id": "550e8400-e29b-41d4-a716-446655440010",
            "name": "Anima Vet Care Bekasi",
            "tagline": "Layanan medis terpadu",
            "address": "Jl. Ahmad Yani No. 12",
            "city": "Bekasi",
            "phone": "021-8899001",
            "whatsapp": "6281234567890",
            "doctorInCharge": "drh. Nadya Kusuma",
            "doctorTitle": "M.Vet",
            "leadDoctorId": "550e8400-e29b-41d4-a716-446655440020",
            "rating": 4.9,
            "totalReviews": 48,
            "isOpen": true,
            "isEmergency24h": false,
            "isVerified": true,
            "facilities": ["UGD", "USG", "Vaksinasi"],
            "consultationFee": "Rp 150.000",
            "operatingHours": "08.00 - 21.00",
            "distanceStr": "2,4 km",
            "etaStr": "7 mnt"
        });

        let clinic = parse_vet_clinic(&clinic_json).unwrap();
        assert_eq!(clinic.name, "Anima Vet Care Bekasi");
        assert_eq!(clinic.lead_doctor_id.as_deref(), Some("550e8400-e29b-41d4-a716-446655440020"));
        assert_eq!(clinic.total_reviews, 48);
        assert!(clinic.is_open);

        let appt_json = json!({
            "id": "550e8400-e29b-41d4-a716-446655440030",
            "doctorProfileId": "550e8400-e29b-41d4-a716-446655440020",
            "doctorName": "drh. Nadya Kusuma",
            "clinicId": "550e8400-e29b-41d4-a716-446655440010",
            "clinicName": "Anima Vet Care Bekasi",
            "petId": "550e8400-e29b-41d4-a716-446655440040",
            "petName": "Mochi",
            "appointmentDate": "2026-11-16",
            "startTime": "10:00",
            "endTime": "10:30",
            "notes": "Vaksinasi tahunan",
            "status": "CONFIRMED",
            "createdAt": "2026-11-14T14:00:00Z"
        });

        let appt = parse_vet_appointment(&appt_json).unwrap();
        assert_eq!(appt.pet_name, "Mochi");
        assert_eq!(appt.status, "CONFIRMED");
    }
}
