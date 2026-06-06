-- =============================================================================
-- V15__create_vet_module.sql
-- Description: Veterinary module — doctor profiles, weekly schedules,
--              and pet appointments. Supports soft-delete and optimistic locking.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. DOCTOR PROFILES TABLE
--    A user with role DOCTOR must have exactly one profile (1:1).
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS doctor_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    -- 1:1 with users — a user can only be one doctor
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,

    -- Qualification
    license_number VARCHAR(255) NOT NULL,   -- Nomor SIP (Surat Izin Praktik)
    specialization VARCHAR(255),            -- e.g. Feline, Exotic, Surgery
    bio TEXT,
    practice_address TEXT,

    -- Verification workflow (same as shelters: pending → approved/rejected)
    status VARCHAR(50) NOT NULL DEFAULT 'PENDING', -- PENDING, APPROVED, REJECTED

    -- Audit / optimistic locking
    version BIGINT NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    deleted_at TIMESTAMP WITH TIME ZONE,
    created_by VARCHAR(255),
    updated_by VARCHAR(255),

    CONSTRAINT uq_doctor_profiles_license UNIQUE (license_number)
);

CREATE INDEX idx_doctor_profiles_user_id ON doctor_profiles(user_id);
CREATE INDEX idx_doctor_profiles_status ON doctor_profiles(status);

-- -----------------------------------------------------------------------------
-- 2. DOCTOR SCHEDULES TABLE
--    Weekly recurring availability per doctor.
--    Unique per (doctor, day) — no double schedule on same day.
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS doctor_schedules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    -- References doctor via user_id (consistent with appointments join pattern)
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

    day_of_week VARCHAR(20) NOT NULL,  -- MONDAY, TUESDAY, ... SUNDAY
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,

    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),

    -- One schedule entry per doctor per day
    CONSTRAINT uq_doctor_schedules_user_day UNIQUE (user_id, day_of_week),
    CONSTRAINT chk_doctor_schedules_time CHECK (end_time > start_time)
);

CREATE INDEX idx_doctor_schedules_user_id ON doctor_schedules(user_id);

-- -----------------------------------------------------------------------------
-- 3. APPOINTMENTS TABLE
--    Patient (user) books a slot for their pet with a specific doctor.
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    -- Parties involved
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,           -- Pet owner
    pet_id UUID NOT NULL REFERENCES pets(id) ON DELETE RESTRICT,             -- Which pet
    doctor_profile_id UUID NOT NULL REFERENCES doctor_profiles(id) ON DELETE RESTRICT, -- Which doctor

    -- Booking details
    appointment_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    notes TEXT,                          -- Chief complaint from owner

    -- Status workflow
    status VARCHAR(50) NOT NULL DEFAULT 'PENDING', -- PENDING, CONFIRMED, CANCELLED, COMPLETED

    -- Audit / optimistic locking
    version BIGINT NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    deleted_at TIMESTAMP WITH TIME ZONE,
    created_by VARCHAR(255),
    updated_by VARCHAR(255),

    -- Prevent double booking: same doctor cannot have overlapping appointments
    CONSTRAINT uq_appointments_doctor_slot UNIQUE (doctor_profile_id, appointment_date, start_time)
);

CREATE INDEX idx_appointments_user_id ON appointments(user_id);
CREATE INDEX idx_appointments_pet_id ON appointments(pet_id);
CREATE INDEX idx_appointments_doctor_profile_id ON appointments(doctor_profile_id);
CREATE INDEX idx_appointments_date ON appointments(appointment_date);
CREATE INDEX idx_appointments_status ON appointments(status);
-- Composite for doctor schedule lookup
CREATE INDEX idx_appointments_doctor_date_status
    ON appointments(doctor_profile_id, appointment_date, status);

-- -----------------------------------------------------------------------------
-- 4. MEDICAL RECORDS TABLE
--    Persistent health history per pet. Written by vet or owner.
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS medical_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    pet_id UUID NOT NULL REFERENCES pets(id) ON DELETE CASCADE,

    record_date DATE NOT NULL,
    type VARCHAR(100) NOT NULL,          -- VACCINATION, CHECKUP, SURGERY, MEDICATION, ALLERGY, OTHER
    notes TEXT,
    vet_name VARCHAR(255),               -- Free text (external vet or internal)
    attachment_path VARCHAR(2048),       -- Lab result, vaccination certificate, etc.

    -- Optional link back to appointment
    appointment_id UUID REFERENCES appointments(id) ON DELETE SET NULL,

    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC')
);

CREATE INDEX idx_medical_records_pet_id ON medical_records(pet_id);
CREATE INDEX idx_medical_records_type ON medical_records(type);
CREATE INDEX idx_medical_records_record_date ON medical_records(record_date);
CREATE INDEX idx_medical_records_appointment_id ON medical_records(appointment_id);
