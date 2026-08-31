-- =============================================================================
-- CONSOLIDATED SCHEMA MIGRATION
-- =============================================================================
-- Migrasi ini menggantikan seluruh riwayat migrasi lama (V1-V30 + patch V*_*)
-- yang sebelumnya sempat drift dari skema aktual akibat ddl-auto: update.
--
-- Dihasilkan dari pg_dump --schema-only atas database lokal yang sudah
-- disinkronkan penuh dengan entity Kotlin (Agustus 2026).
--
-- File migrasi lama dipindahkan ke db/migration_old_backup/ untuk referensi,
-- bukan dihapus, agar riwayat historis tetap bisa ditelusuri jika diperlukan.
-- =============================================================================


CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA public;

CREATE TABLE public.adoption_agreements (
    id uuid NOT NULL,
    adoption_request_id uuid NOT NULL,
    pet_id uuid NOT NULL,
    provider_id uuid NOT NULL,
    adopter_id uuid NOT NULL,
    agreement_text text NOT NULL,
    digital_signature character varying(64) NOT NULL,
    status character varying(255) NOT NULL,
    created_at timestamp with time zone NOT NULL,
    updated_at timestamp with time zone NOT NULL
);

CREATE TABLE public.adoption_agreements_aud (
    id uuid NOT NULL,
    rev integer NOT NULL,
    revtype smallint,
    adoption_request_id uuid,
    pet_id uuid,
    provider_id uuid,
    adopter_id uuid,
    agreement_text text,
    digital_signature character varying(64),
    status character varying(20)
);

CREATE TABLE public.adoption_requests (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    pet_id uuid NOT NULL,
    user_id uuid NOT NULL,
    status character varying(255) DEFAULT 'PENDING'::character varying NOT NULL,
    notes text,
    version bigint DEFAULT 0 NOT NULL,
    created_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    updated_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    deleted_at timestamp with time zone,
    created_by character varying(255),
    updated_by character varying(255)
);

CREATE TABLE public.adoption_requests_aud (
    id uuid NOT NULL,
    rev integer NOT NULL,
    revtype smallint,
    created_at timestamp(6) with time zone,
    created_by character varying(255),
    deleted_at timestamp(6) with time zone,
    notes text,
    status character varying(255),
    updated_at timestamp(6) with time zone,
    updated_by character varying(255),
    pet_id uuid,
    user_id uuid
);

CREATE TABLE public.appointments (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    pet_id uuid NOT NULL,
    doctor_profile_id uuid NOT NULL,
    appointment_date date NOT NULL,
    start_time time without time zone NOT NULL,
    end_time time without time zone NOT NULL,
    notes text,
    status character varying(255) DEFAULT 'PENDING'::character varying NOT NULL,
    version bigint DEFAULT 0 NOT NULL,
    created_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    updated_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    deleted_at timestamp with time zone,
    created_by character varying(255),
    updated_by character varying(255)
);

CREATE TABLE public.articles (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    title character varying(255) NOT NULL,
    slug character varying(255) NOT NULL,
    content text NOT NULL,
    featured_image_path character varying(2048),
    meta_description character varying(500),
    is_published boolean DEFAULT false NOT NULL,
    published_at timestamp with time zone,
    version bigint DEFAULT 0 NOT NULL,
    created_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    updated_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    deleted_at timestamp with time zone,
    created_by character varying(255),
    updated_by character varying(255)
);

CREATE TABLE public.audit_logs (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid,
    action character varying(255) NOT NULL,
    entity_type character varying(255),
    entity_id character varying(255),
    details text,
    ip_address character varying(255),
    user_agent character varying(255),
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE public.doctor_profiles (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    license_number character varying(255) NOT NULL,
    specialization character varying(255),
    bio text,
    practice_address text,
    status character varying(255) DEFAULT 'PENDING'::character varying NOT NULL,
    version bigint DEFAULT 0 NOT NULL,
    created_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    updated_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    deleted_at timestamp with time zone,
    created_by character varying(255),
    updated_by character varying(255),
    clinic_id uuid,
    full_name character varying(255),
    title character varying(255),
    photo_url character varying(2048),
    consultation_fee character varying(255),
    is_lead_doctor boolean DEFAULT false NOT NULL,
    sip_document_url character varying(2048),
    rejection_reason text
);

CREATE TABLE public.doctor_schedules (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    day_of_week character varying(255) NOT NULL,
    start_time time without time zone NOT NULL,
    end_time time without time zone NOT NULL,
    created_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    updated_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    doctor_profile_id uuid,
    CONSTRAINT chk_doctor_schedules_time CHECK ((end_time > start_time))
);

CREATE TABLE public.donation_campaigns (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    shelter_id uuid NOT NULL,
    title character varying(255) NOT NULL,
    slug character varying(255) NOT NULL,
    description text,
    target_amount numeric(38,2) NOT NULL,
    current_amount numeric(38,2) DEFAULT 0.0000 NOT NULL,
    status character varying(255) DEFAULT 'ACTIVE'::character varying NOT NULL,
    end_date timestamp with time zone,
    version bigint DEFAULT 0 NOT NULL,
    created_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    updated_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    deleted_at timestamp with time zone,
    created_by character varying(255),
    updated_by character varying(255)
);

CREATE TABLE public.donation_campaigns_aud (
    id uuid NOT NULL,
    rev integer NOT NULL,
    revtype smallint,
    current_amount numeric(20,4),
    status character varying(50)
);

CREATE TABLE public.donations (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    campaign_id uuid NOT NULL,
    user_id uuid,
    amount numeric(38,2) NOT NULL,
    status character varying(255) DEFAULT 'PENDING'::character varying NOT NULL,
    snap_token character varying(255),
    payment_type character varying(255),
    settlement_time timestamp with time zone,
    created_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    updated_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL
);

CREATE TABLE public.email_verification_tokens (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    token character varying(255) NOT NULL,
    user_id uuid NOT NULL,
    expires_at timestamp without time zone NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    used boolean DEFAULT false
);

CREATE TABLE public.login_attempts (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    ip_address character varying(255),
    attempted_at timestamp without time zone DEFAULT now() NOT NULL,
    success boolean DEFAULT false
);

CREATE TABLE public.medical_records (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    pet_id uuid NOT NULL,
    record_date date NOT NULL,
    type character varying(100) NOT NULL,
    notes text,
    vet_name character varying(255),
    attachment_path character varying(2048),
    appointment_id uuid,
    created_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    updated_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL
);

CREATE TABLE public.mfa_reset_tokens (
    id uuid NOT NULL,
    created_at timestamp(6) without time zone NOT NULL,
    expires_at timestamp(6) without time zone NOT NULL,
    token character varying(255) NOT NULL,
    used boolean NOT NULL,
    user_id uuid NOT NULL
);

CREATE TABLE public.mfa_tokens (
    id uuid NOT NULL,
    created_at timestamp(6) without time zone,
    enabled boolean,
    secret character varying(255) NOT NULL,
    user_id uuid NOT NULL,
    verified boolean,
    verified_at timestamp(6) without time zone
);

CREATE TABLE public.notifications (
    id uuid NOT NULL,
    created_at timestamp(6) without time zone NOT NULL,
    is_read boolean NOT NULL,
    message character varying(255) NOT NULL,
    type character varying(255) NOT NULL,
    actor_id uuid NOT NULL,
    post_id uuid,
    recipient_id uuid NOT NULL,
    reply_id uuid,
    appointment_id uuid,
    clinic_id uuid,
    medical_record_id uuid
);

CREATE TABLE public.password_reset_tokens (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    token character varying(255) NOT NULL,
    user_id uuid NOT NULL,
    expires_at timestamp without time zone NOT NULL,
    used boolean DEFAULT false,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE public.pet_medical_records (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    pet_id uuid NOT NULL,
    user_id uuid NOT NULL,
    type character varying(255) NOT NULL,
    title character varying(255) NOT NULL,
    clinic_name character varying(255),
    vet_name character varying(255),
    record_date date NOT NULL,
    next_due_date date,
    weight_kg numeric(5,2),
    notes text,
    attachment_path character varying(2048),
    created_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    updated_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    deleted_at timestamp with time zone,
    appointment_id uuid,
    doctor_profile_id uuid,
    clinic_id uuid,
    diagnosis text,
    prescription text
);

CREATE TABLE public.pet_photos (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    pet_id uuid NOT NULL,
    photo_url character varying(2048) NOT NULL,
    is_primary boolean DEFAULT false NOT NULL,
    sort_order integer DEFAULT 0 NOT NULL,
    created_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL
);

CREATE TABLE public.pets (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    shelter_id uuid,
    name character varying(255) NOT NULL,
    breed character varying(255),
    age_months integer,
    gender character varying(255),
    size character varying(255),
    description text,
    status character varying(255) DEFAULT 'AVAILABLE'::character varying NOT NULL,
    version bigint DEFAULT 0 NOT NULL,
    created_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    updated_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    deleted_at timestamp with time zone,
    created_by character varying(255),
    updated_by character varying(255),
    user_id uuid,
    species character varying(255),
    color character varying(255),
    date_of_birth date,
    distinctive_features text,
    microchip_id character varying(255),
    photo_path character varying(2048)
);

CREATE TABLE public.post_bookmarks (
    post_id uuid NOT NULL,
    user_id uuid NOT NULL,
    created_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL
);

CREATE TABLE public.post_upvotes (
    post_id uuid NOT NULL,
    user_id uuid NOT NULL,
    created_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL
);

CREATE TABLE public.posts (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    title character varying(255) NOT NULL,
    body text NOT NULL,
    is_pinned boolean DEFAULT false NOT NULL,
    is_locked boolean DEFAULT false NOT NULL,
    version bigint DEFAULT 0 NOT NULL,
    created_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    updated_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    deleted_at timestamp with time zone,
    created_by character varying(255),
    updated_by character varying(255),
    category character varying(255) DEFAULT 'GENERAL'::character varying NOT NULL,
    view_count integer DEFAULT 0 NOT NULL,
    upvote_count integer DEFAULT 0 NOT NULL
);

CREATE TABLE public.posts_aud (
    id uuid NOT NULL,
    rev integer NOT NULL,
    revtype smallint,
    body text,
    created_at timestamp(6) without time zone,
    created_by character varying(255),
    deleted_at timestamp(6) without time zone,
    is_locked boolean,
    is_pinned boolean,
    title character varying(255),
    updated_at timestamp(6) without time zone,
    updated_by character varying(255),
    user_id uuid,
    category character varying(255),
    upvote_count integer,
    view_count integer
);

CREATE TABLE public.refresh_tokens (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    token character varying(255) NOT NULL,
    expires_at timestamp without time zone NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    revoked_at timestamp without time zone,
    revoked_reason character varying(255),
    device_info character varying(255),
    revoked boolean
);

CREATE TABLE public.replies (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    post_id uuid NOT NULL,
    user_id uuid NOT NULL,
    body text NOT NULL,
    version bigint DEFAULT 0 NOT NULL,
    created_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    updated_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    deleted_at timestamp with time zone,
    created_by character varying(255),
    updated_by character varying(255),
    parent_id uuid
);

CREATE TABLE public.replies_aud (
    id uuid NOT NULL,
    rev integer NOT NULL,
    revtype smallint,
    body text,
    created_at timestamp(6) without time zone,
    created_by character varying(255),
    deleted_at timestamp(6) without time zone,
    updated_at timestamp(6) without time zone,
    updated_by character varying(255),
    post_id uuid,
    user_id uuid,
    parent_id uuid
);

CREATE TABLE public.reports (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    location_address text NOT NULL,
    latitude numeric(10,7),
    longitude numeric(10,7),
    description text NOT NULL,
    photo_path character varying(2048),
    reporter_name character varying(255) NOT NULL,
    reporter_contact character varying(255) NOT NULL,
    reported_by_user_id uuid,
    status character varying(50) DEFAULT 'NEW'::character varying NOT NULL,
    handled_by_user_id uuid,
    version bigint DEFAULT 0 NOT NULL,
    created_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    updated_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    deleted_at timestamp with time zone
);

CREATE TABLE public.revinfo (
    rev integer NOT NULL,
    revtstmp bigint NOT NULL
);

ALTER TABLE public.revinfo ALTER COLUMN rev ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.revinfo_rev_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

CREATE SEQUENCE public.revinfo_seq
    START WITH 1
    INCREMENT BY 50
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

CREATE TABLE public.shelters (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    name character varying(255) NOT NULL,
    slug character varying(255) NOT NULL,
    email character varying(255) NOT NULL,
    phone character varying(255),
    address text,
    city character varying(255),
    country character varying(255),
    legal_document_url text,
    is_verified boolean DEFAULT false NOT NULL,
    version bigint DEFAULT 0 NOT NULL,
    created_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    updated_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    deleted_at timestamp with time zone,
    created_by character varying(255),
    updated_by character varying(255)
);

CREATE TABLE public.shelters_aud (
    id uuid NOT NULL,
    rev integer NOT NULL,
    revtype smallint,
    name character varying(255),
    email character varying(255),
    is_verified boolean,
    address text,
    city character varying(255),
    country character varying(255),
    created_at timestamp(6) with time zone,
    created_by character varying(255),
    deleted_at timestamp(6) with time zone,
    legal_document_url text,
    phone character varying(255),
    slug character varying(255),
    updated_at timestamp(6) with time zone,
    updated_by character varying(255),
    user_id uuid
);

CREATE TABLE public.transactions (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    transactionable_type character varying(100) NOT NULL,
    transactionable_id uuid NOT NULL,
    user_id uuid,
    donor_name character varying(255),
    donor_email character varying(255),
    message text,
    external_id character varying(255) NOT NULL,
    snap_token character varying(500),
    payment_type character varying(100),
    amount numeric(20,4) NOT NULL,
    currency character(3) DEFAULT 'IDR'::bpchar NOT NULL,
    status character varying(50) DEFAULT 'PENDING'::character varying NOT NULL,
    settlement_time timestamp with time zone,
    payload_raw jsonb,
    created_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    updated_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL
);

CREATE TABLE public.user_oauth_providers (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    provider character varying(50) NOT NULL,
    provider_user_id character varying(255) NOT NULL,
    linked_at timestamp without time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.user_oauth_providers_aud (
    id uuid NOT NULL,
    rev integer NOT NULL,
    revtype smallint,
    linked_at timestamp(6) without time zone,
    provider character varying(50),
    provider_user_id character varying(255),
    user_id uuid
);

CREATE TABLE public.users (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    name character varying(255) NOT NULL,
    email character varying(255) NOT NULL,
    email_verified_at timestamp without time zone,
    password character varying(255),
    role character varying(255) DEFAULT 'USER'::character varying NOT NULL,
    profile_photo_path character varying(255),
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL,
    locked_until timestamp without time zone,
    failed_attempts integer DEFAULT 0,
    bio character varying(255),
    phone character varying(255),
    date_of_birth timestamp(6) without time zone,
    gender character varying(255),
    city character varying(255),
    country character varying(255),
    avatar_url character varying(255),
    deleted_at timestamp without time zone,
    profile_version bigint DEFAULT 1,
    deactivation_reason character varying(255)
);

CREATE TABLE public.users_aud (
    id uuid NOT NULL,
    rev integer NOT NULL,
    revtype smallint,
    avatar_url character varying(255),
    bio character varying(255),
    city character varying(255),
    country character varying(255),
    created_at timestamp(6) without time zone,
    date_of_birth timestamp(6) without time zone,
    deactivation_reason character varying(255),
    deleted_at timestamp(6) without time zone,
    email character varying(255),
    email_verified_at timestamp(6) without time zone,
    failed_attempts integer,
    gender character varying(255),
    locked_until timestamp(6) without time zone,
    name character varying(255),
    password character varying(255),
    phone character varying(255),
    profile_photo_path character varying(255),
    role character varying(255),
    updated_at timestamp(6) without time zone
);

CREATE TABLE public.vet_clinics (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid,
    name character varying(255) NOT NULL,
    tagline character varying(255),
    address text NOT NULL,
    city character varying(255) NOT NULL,
    phone character varying(255) NOT NULL,
    whatsapp character varying(255),
    doctor_in_charge character varying(255) NOT NULL,
    doctor_title character varying(255) NOT NULL,
    rating numeric(3,2) DEFAULT 5.00 NOT NULL,
    total_reviews integer DEFAULT 0 NOT NULL,
    is_open boolean DEFAULT true NOT NULL,
    is_emergency_24h boolean DEFAULT false NOT NULL,
    facilities text[],
    image_url character varying(2048),
    latitude numeric(10,7) NOT NULL,
    longitude numeric(10,7) NOT NULL,
    color character varying(30) DEFAULT '#059669'::character varying,
    consultation_fee character varying(255),
    operating_hours character varying(255),
    is_verified boolean DEFAULT true NOT NULL,
    version bigint DEFAULT 0 NOT NULL,
    created_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    updated_at timestamp with time zone DEFAULT (now() AT TIME ZONE 'UTC'::text) NOT NULL,
    deleted_at timestamp with time zone,
    created_by character varying(255),
    updated_by character varying(255),
    lead_doctor_id uuid,
    lead_doctor_sip character varying(255),
    operational_license_number character varying(255),
    permit_document_url character varying(2048)
);

CREATE TABLE public.vet_reviews (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    clinic_id uuid NOT NULL,
    doctor_profile_id uuid,
    user_id uuid NOT NULL,
    appointment_id uuid NOT NULL,
    rating integer NOT NULL,
    comment text,
    version bigint DEFAULT 0 NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL,
    deleted_at timestamp without time zone,
    created_by character varying(255),
    updated_by character varying(255),
    CONSTRAINT vet_reviews_rating_check CHECK (((rating >= 1) AND (rating <= 5)))
);

ALTER TABLE ONLY public.adoption_agreements_aud
    ADD CONSTRAINT adoption_agreements_aud_pkey PRIMARY KEY (id, rev);

ALTER TABLE ONLY public.adoption_agreements
    ADD CONSTRAINT adoption_agreements_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.adoption_requests_aud
    ADD CONSTRAINT adoption_requests_aud_pkey PRIMARY KEY (rev, id);

ALTER TABLE ONLY public.adoption_requests
    ADD CONSTRAINT adoption_requests_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.appointments
    ADD CONSTRAINT appointments_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.articles
    ADD CONSTRAINT articles_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.audit_logs
    ADD CONSTRAINT audit_logs_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.doctor_profiles
    ADD CONSTRAINT doctor_profiles_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.doctor_profiles
    ADD CONSTRAINT doctor_profiles_user_id_key UNIQUE (user_id);

ALTER TABLE ONLY public.doctor_schedules
    ADD CONSTRAINT doctor_schedules_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.donation_campaigns_aud
    ADD CONSTRAINT donation_campaigns_aud_pkey PRIMARY KEY (id, rev);

ALTER TABLE ONLY public.donation_campaigns
    ADD CONSTRAINT donation_campaigns_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.donations
    ADD CONSTRAINT donations_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.email_verification_tokens
    ADD CONSTRAINT email_verification_tokens_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.email_verification_tokens
    ADD CONSTRAINT email_verification_tokens_token_key UNIQUE (token);

ALTER TABLE ONLY public.login_attempts
    ADD CONSTRAINT login_attempts_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.medical_records
    ADD CONSTRAINT medical_records_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.mfa_reset_tokens
    ADD CONSTRAINT mfa_reset_tokens_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.mfa_tokens
    ADD CONSTRAINT mfa_tokens_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.notifications
    ADD CONSTRAINT notifications_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.password_reset_tokens
    ADD CONSTRAINT password_reset_tokens_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.password_reset_tokens
    ADD CONSTRAINT password_reset_tokens_token_key UNIQUE (token);

ALTER TABLE ONLY public.pet_medical_records
    ADD CONSTRAINT pet_medical_records_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.pet_photos
    ADD CONSTRAINT pet_photos_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.pets
    ADD CONSTRAINT pets_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.post_bookmarks
    ADD CONSTRAINT post_bookmarks_pkey PRIMARY KEY (post_id, user_id);

ALTER TABLE ONLY public.post_upvotes
    ADD CONSTRAINT post_upvotes_pkey PRIMARY KEY (post_id, user_id);

ALTER TABLE ONLY public.posts_aud
    ADD CONSTRAINT posts_aud_pkey PRIMARY KEY (rev, id);

ALTER TABLE ONLY public.posts
    ADD CONSTRAINT posts_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.refresh_tokens
    ADD CONSTRAINT refresh_tokens_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.refresh_tokens
    ADD CONSTRAINT refresh_tokens_token_key UNIQUE (token);

ALTER TABLE ONLY public.replies_aud
    ADD CONSTRAINT replies_aud_pkey PRIMARY KEY (rev, id);

ALTER TABLE ONLY public.replies
    ADD CONSTRAINT replies_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.reports
    ADD CONSTRAINT reports_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.revinfo
    ADD CONSTRAINT revinfo_pkey PRIMARY KEY (rev);

ALTER TABLE ONLY public.shelters_aud
    ADD CONSTRAINT shelters_aud_pkey PRIMARY KEY (id, rev);

ALTER TABLE ONLY public.shelters
    ADD CONSTRAINT shelters_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.transactions
    ADD CONSTRAINT transactions_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.appointments
    ADD CONSTRAINT uq_appointments_doctor_slot UNIQUE (doctor_profile_id, appointment_date, start_time);

ALTER TABLE ONLY public.articles
    ADD CONSTRAINT uq_articles_slug UNIQUE (slug);

ALTER TABLE ONLY public.donation_campaigns
    ADD CONSTRAINT uq_campaigns_slug UNIQUE (slug);

ALTER TABLE ONLY public.doctor_profiles
    ADD CONSTRAINT uq_doctor_profiles_license UNIQUE (license_number);

ALTER TABLE ONLY public.doctor_schedules
    ADD CONSTRAINT uq_doctor_schedules_user_day UNIQUE (user_id, day_of_week);

ALTER TABLE ONLY public.user_oauth_providers
    ADD CONSTRAINT uq_provider_user UNIQUE (provider, provider_user_id);

ALTER TABLE ONLY public.shelters
    ADD CONSTRAINT uq_shelters_slug UNIQUE (slug);

ALTER TABLE ONLY public.transactions
    ADD CONSTRAINT uq_transactions_external_id UNIQUE (external_id);

ALTER TABLE ONLY public.user_oauth_providers
    ADD CONSTRAINT uq_user_provider UNIQUE (user_id, provider);

ALTER TABLE ONLY public.user_oauth_providers_aud
    ADD CONSTRAINT user_oauth_providers_aud_pkey PRIMARY KEY (rev, id);

ALTER TABLE ONLY public.user_oauth_providers
    ADD CONSTRAINT user_oauth_providers_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.users_aud
    ADD CONSTRAINT users_aud_pkey PRIMARY KEY (rev, id);

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_key UNIQUE (email);

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.vet_clinics
    ADD CONSTRAINT vet_clinics_pkey PRIMARY KEY (id);

ALTER TABLE ONLY public.vet_reviews
    ADD CONSTRAINT vet_reviews_appointment_id_key UNIQUE (appointment_id);

ALTER TABLE ONLY public.vet_reviews
    ADD CONSTRAINT vet_reviews_pkey PRIMARY KEY (id);

CREATE INDEX idx_adoption_requests_pet_id ON public.adoption_requests USING btree (pet_id);

CREATE INDEX idx_adoption_requests_user_id ON public.adoption_requests USING btree (user_id);

CREATE INDEX idx_agreement_adopter ON public.adoption_agreements USING btree (adopter_id);

CREATE INDEX idx_agreement_signature ON public.adoption_agreements USING btree (digital_signature);

CREATE INDEX idx_appointments_date ON public.appointments USING btree (appointment_date);

CREATE INDEX idx_appointments_doctor_date_status ON public.appointments USING btree (doctor_profile_id, appointment_date, status);

CREATE INDEX idx_appointments_doctor_profile_id ON public.appointments USING btree (doctor_profile_id);

CREATE INDEX idx_appointments_pet_id ON public.appointments USING btree (pet_id);

CREATE INDEX idx_appointments_status ON public.appointments USING btree (status);

CREATE INDEX idx_appointments_user_id ON public.appointments USING btree (user_id);

CREATE INDEX idx_articles_active ON public.articles USING btree (is_published, published_at) WHERE (deleted_at IS NULL);

CREATE INDEX idx_articles_is_published ON public.articles USING btree (is_published);

CREATE INDEX idx_articles_published_at ON public.articles USING btree (published_at);

CREATE INDEX idx_articles_slug ON public.articles USING btree (slug);

CREATE INDEX idx_articles_user_id ON public.articles USING btree (user_id);

CREATE INDEX idx_audit_logs_action ON public.audit_logs USING btree (action);

CREATE INDEX idx_audit_logs_created_at ON public.audit_logs USING btree (created_at);

CREATE INDEX idx_audit_logs_user_id ON public.audit_logs USING btree (user_id);

CREATE INDEX idx_doctor_profiles_clinic_id ON public.doctor_profiles USING btree (clinic_id);

CREATE INDEX idx_doctor_profiles_license_number ON public.doctor_profiles USING btree (license_number);

CREATE INDEX idx_doctor_profiles_status ON public.doctor_profiles USING btree (status);

CREATE INDEX idx_doctor_profiles_user_id ON public.doctor_profiles USING btree (user_id);

CREATE INDEX idx_doctor_schedules_day ON public.doctor_schedules USING btree (day_of_week);

CREATE INDEX idx_doctor_schedules_user_id ON public.doctor_schedules USING btree (user_id);

CREATE INDEX idx_donation_campaigns_shelter_id ON public.donation_campaigns USING btree (shelter_id);

CREATE INDEX idx_donation_campaigns_slug ON public.donation_campaigns USING btree (slug);

CREATE INDEX idx_donation_campaigns_status ON public.donation_campaigns USING btree (status);

CREATE INDEX idx_donations_campaign_id ON public.donations USING btree (campaign_id);

CREATE INDEX idx_donations_status ON public.donations USING btree (status);

CREATE INDEX idx_donations_user_id ON public.donations USING btree (user_id);

CREATE INDEX idx_email_tokens_token ON public.email_verification_tokens USING btree (token);

CREATE INDEX idx_email_tokens_user_id ON public.email_verification_tokens USING btree (user_id);

CREATE INDEX idx_login_attempts_attempted_at ON public.login_attempts USING btree (attempted_at);

CREATE INDEX idx_login_attempts_user_id ON public.login_attempts USING btree (user_id);

CREATE INDEX idx_medical_records_appointment_id ON public.medical_records USING btree (appointment_id);

CREATE INDEX idx_medical_records_clinic_id ON public.pet_medical_records USING btree (clinic_id);

CREATE INDEX idx_medical_records_doctor_id ON public.pet_medical_records USING btree (doctor_profile_id);

CREATE INDEX idx_medical_records_pet_id ON public.medical_records USING btree (pet_id);

CREATE INDEX idx_medical_records_record_date ON public.medical_records USING btree (record_date);

CREATE INDEX idx_medical_records_type ON public.medical_records USING btree (type);

CREATE INDEX idx_medical_records_user_id ON public.pet_medical_records USING btree (user_id);

CREATE INDEX idx_notifications_appointment_id ON public.notifications USING btree (appointment_id);

CREATE INDEX idx_notifications_clinic_id ON public.notifications USING btree (clinic_id);

CREATE INDEX idx_notifications_medical_record_id ON public.notifications USING btree (medical_record_id);

CREATE INDEX idx_oauth_provider ON public.user_oauth_providers USING btree (provider, provider_user_id);

CREATE INDEX idx_oauth_user_id ON public.user_oauth_providers USING btree (user_id);

CREATE INDEX idx_password_reset_tokens_token ON public.password_reset_tokens USING btree (token);

CREATE INDEX idx_password_reset_tokens_user_id ON public.password_reset_tokens USING btree (user_id);

CREATE INDEX idx_pet_photos_pet_id ON public.pet_photos USING btree (pet_id);

CREATE INDEX idx_pets_shelter_id ON public.pets USING btree (shelter_id);

CREATE INDEX idx_pets_species ON public.pets USING btree (species);

CREATE INDEX idx_pets_status ON public.pets USING btree (status);

CREATE INDEX idx_pets_user_id ON public.pets USING btree (user_id);

CREATE INDEX idx_posts_active ON public.posts USING btree (created_at DESC) WHERE (deleted_at IS NULL);

CREATE INDEX idx_posts_category ON public.posts USING btree (category);

CREATE INDEX idx_posts_created_at ON public.posts USING btree (created_at);

CREATE INDEX idx_posts_user_id ON public.posts USING btree (user_id);

CREATE INDEX idx_refresh_tokens_token ON public.refresh_tokens USING btree (token);

CREATE INDEX idx_refresh_tokens_user_id ON public.refresh_tokens USING btree (user_id);

CREATE INDEX idx_replies_post_created ON public.replies USING btree (post_id, created_at);

CREATE INDEX idx_replies_post_id ON public.replies USING btree (post_id);

CREATE INDEX idx_replies_user_id ON public.replies USING btree (user_id);

CREATE INDEX idx_reports_handled_by_user_id ON public.reports USING btree (handled_by_user_id);

CREATE INDEX idx_reports_reported_by_user_id ON public.reports USING btree (reported_by_user_id);

CREATE INDEX idx_reports_status ON public.reports USING btree (status);

CREATE INDEX idx_reports_user_created ON public.reports USING btree (reported_by_user_id, created_at);

CREATE INDEX idx_reports_user_status ON public.reports USING btree (reported_by_user_id, status);

CREATE INDEX idx_shelters_city ON public.shelters USING btree (city);

CREATE INDEX idx_shelters_slug ON public.shelters USING btree (slug);

CREATE INDEX idx_shelters_user_id ON public.shelters USING btree (user_id);

CREATE INDEX idx_transactions_entity_status ON public.transactions USING btree (transactionable_type, transactionable_id, status);

CREATE INDEX idx_transactions_external_id ON public.transactions USING btree (external_id);

CREATE INDEX idx_transactions_settlement_time ON public.transactions USING btree (settlement_time) WHERE (settlement_time IS NOT NULL);

CREATE INDEX idx_transactions_status ON public.transactions USING btree (status);

CREATE INDEX idx_transactions_transactionable ON public.transactions USING btree (transactionable_type, transactionable_id);

CREATE INDEX idx_transactions_user_id ON public.transactions USING btree (user_id);

CREATE INDEX idx_users_deleted_at ON public.users USING btree (deleted_at) WHERE (deleted_at IS NOT NULL);

CREATE INDEX idx_users_profile_version ON public.users USING btree (profile_version);

CREATE INDEX idx_vet_clinics_city ON public.vet_clinics USING btree (city);

CREATE INDEX idx_vet_clinics_coords ON public.vet_clinics USING btree (latitude, longitude);

CREATE INDEX idx_vet_clinics_is_verified ON public.vet_clinics USING btree (is_verified);

CREATE INDEX idx_vet_clinics_lead_doctor_id ON public.vet_clinics USING btree (lead_doctor_id);

CREATE INDEX idx_vet_reviews_clinic_id ON public.vet_reviews USING btree (clinic_id);

CREATE INDEX idx_vet_reviews_doctor_id ON public.vet_reviews USING btree (doctor_profile_id);

CREATE INDEX idx_vet_reviews_user_id ON public.vet_reviews USING btree (user_id);

CREATE UNIQUE INDEX uq_pets_microchip_id ON public.pets USING btree (microchip_id) WHERE (microchip_id IS NOT NULL);

ALTER TABLE ONLY public.appointments
    ADD CONSTRAINT appointments_doctor_profile_id_fkey FOREIGN KEY (doctor_profile_id) REFERENCES public.doctor_profiles(id) ON DELETE RESTRICT;

ALTER TABLE ONLY public.appointments
    ADD CONSTRAINT appointments_pet_id_fkey FOREIGN KEY (pet_id) REFERENCES public.pets(id) ON DELETE RESTRICT;

ALTER TABLE ONLY public.appointments
    ADD CONSTRAINT appointments_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY public.articles
    ADD CONSTRAINT articles_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY public.audit_logs
    ADD CONSTRAINT audit_logs_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE SET NULL;

ALTER TABLE ONLY public.doctor_profiles
    ADD CONSTRAINT doctor_profiles_clinic_id_fkey FOREIGN KEY (clinic_id) REFERENCES public.vet_clinics(id) ON DELETE SET NULL;

ALTER TABLE ONLY public.doctor_profiles
    ADD CONSTRAINT doctor_profiles_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.doctor_schedules
    ADD CONSTRAINT doctor_schedules_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.email_verification_tokens
    ADD CONSTRAINT email_verification_tokens_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.replies_aud
    ADD CONSTRAINT fk4n2q2h8t719s58nv943yduax3 FOREIGN KEY (rev) REFERENCES public.revinfo(rev);

ALTER TABLE ONLY public.notifications
    ADD CONSTRAINT fk4sd9fik0uthbk6d9rsxco4uja FOREIGN KEY (actor_id) REFERENCES public.users(id);

ALTER TABLE ONLY public.notifications
    ADD CONSTRAINT fk599539lym3mnkbqks0u806eac FOREIGN KEY (post_id) REFERENCES public.posts(id);

ALTER TABLE ONLY public.adoption_requests_aud
    ADD CONSTRAINT fk996e18eow4sdy5mgocoqa4od0 FOREIGN KEY (rev) REFERENCES public.revinfo(rev);

ALTER TABLE ONLY public.adoption_requests
    ADD CONSTRAINT fk_adoption_requests_pet_id FOREIGN KEY (pet_id) REFERENCES public.pets(id) ON DELETE RESTRICT;

ALTER TABLE ONLY public.adoption_requests
    ADD CONSTRAINT fk_adoption_requests_user_id FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY public.adoption_agreements
    ADD CONSTRAINT fk_agreement_adoption_request FOREIGN KEY (adoption_request_id) REFERENCES public.adoption_requests(id);

ALTER TABLE ONLY public.adoption_agreements_aud
    ADD CONSTRAINT fk_agreement_aud_revinfo FOREIGN KEY (rev) REFERENCES public.revinfo(rev);

ALTER TABLE ONLY public.adoption_agreements
    ADD CONSTRAINT fk_agreement_pet FOREIGN KEY (pet_id) REFERENCES public.pets(id);

ALTER TABLE ONLY public.donation_campaigns_aud
    ADD CONSTRAINT fk_campaigns_aud_rev FOREIGN KEY (rev) REFERENCES public.revinfo(rev);

ALTER TABLE ONLY public.donation_campaigns
    ADD CONSTRAINT fk_campaigns_shelter_id FOREIGN KEY (shelter_id) REFERENCES public.shelters(id) ON DELETE RESTRICT;

ALTER TABLE ONLY public.donations
    ADD CONSTRAINT fk_donations_campaign_id FOREIGN KEY (campaign_id) REFERENCES public.donation_campaigns(id) ON DELETE RESTRICT;

ALTER TABLE ONLY public.donations
    ADD CONSTRAINT fk_donations_user_id FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE SET NULL;

ALTER TABLE ONLY public.pet_medical_records
    ADD CONSTRAINT fk_medical_records_pet FOREIGN KEY (pet_id) REFERENCES public.pets(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.pet_medical_records
    ADD CONSTRAINT fk_medical_records_user FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.notifications
    ADD CONSTRAINT fk_notifications_reply FOREIGN KEY (reply_id) REFERENCES public.replies(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.pet_photos
    ADD CONSTRAINT fk_pet_photos_pet_id FOREIGN KEY (pet_id) REFERENCES public.pets(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.pets
    ADD CONSTRAINT fk_pets_shelter_id FOREIGN KEY (shelter_id) REFERENCES public.shelters(id) ON DELETE RESTRICT;

ALTER TABLE ONLY public.replies
    ADD CONSTRAINT fk_replies_parent FOREIGN KEY (parent_id) REFERENCES public.replies(id);

ALTER TABLE ONLY public.shelters_aud
    ADD CONSTRAINT fk_shelters_aud_rev FOREIGN KEY (rev) REFERENCES public.revinfo(rev);

ALTER TABLE ONLY public.shelters
    ADD CONSTRAINT fk_shelters_user_id FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY public.users_aud
    ADD CONSTRAINT fkc4vk4tui2la36415jpgm9leoq FOREIGN KEY (rev) REFERENCES public.revinfo(rev);

ALTER TABLE ONLY public.posts_aud
    ADD CONSTRAINT fkgd2crtj4u69d0y8bba9jwogbi FOREIGN KEY (rev) REFERENCES public.revinfo(rev);

ALTER TABLE ONLY public.doctor_schedules
    ADD CONSTRAINT fkh9b5573l22uvcj9l13na8baqv FOREIGN KEY (doctor_profile_id) REFERENCES public.doctor_profiles(id);

ALTER TABLE ONLY public.user_oauth_providers_aud
    ADD CONSTRAINT fkpbgfxajvk08fw5fvr871qfkky FOREIGN KEY (rev) REFERENCES public.revinfo(rev);

ALTER TABLE ONLY public.notifications
    ADD CONSTRAINT fkqqnsjxlwleyjbxlmm213jaj3f FOREIGN KEY (recipient_id) REFERENCES public.users(id);

ALTER TABLE ONLY public.login_attempts
    ADD CONSTRAINT login_attempts_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.medical_records
    ADD CONSTRAINT medical_records_appointment_id_fkey FOREIGN KEY (appointment_id) REFERENCES public.appointments(id) ON DELETE SET NULL;

ALTER TABLE ONLY public.medical_records
    ADD CONSTRAINT medical_records_pet_id_fkey FOREIGN KEY (pet_id) REFERENCES public.pets(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.notifications
    ADD CONSTRAINT notifications_appointment_id_fkey FOREIGN KEY (appointment_id) REFERENCES public.appointments(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.notifications
    ADD CONSTRAINT notifications_clinic_id_fkey FOREIGN KEY (clinic_id) REFERENCES public.vet_clinics(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.notifications
    ADD CONSTRAINT notifications_medical_record_id_fkey FOREIGN KEY (medical_record_id) REFERENCES public.pet_medical_records(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.password_reset_tokens
    ADD CONSTRAINT password_reset_tokens_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.pet_medical_records
    ADD CONSTRAINT pet_medical_records_appointment_id_fkey FOREIGN KEY (appointment_id) REFERENCES public.appointments(id) ON DELETE SET NULL;

ALTER TABLE ONLY public.pet_medical_records
    ADD CONSTRAINT pet_medical_records_clinic_id_fkey FOREIGN KEY (clinic_id) REFERENCES public.vet_clinics(id) ON DELETE SET NULL;

ALTER TABLE ONLY public.pet_medical_records
    ADD CONSTRAINT pet_medical_records_doctor_profile_id_fkey FOREIGN KEY (doctor_profile_id) REFERENCES public.doctor_profiles(id) ON DELETE SET NULL;

ALTER TABLE ONLY public.pets
    ADD CONSTRAINT pets_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE SET NULL;

ALTER TABLE ONLY public.post_bookmarks
    ADD CONSTRAINT post_bookmarks_post_id_fkey FOREIGN KEY (post_id) REFERENCES public.posts(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.post_bookmarks
    ADD CONSTRAINT post_bookmarks_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.post_upvotes
    ADD CONSTRAINT post_upvotes_post_id_fkey FOREIGN KEY (post_id) REFERENCES public.posts(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.post_upvotes
    ADD CONSTRAINT post_upvotes_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.posts
    ADD CONSTRAINT posts_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY public.refresh_tokens
    ADD CONSTRAINT refresh_tokens_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.replies
    ADD CONSTRAINT replies_post_id_fkey FOREIGN KEY (post_id) REFERENCES public.posts(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.replies
    ADD CONSTRAINT replies_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY public.reports
    ADD CONSTRAINT reports_handled_by_user_id_fkey FOREIGN KEY (handled_by_user_id) REFERENCES public.users(id) ON DELETE SET NULL;

ALTER TABLE ONLY public.reports
    ADD CONSTRAINT reports_reported_by_user_id_fkey FOREIGN KEY (reported_by_user_id) REFERENCES public.users(id) ON DELETE SET NULL;

ALTER TABLE ONLY public.transactions
    ADD CONSTRAINT transactions_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE SET NULL;

ALTER TABLE ONLY public.user_oauth_providers
    ADD CONSTRAINT user_oauth_providers_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.vet_clinics
    ADD CONSTRAINT vet_clinics_lead_doctor_id_fkey FOREIGN KEY (lead_doctor_id) REFERENCES public.doctor_profiles(id) ON DELETE RESTRICT;

ALTER TABLE ONLY public.vet_clinics
    ADD CONSTRAINT vet_clinics_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE SET NULL;

ALTER TABLE ONLY public.vet_reviews
    ADD CONSTRAINT vet_reviews_appointment_id_fkey FOREIGN KEY (appointment_id) REFERENCES public.appointments(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.vet_reviews
    ADD CONSTRAINT vet_reviews_clinic_id_fkey FOREIGN KEY (clinic_id) REFERENCES public.vet_clinics(id) ON DELETE CASCADE;

ALTER TABLE ONLY public.vet_reviews
    ADD CONSTRAINT vet_reviews_doctor_profile_id_fkey FOREIGN KEY (doctor_profile_id) REFERENCES public.doctor_profiles(id) ON DELETE SET NULL;

ALTER TABLE ONLY public.vet_reviews
    ADD CONSTRAINT vet_reviews_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;
