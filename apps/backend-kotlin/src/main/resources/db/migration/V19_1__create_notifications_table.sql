CREATE TABLE IF NOT EXISTS notifications (
    id            UUID PRIMARY KEY,
    created_at    TIMESTAMP(6) NOT NULL,
    is_read       BOOLEAN NOT NULL,
    message       VARCHAR(255) NOT NULL,
    type          VARCHAR(255) NOT NULL,
    actor_id      UUID NOT NULL REFERENCES users(id),
    recipient_id  UUID NOT NULL REFERENCES users(id),
    post_id       UUID REFERENCES posts(id)
);