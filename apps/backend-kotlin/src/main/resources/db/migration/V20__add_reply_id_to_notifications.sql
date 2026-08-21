DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'notifications' AND column_name = 'reply_id'
    ) THEN
        ALTER TABLE notifications ADD COLUMN reply_id UUID;
    END IF;
END $$;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'fk_notifications_reply'
    ) THEN
        ALTER TABLE notifications ADD CONSTRAINT fk_notifications_reply
            FOREIGN KEY (reply_id) REFERENCES replies(id) ON DELETE CASCADE;
    END IF;
END $$;