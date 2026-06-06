-- =============================================================================
-- V11__create_core_business_modules.sql
-- Description: Absolute Enterprise-Grade Schema (PostgreSQL Native)
-- Standards: High-Precision FinTech Numerics, Uniform Soft-Delete, UTC Time-Locking
-- =============================================================================

-- 0. HIBERNATE ENVERS CORE TRANSACTION TABLE (IF NOT EXISTS)
CREATE TABLE IF NOT EXISTS revinfo (
    rev INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    revtstmp BIGINT NOT NULL
);

-- 1. SHELTERS TABLE
CREATE TABLE shelters (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    address TEXT,
    city VARCHAR(100),
    country VARCHAR(100),
    legal_document_url TEXT,
    is_verified BOOLEAN NOT NULL DEFAULT FALSE,
    version BIGINT NOT NULL DEFAULT 0, -- Optimistic Locking
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    deleted_at TIMESTAMP WITH TIME ZONE, -- Soft-Delete
    created_by VARCHAR(255),
    updated_by VARCHAR(255),
    CONSTRAINT fk_shelters_user_id FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT,
    CONSTRAINT uq_shelters_slug UNIQUE (slug)
);

-- 2. PETS TABLE
CREATE TABLE pets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shelter_id UUID NOT NULL,
    name VARCHAR(255) NOT NULL,
    breed VARCHAR(150),
    age_months INT,
    gender VARCHAR(20),
    size VARCHAR(50),
    description TEXT,
    status VARCHAR(50) NOT NULL DEFAULT 'AVAILABLE', -- AVAILABLE, PENDING, ADOPTED
    version BIGINT NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    deleted_at TIMESTAMP WITH TIME ZONE,
    created_by VARCHAR(255),
    updated_by VARCHAR(255),
    CONSTRAINT fk_pets_shelter_id FOREIGN KEY (shelter_id) REFERENCES shelters(id) ON DELETE RESTRICT
);

-- 3. ADOPTION REQUESTS TABLE
CREATE TABLE adoption_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pet_id UUID NOT NULL,
    user_id UUID NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'PENDING', -- PENDING, APPROVED, REJECTED
    notes TEXT,
    version BIGINT NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    deleted_at TIMESTAMP WITH TIME ZONE,
    created_by VARCHAR(255),
    updated_by VARCHAR(255),
    CONSTRAINT fk_adoption_requests_pet_id FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE RESTRICT,
    CONSTRAINT fk_adoption_requests_user_id FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT
);

-- 4. DONATION CAMPAIGNS (PawHelp) TABLE
CREATE TABLE donation_campaigns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shelter_id UUID NOT NULL,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL,
    description TEXT,
    target_amount NUMERIC(20, 4) NOT NULL, -- FinTech High-Precision
    current_amount NUMERIC(20, 4) NOT NULL DEFAULT 0.0000,
    status VARCHAR(50) NOT NULL DEFAULT 'ACTIVE', -- ACTIVE, COMPLETED, SUSPENDED
    end_date TIMESTAMP WITH TIME ZONE,
    version BIGINT NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    deleted_at TIMESTAMP WITH TIME ZONE,
    created_by VARCHAR(255),
    updated_by VARCHAR(255),
    CONSTRAINT fk_campaigns_shelter_id FOREIGN KEY (shelter_id) REFERENCES shelters(id) ON DELETE RESTRICT,
    CONSTRAINT uq_campaigns_slug UNIQUE (slug)
);

-- 5. DONATIONS TABLE
CREATE TABLE donations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_id UUID NOT NULL,
    user_id UUID, -- Nullable for anonymous donations
    amount NUMERIC(20, 4) NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'PENDING', -- PENDING, SETTLEMENT, EXPIRED, FAILED
    snap_token VARCHAR(255),
    payment_type VARCHAR(50),
    settlement_time TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    CONSTRAINT fk_donations_campaign_id FOREIGN KEY (campaign_id) REFERENCES donation_campaigns(id) ON DELETE RESTRICT,
    CONSTRAINT fk_donations_user_id FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- =============================================================================
-- HIBERNATE ENVERS AUDIT TABLES (COMPLIANCE LAYER)
-- =============================================================================
CREATE TABLE shelters_aud (
    id UUID NOT NULL,
    rev INTEGER NOT NULL,
    revtype SMALLINT,
    name VARCHAR(255),
    email VARCHAR(255),
    is_verified BOOLEAN,
    PRIMARY KEY (id, rev),
    CONSTRAINT fk_shelters_aud_rev FOREIGN KEY (rev) REFERENCES revinfo(rev)
);

CREATE TABLE donation_campaigns_aud (
    id UUID NOT NULL,
    rev INTEGER NOT NULL,
    revtype SMALLINT,
    current_amount NUMERIC(20, 4),
    status VARCHAR(50),
    PRIMARY KEY (id, rev),
    CONSTRAINT fk_campaigns_aud_rev FOREIGN KEY (rev) REFERENCES revinfo(rev)
);

-- =============================================================================
-- PERFORMANCE INDEXES (B-TREE OPTIMIZATION)
-- =============================================================================
CREATE INDEX idx_shelters_user_id ON shelters(user_id);
CREATE INDEX idx_shelters_slug ON shelters(slug);
CREATE INDEX idx_shelters_city ON shelters(city);

CREATE INDEX idx_pets_shelter_id ON pets(shelter_id);
CREATE INDEX idx_pets_status ON pets(status);

CREATE INDEX idx_adoption_requests_pet_id ON adoption_requests(pet_id);
CREATE INDEX idx_adoption_requests_user_id ON adoption_requests(user_id);

CREATE INDEX idx_donation_campaigns_shelter_id ON donation_campaigns(shelter_id);
CREATE INDEX idx_donation_campaigns_slug ON donation_campaigns(slug);
CREATE INDEX idx_donation_campaigns_status ON donation_campaigns(status);

CREATE INDEX idx_donations_campaign_id ON donations(campaign_id);
CREATE INDEX idx_donations_user_id ON donations(user_id);
CREATE INDEX idx_donations_status ON donations(status);
