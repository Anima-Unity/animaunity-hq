-- V30__make_notifications_generic_and_support_vet_events.sql
-- Relaksasi post_id agar notifikasi dapat digunakan lintas modul (Community, Vet, Medical Record)

ALTER TABLE notifications ALTER COLUMN post_id DROP NOT NULL;

ALTER TABLE notifications
    ADD COLUMN IF NOT EXISTS appointment_id UUID REFERENCES appointments(id) ON DELETE CASCADE,
    ADD COLUMN IF NOT EXISTS clinic_id UUID REFERENCES vet_clinics(id) ON DELETE CASCADE,
    ADD COLUMN IF NOT EXISTS medical_record_id UUID REFERENCES pet_medical_records(id) ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS idx_notifications_appointment_id ON notifications(appointment_id);
CREATE INDEX IF NOT EXISTS idx_notifications_clinic_id ON notifications(clinic_id);
CREATE INDEX IF NOT EXISTS idx_notifications_medical_record_id ON notifications(medical_record_id);
