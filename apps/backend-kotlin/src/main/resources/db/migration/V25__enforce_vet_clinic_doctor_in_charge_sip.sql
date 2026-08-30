-- apps/backend-kotlin/src/main/resources/db/migration/V25__enforce_vet_clinic_doctor_in_charge_sip.sql

-- 1. Tambahkan kolom FK ke doctor_profiles dan izin operasional klinik
ALTER TABLE vet_clinics
ADD COLUMN IF NOT EXISTS lead_doctor_id UUID REFERENCES doctor_profiles(id) ON DELETE RESTRICT,
ADD COLUMN IF NOT EXISTS lead_doctor_sip VARCHAR(100),
ADD COLUMN IF NOT EXISTS operational_license_number VARCHAR(100),
ADD COLUMN IF NOT EXISTS permit_document_url VARCHAR(2048);

-- 2. Pastikan index dibuat untuk audit dan lookup cepat
CREATE INDEX IF NOT EXISTS idx_vet_clinics_lead_doctor_id ON vet_clinics(lead_doctor_id);
CREATE INDEX IF NOT EXISTS idx_vet_clinics_is_verified ON vet_clinics(is_verified);
CREATE INDEX IF NOT EXISTS idx_doctor_profiles_license_number ON doctor_profiles(license_number);
