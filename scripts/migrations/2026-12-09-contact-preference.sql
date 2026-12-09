-- Existing submissions keep an unknown preference; new submissions require a choice.
ALTER TABLE submissions ADD COLUMN IF NOT EXISTS contact_preference text CHECK(contact_preference IN ('call','text','email'));
