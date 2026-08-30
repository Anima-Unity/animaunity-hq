ALTER TABLE doctor_profiles
ADD COLUMN IF NOT EXISTS sip_document_url VARCHAR(2048),
ADD COLUMN IF NOT EXISTS rejection_reason TEXT;
