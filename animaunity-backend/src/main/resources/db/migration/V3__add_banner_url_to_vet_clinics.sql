-- V3__add_banner_url_to_vet_clinics.sql
ALTER TABLE vet_clinics 
ADD COLUMN IF NOT EXISTS banner_url VARCHAR(2048);
