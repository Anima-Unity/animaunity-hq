-- 1. Buat tabel baru
CREATE TABLE user_oauth_providers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    provider VARCHAR(50) NOT NULL,
    provider_user_id VARCHAR(255) NOT NULL,
    linked_at TIMESTAMP NOT NULL DEFAULT NOW(),

    CONSTRAINT uq_provider_user UNIQUE (provider, provider_user_id),
    CONSTRAINT uq_user_provider UNIQUE (user_id, provider)
);

CREATE INDEX idx_oauth_user_id ON user_oauth_providers(user_id);
CREATE INDEX idx_oauth_provider ON user_oauth_providers(provider, provider_user_id);

-- 2. Buat password nullable DULU sebelum UPDATE
ALTER TABLE users
ALTER COLUMN password DROP NOT NULL;

-- 3. Migrate data existing
INSERT INTO user_oauth_providers (user_id, provider, provider_user_id, linked_at)
SELECT
    id,
    SPLIT_PART(password, '_', 2),
    SPLIT_PART(password, '_', 3),
    created_at
FROM users
WHERE password LIKE 'OAUTH2_%';

-- 4. Baru set password = NULL
UPDATE users
SET password = NULL
WHERE password LIKE 'OAUTH2_%';

-- 5. Tambah deactivation_reason
ALTER TABLE users
ADD COLUMN deactivation_reason TEXT;