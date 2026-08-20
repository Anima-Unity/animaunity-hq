ALTER TABLE replies ADD COLUMN parent_id UUID;
ALTER TABLE replies ADD CONSTRAINT fk_replies_parent FOREIGN KEY (parent_id) REFERENCES replies(id);
