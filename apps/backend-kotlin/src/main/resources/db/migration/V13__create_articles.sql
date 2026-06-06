-- =============================================================================
-- V13__create_articles.sql
-- Description: Articles/blog module. Written by admins, supports SEO fields,
--              draft/publish workflow, and soft-delete.
-- =============================================================================

CREATE TABLE IF NOT EXISTS articles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    -- Author (admin/user who wrote the article)
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,

    -- Core content
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,

    -- SEO & visual
    featured_image_path VARCHAR(2048),
    meta_description VARCHAR(500),

    -- Publish control
    is_published BOOLEAN NOT NULL DEFAULT FALSE,
    published_at TIMESTAMP WITH TIME ZONE,

    -- Audit / optimistic locking
    version BIGINT NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC'),
    deleted_at TIMESTAMP WITH TIME ZONE,
    created_by VARCHAR(255),
    updated_by VARCHAR(255),

    CONSTRAINT uq_articles_slug UNIQUE (slug)
);

CREATE INDEX idx_articles_user_id ON articles(user_id);
CREATE INDEX idx_articles_slug ON articles(slug);
CREATE INDEX idx_articles_is_published ON articles(is_published);
CREATE INDEX idx_articles_published_at ON articles(published_at);
-- Soft-delete aware index: only index live records
CREATE INDEX idx_articles_active ON articles(is_published, published_at)
    WHERE deleted_at IS NULL;
