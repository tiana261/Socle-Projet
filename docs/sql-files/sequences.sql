CREATE TABLE sequences (
    sq_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sq_next_value INTEGER NOT NULL,
    sq_prefix TEXT UNIQUE NOT NULL,
    sq_dt_id UUID NULL REFERENCES document_types(doc_type_id),

    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index to support lookups and filtering
CREATE INDEX IF NOT EXISTS idx_sequences_doc_type_prefix ON sequences(sq_dt_id, sq_prefix);
