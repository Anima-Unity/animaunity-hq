-- V4__create_password_reset_tokens.sql
-- Password Reset Token Table (Idempotent)
-- Created by: Delix

-- Check if table exists with old schema (email-based)
-- If exists, we need to migrate or recreate

-- Add new columns if they don't exist (for existing tables)
ALTER TABLE password_reset_tokens ADD COLUMN IF NOT EXISTS id UUID;
ALTER TABLE password_reset_tokens ADD COLUMN IF NOT EXISTS user_id UUID;
ALTER TABLE password_reset_tokens ADD COLUMN IF NOT EXISTS expires_at TIMESTAMP;
ALTER TABLE password_reset_tokens ADD COLUMN IF NOT EXISTS used BOOLEAN DEFAULT FALSE;
ALTER TABLE password_reset_tokens ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

-- Create index if not exists
CREATE INDEX IF NOT EXISTS idx_password_reset_tokens_user_id ON password_reset_tokens(user_id);
CREATE INDEX IF NOT EXISTS idx_password_reset_tokens_token ON password_reset_tokens(token);

-- For fresh installs (table doesn't exist), create with new schema
-- This will only work if table doesn't exist
DO $$
BEGIN
    -- Table exists but no id column - it's the old schema
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'password_reset_tokens' AND column_name = 'id') THEN
        -- Recreate with new schema (CASCADE will drop constraints)
        DROP TABLE IF EXISTS password_reset_tokens;
        
        CREATE TABLE password_reset_tokens (
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            token VARCHAR(64) NOT NULL UNIQUE,
            user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            expires_at TIMESTAMP NOT NULL,
            used BOOLEAN DEFAULT FALSE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        
        CREATE INDEX idx_password_reset_tokens_user_id ON password_reset_tokens(user_id);
        CREATE INDEX idx_password_reset_tokens_token ON password_reset_tokens(token);
    END IF;
END $$;