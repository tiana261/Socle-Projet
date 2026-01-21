CREATE TABLE document_types (
    doc_type_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Identification
    doc_type_code VARCHAR(50) UNIQUE NOT NULL,
    doc_type_name VARCHAR(200) NOT NULL,
    description TEXT,
    
    -- Workflow associé
    wfl_id UUID NOT NULL REFERENCES workflows(wfl_id),
    
    -- Configuration
    default_template_id UUID,
    requires_editable_file BOOLEAN DEFAULT TRUE,
    requires_pdf_file BOOLEAN DEFAULT TRUE,
    metadata_schema JSONB DEFAULT '{}',
    
    -- Cycle de vie
    default_expiry_days INTEGER,
    requires_versioning BOOLEAN DEFAULT TRUE,
    
    -- SharePoint
    sharepoint_root_folder VARCHAR(500),
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Index
    INDEX idx_doc_type_code (doc_type_code),
    INDEX idx_doc_type_workflow (wfl_id)
);