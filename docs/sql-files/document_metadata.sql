CREATE TABLE document_metadata (
    metadata_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    doc_id UUID NOT NULL REFERENCES documents(doc_id) ON DELETE CASCADE,
    
    -- Clé-valeur
    metadata_key VARCHAR(100) NOT NULL,
    metadata_value TEXT,
    metadata_type VARCHAR(50) DEFAULT 'text' 
        CHECK (metadata_type IN ('text', 'number', 'date', 'boolean', 'json')),
    
    -- JSON pour données structurées
    metadata_json JSONB,
    
    -- Référence fichier
    file_reference_id UUID,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Contraintes
    UNIQUE(doc_id, metadata_key),
    
    -- Index
    INDEX idx_metadata_doc (doc_id),
    INDEX idx_metadata_key (metadata_key),
    INDEX idx_metadata_value (metadata_value),
    INDEX idx_metadata_json (metadata_json) USING gin
);