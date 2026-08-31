-- apps/backend-kotlin/src/main/resources/db/migration/V24__link_doctors_to_clinics_and_extend_profile.sql

-- 1. Tambahkan relasi clinic_id dan metadata gelar/foto ke doctor_profiles (V15)
ALTER TABLE doctor_profiles
ADD COLUMN IF NOT EXISTS clinic_id UUID REFERENCES vet_clinics(id) ON DELETE SET NULL,
ADD COLUMN IF NOT EXISTS full_name VARCHAR(255),
ADD COLUMN IF NOT EXISTS title VARCHAR(100),               -- e.g. "Spesialis Bedah & Satwa Kecil"
ADD COLUMN IF NOT EXISTS photo_url VARCHAR(2048),
ADD COLUMN IF NOT EXISTS consultation_fee VARCHAR(100),
ADD COLUMN IF NOT EXISTS is_lead_doctor BOOLEAN NOT NULL DEFAULT FALSE;

CREATE INDEX IF NOT EXISTS idx_doctor_profiles_clinic_id ON doctor_profiles(clinic_id);

-- 2. Pastikan relasi schedule terindeks dengan baik
CREATE INDEX IF NOT EXISTS idx_doctor_schedules_day ON doctor_schedules(day_of_week);
