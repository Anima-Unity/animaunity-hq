-- AES-GCM ciphertext includes a nonce, authentication tag and Base64 overhead.
-- Expand both live and Envers audit columns without rewriting existing data.
ALTER TABLE public.users
    ALTER COLUMN phone TYPE VARCHAR(512);

ALTER TABLE public.users_aud
    ALTER COLUMN phone TYPE VARCHAR(512);
