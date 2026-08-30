-- V29__link_medical_records_to_appointments_and_vets.sql
-- Integrasi rekam medis hewan dengan janji temu konsultasi dokter dan fasyankes

ALTER TABLE pet_medical_records
    ADD COLUMN IF NOT EXISTS appointment_id UUID REFERENCES appointments(id) ON DELETE SET NULL,
    ADD COLUMN IF NOT EXISTS doctor_profile_id UUID REFERENCES doctor_profiles(id) ON DELETE SET NULL,
    ADD COLUMN IF NOT EXISTS clinic_id UUID REFERENCES vet_clinics(id) ON DELETE SET NULL,
    ADD COLUMN IF NOT EXISTS diagnosis TEXT,
    ADD COLUMN IF NOT EXISTS prescription TEXT;

CREATE INDEX IF NOT EXISTS idx_medical_records_appointment_id ON pet_medical_records(appointment_id);
CREATE INDEX IF NOT EXISTS idx_medical_records_doctor_id ON pet_medical_records(doctor_profile_id);
CREATE INDEX IF NOT EXISTS idx_medical_records_clinic_id ON pet_medical_records(clinic_id);
