-- V28__create_vet_reviews_table.sql
CREATE TABLE vet_reviews (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    clinic_id       UUID NOT NULL REFERENCES vet_clinics(id) ON DELETE CASCADE,
    doctor_profile_id UUID REFERENCES doctor_profiles(id) ON DELETE SET NULL,
    user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    appointment_id  UUID NOT NULL UNIQUE REFERENCES appointments(id) ON DELETE CASCADE,
    rating          INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment         TEXT,
    version         BIGINT NOT NULL DEFAULT 0,
    created_at      TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMP NOT NULL DEFAULT NOW(),
    deleted_at      TIMESTAMP NULL,
    created_by      VARCHAR(255),
    updated_by      VARCHAR(255)
);

CREATE INDEX idx_vet_reviews_clinic_id ON vet_reviews(clinic_id);
CREATE INDEX idx_vet_reviews_doctor_id ON vet_reviews(doctor_profile_id);
CREATE INDEX idx_vet_reviews_user_id ON vet_reviews(user_id);
