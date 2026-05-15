-- V4__create_password_reset_tokens.sql
-- Password Reset Token Table (Idempotent)
-- Created by: Delix
-- Fix: V1 already created password_reset_tokens with different schema

-- This migration handles both fresh installs and existing databases
DO $$
BEGIN
    -- Check if table exists with old schema (email-based from V1)
    IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'password_reset_tokens' AND table_schema = 'public') THEN
        -- Check if it's the old schema (has 'email' column, no 'id' column)
        IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'password_reset_tokens' AND column_name = 'id') THEN
            -- Drop and recreate with new schema
            DROP TABLE IF EXISTS password_reset_tokens CASCADE;
        END IF;
    END IF;
END $$;

-- Now create the table if it doesn't exist
CREATE TABLE IF NOT EXISTS password_reset_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    token VARCHAR(64) NOT NULL UNIQUE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at TIMESTAMP NOT NULL,
    used BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_password_reset_tokens_user_id ON password_reset_tokens(user_id);
CREATE INDEX IF NOT EXISTS idx_password_reset_tokens_token ON password_reset_tokens(token);