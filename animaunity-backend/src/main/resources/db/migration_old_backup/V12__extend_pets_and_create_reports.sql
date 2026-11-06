-- =============================================================================
-- V12__extend_pets_and_create_reports.sql
-- Description: Extend pets table with missing columns from domain model,
--              and create reports table for stray animal reporting feature.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. EXTEND PETS TABLE
--    Add columns present in Laravel domain but missing from V11 schema.
--    All additions are nullable/have defaults to avoid breaking existing rows.
-- -----------------------------------------------------------------------------

-- Ownership: pet can be owned by a user directly (outside shelter context)
ALTER TABLE pets
    ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES users(id) ON DELETE SET NULL;

-- Biological info
ALTER TABLE pets
    ADD COLUMN IF NOT EXISTS species VARCHAR(100),           -- e.g. Cat, Dog, Rabbit
    ADD COLUMN IF NOT EXISTS color VARCHAR(100),             -- fur/skin color
    ADD COLUMN IF NOT EXISTS date_of_birth DATE,
    ADD COLUMN IF NOT EXISTS distinctive_features TEXT,      -- special markings, etc.
    ADD COLUMN IF NOT EXISTS microchip_id VARCHAR(255),
    ADD COLUMN IF NOT EXISTS photo_path VARCHAR(2048);

-- Make shelter_id nullable: a pet can exist before being assigned to a shelter
ALTER TABLE pets
    ALTER COLUMN shelter_id DROP NOT NULL;

-- Unique constraint on microchip (sparse — only enforced when not null)
CREATE UNIQUE INDEX IF NOT EXISTS uq_pets_microchip_id
    ON pets(microchip_id) WHERE microchip_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_pets_user_id ON pets(user_id);
CREATE INDEX IF NOT EXISTS idx_pets_species ON pets(species);

-- -----------------------------------------------------------------------------
-- 2. REPORTS TABLE
--    Public stray animal reporting. Reporter can be anonymous (guest) or
--    a registered user. Handled by an admin user.
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    -- Location data
    location_address TEXT NOT NULL,
    latitude NUMERIC(10, 7),
    longitude NUMERIC(10, 7),

    -- Report content
    description TEXT NOT NULL,
    photo_path VARCHAR(2048),

    -- Reporter info (supports anonymous/guest reporters)
    reporter_name VARCHAR(255) NOT NULL,
    reporter_contact VARCHAR(255) NOT NULL,
    reported_by_user_id UUID REFERENCES users(id) ON DELETE SET NULL,

    -- Admin handling
    status VARCHAR(50) NOT NULL DEFAULT 'NEW', -- NEW, IN_PROGRESS, RESOLVED, CLOSED
    handled_by_user_id UUID REFERENCES users(id) ON DELETE SET NULL,

    -- Audit
    version BIGINT NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    deleted_at TIMESTAMP WITH TIME ZONE
);

-- Indexes (mirrors Laravel's V2 index migration)
CREATE INDEX idx_reports_reported_by_user_id ON reports(reported_by_user_id);
CREATE INDEX idx_reports_handled_by_user_id ON reports(handled_by_user_id);
CREATE INDEX idx_reports_status ON reports(status);
CREATE INDEX idx_reports_user_status ON reports(reported_by_user_id, status);
CREATE INDEX idx_reports_user_created ON reports(reported_by_user_id, created_at);
