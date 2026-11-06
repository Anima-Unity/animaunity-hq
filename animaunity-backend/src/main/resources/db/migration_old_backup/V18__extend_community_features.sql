-- =============================================================================
-- V18__extend_community_features.sql
-- Description: Add missing columns for UI alignment (categories, views, upvotes)
--              and create pivot tables for bookmarks & upvote tracking.
-- =============================================================================

-- 1. Tambah kolom statistik dan kategori di tabel posts
ALTER TABLE posts
    ADD COLUMN category VARCHAR(50) NOT NULL DEFAULT 'GENERAL',
    ADD COLUMN view_count INT NOT NULL DEFAULT 0,
    ADD COLUMN upvote_count INT NOT NULL DEFAULT 0;

CREATE INDEX idx_posts_category ON posts(category);

-- 2. Tabel untuk mencegah user upvote berkali-kali
CREATE TABLE IF NOT EXISTS post_upvotes (
    post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    PRIMARY KEY (post_id, user_id)
);

-- 3. Tabel untuk fitur Save / Bookmark
CREATE TABLE IF NOT EXISTS post_bookmarks (
    post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    PRIMARY KEY (post_id, user_id)
);
