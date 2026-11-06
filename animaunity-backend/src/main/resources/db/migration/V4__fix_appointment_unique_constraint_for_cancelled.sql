
-- Hapus unique constraint kaku lama
ALTER TABLE appointments DROP CONSTRAINT IF EXISTS uq_appointments_doctor_slot;

-- Buat Partial Unique Index yang mengabaikan CANCELLED dan REJECTED
CREATE UNIQUE INDEX IF NOT EXISTS uq_appointments_doctor_slot_active
ON appointments (doctor_profile_id, appointment_date, start_time)
WHERE status NOT IN ('CANCELLED', 'REJECTED');
