-- apps/backend-kotlin/src/main/resources/db/migration/V23__create_vet_clinics_table.sql
CREATE TABLE IF NOT EXISTS vet_clinics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    name VARCHAR(255) NOT NULL,
    tagline VARCHAR(255),
    address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    whatsapp VARCHAR(50),
    doctor_in_charge VARCHAR(255) NOT NULL,
    doctor_title VARCHAR(255) NOT NULL,
    rating NUMERIC(3, 2) NOT NULL DEFAULT 5.00,
    total_reviews INT NOT NULL DEFAULT 0,
    is_open BOOLEAN NOT NULL DEFAULT TRUE,
    is_emergency_24h BOOLEAN NOT NULL DEFAULT FALSE,
    facilities TEXT,
    image_url VARCHAR(2048),
    latitude NUMERIC(10, 7) NOT NULL,
    longitude NUMERIC(10, 7) NOT NULL,
    color VARCHAR(20) DEFAULT '#059669',
    consultation_fee VARCHAR(100),
    operating_hours VARCHAR(255),
    is_verified BOOLEAN NOT NULL DEFAULT TRUE,
    version BIGINT NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    deleted_at TIMESTAMP WITH TIME ZONE,
    created_by VARCHAR(255),
    updated_by VARCHAR(255)
);

CREATE INDEX IF NOT EXISTS idx_vet_clinics_city ON vet_clinics(city);
CREATE INDEX IF NOT EXISTS idx_vet_clinics_coords ON vet_clinics(latitude, longitude);
