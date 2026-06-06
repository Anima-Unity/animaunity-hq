-- MFA Tokens
CREATE TABLE IF NOT EXISTS mfa_tokens (
    id uuid NOT NULL,
    created_at timestamp(6) without time zone,
    enabled boolean,
    secret character varying(255) NOT NULL,
    user_id uuid NOT NULL,
    verified boolean,
    verified_at timestamp(6) without time zone,
    CONSTRAINT mfa_tokens_pkey PRIMARY KEY (id)
);

-- MFA Reset Tokens
CREATE TABLE IF NOT EXISTS mfa_reset_tokens (
    id uuid NOT NULL,
    created_at timestamp(6) without time zone NOT NULL,
    expires_at timestamp(6) without time zone NOT NULL,
    token character varying(255) NOT NULL,
    used boolean NOT NULL,
    user_id uuid NOT NULL,
    CONSTRAINT mfa_reset_tokens_pkey PRIMARY KEY (id)
);
