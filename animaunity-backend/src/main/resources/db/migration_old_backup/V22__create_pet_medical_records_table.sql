-- Migration: V22__create_pet_medical_records_table.sql
CREATE TABLE IF NOT EXISTS pet_medical_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pet_id UUID NOT NULL,
    user_id UUID NOT NULL,
    type VARCHAR(32) NOT NULL,
    title VARCHAR(255) NOT NULL,
    clinic_name VARCHAR(255),
    vet_name VARCHAR(255),
    record_date DATE NOT NULL,
    next_due_date DATE,
    weight_kg DECIMAL(5, 2),
    notes TEXT,
    attachment_path VARCHAR(2048),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (NOW() AT TIME ZONE 'UTC'),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (NOW() AT TIME ZONE 'UTC'),
    deleted_at TIMESTAMP WITH TIME ZONE,
    
    CONSTRAINT fk_medical_records_pet FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE,
    CONSTRAINT fk_medical_records_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_medical_records_pet_id ON pet_medical_records(pet_id);
CREATE INDEX IF NOT EXISTS idx_medical_records_user_id ON pet_medical_records(user_id);
CREATE INDEX IF NOT EXISTS idx_medical_records_type ON pet_medical_records(type);
