-- Flyway migration: Add session management fields to refresh_tokens
-- Created: 2026-05-19
-- Description: Add session management fields for concurrent session limits

ALTER TABLE refresh_tokens 
ADD COLUMN IF NOT EXISTS revoked_at TIMESTAMP,
ADD COLUMN IF NOT EXISTS revoked_reason VARCHAR(255),
ADD COLUMN IF NOT EXISTS device_info VARCHAR(500);