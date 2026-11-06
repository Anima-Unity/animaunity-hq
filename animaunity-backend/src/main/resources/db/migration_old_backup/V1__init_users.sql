-- V1__init_users.sql

-- Ekstensi ini diperlukan untuk Postgres versi lama, namun mulai Postgres 13 
-- gen_random_uuid() sudah native. Tetap disertakan untuk backward compatibility.
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==========================================
-- 1. USERS TABLE
-- ==========================================
CREATE TABLE users (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name          VARCHAR(255) NOT NULL,
    email         VARCHAR(255) NOT NULL UNIQUE,
    email_verified_at TIMESTAMP NULL,
    password      VARCHAR(255) NOT NULL,
    role          VARCHAR(50) NOT NULL DEFAULT 'USER', -- Disesuaikan dengan konvensi Spring Security (UPPERCASE)
    profile_photo_path VARCHAR(2048) NULL,
    -- remember_token dihapus karena tidak relevan untuk Stateless JWT API
    created_at    TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ==========================================
-- 2. PASSWORD RESET TOKENS
-- ==========================================
CREATE TABLE password_reset_tokens (
    email      VARCHAR(255) PRIMARY KEY REFERENCES users(email) ON DELETE CASCADE,
    token      VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NULL
);

-- ==========================================
-- 3. REFRESH TOKENS (Pengganti 'sessions')
-- ==========================================
-- Digunakan agar user mobile tidak perlu login terus-menerus 
-- saat Access Token (JWT) yang berdurasi pendek kedaluwarsa.
CREATE TABLE refresh_tokens (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id       UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token         VARCHAR(255) NOT NULL UNIQUE,
    expires_at    TIMESTAMP NOT NULL,
    created_at    TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_refresh_tokens_user_id ON refresh_tokens(user_id);
CREATE INDEX idx_refresh_tokens_token ON refresh_tokens(token);
