-- Flyway migration: Add user profile columns
-- Created: 2026-05-21
-- Description: Add user profile fields, soft delete, and optimistic locking

ALTER TABLE users 
ADD COLUMN IF NOT EXISTS bio TEXT NULL,
ADD COLUMN IF NOT EXISTS phone VARCHAR(20) NULL,
ADD COLUMN IF NOT EXISTS date_of_birth DATE NULL,
ADD COLUMN IF NOT EXISTS gender VARCHAR(10) NULL,
ADD COLUMN IF NOT EXISTS city VARCHAR(100) NULL,
ADD COLUMN IF NOT EXISTS country VARCHAR(100) NULL,
ADD COLUMN IF NOT EXISTS avatar_url VARCHAR(2048) NULL,
ADD COLUMN IF NOT EXISTS deleted_at TIMESTAMP NULL,
ADD COLUMN IF NOT EXISTS profile_version INTEGER DEFAULT 1;

CREATE INDEX idx_users_deleted_at ON users(deleted_at) WHERE deleted_at IS NOT NULL;
CREATE INDEX idx_users_profile_version ON users(profile_version);