ALTER TABLE vet_clinics 
  ALTER COLUMN facilities TYPE text[] USING 
    CASE 
      WHEN facilities IS NULL OR facilities = '' THEN '{}'::text[]
      ELSE string_to_array(facilities, ',')
    END;
