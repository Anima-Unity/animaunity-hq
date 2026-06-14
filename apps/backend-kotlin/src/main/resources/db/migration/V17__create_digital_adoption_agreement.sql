-- Tabel Utama Perjanjian Adopsi Digital (P-03)
CREATE TABLE adoption_agreements (
    id UUID PRIMARY KEY,
    adoption_request_id UUID NOT NULL,
    pet_id UUID NOT NULL,
    provider_id UUID NOT NULL, -- Pemilik asli (User/Shelter)
    adopter_id UUID NOT NULL,  -- Pengadopsi baru
    agreement_text TEXT NOT NULL,
    digital_signature VARCHAR(64) NOT NULL,
    status VARCHAR(20) NOT NULL, -- PENDING, SIGNED
    created_at TIMESTAMP WITH TIME ZONE NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL,
    CONSTRAINT fk_agreement_adoption_request FOREIGN KEY (adoption_request_id) REFERENCES adoption_requests(id),
    CONSTRAINT fk_agreement_pet FOREIGN KEY (pet_id) REFERENCES pets(id)
);

-- Tabel Audit untuk Hibernate Envers (Integritas Jalur Hukum Audit)
CREATE TABLE adoption_agreements_aud (
    id UUID NOT NULL,
    rev INTEGER NOT NULL,
    revtype SMALLINT,
    adoption_request_id UUID,
    pet_id UUID,
    provider_id UUID,
    adopter_id UUID,
    agreement_text TEXT,
    digital_signature VARCHAR(64),
    status VARCHAR(20),
    PRIMARY KEY (id, rev),
    CONSTRAINT fk_agreement_aud_revinfo FOREIGN KEY (rev) REFERENCES revinfo(rev)
);

-- Indexing untuk Kecepatan Audit Trail Sengketa
CREATE INDEX idx_agreement_signature ON adoption_agreements(digital_signature);
CREATE INDEX idx_agreement_adopter ON adoption_agreements(adopter_id);
