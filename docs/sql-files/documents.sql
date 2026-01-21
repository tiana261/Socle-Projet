CREATE TABLE documents (
    -- Identifiants
    doc_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    doc_document_root_id VARCHAR(100) NOT NULL, -- Ex: "SOP-014"
    doc_version_number INTEGER NOT NULL,
    doc_code VARCHAR(50) GENERATED ALWAYS AS (doc_document_root_id || '-v' || doc_version_number) STORED, -- Ex: "SOP-014-v3"
    
    -- Informations générales
    doc_name VARCHAR(500) NOT NULL,
    doc_type_id UUID NOT NULL REFERENCES document_types(doc_type_id),
    
    -- État du cycle de vie (DRAFT/PUBLISHED/EXPIRED)
    doc_lifecycle_state VARCHAR(20) NOT NULL 
        CHECK (doc_lifecycle_state IN ('DRAFT', 'PUBLISHED', 'EXPIRED', 'ARCHIVED')),
    
    -- Statut du workflow (différent du cycle de vie)
    doc_workflow_status VARCHAR(50) DEFAULT 'draft' 
        CHECK (doc_workflow_status IN ('draft', 'in_review', 'approved', 'rejected')),
    current_workflow_step_id UUID REFERENCES steps(step_id),
    
    -- Dates importantes
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    doc_created_by_user_id UUID REFERENCES users(user_id),
    published_at TIMESTAMP WITH TIME ZONE,
    doc_published_by_user_id UUID REFERENCES users(user_id),
    expired_at TIMESTAMP WITH TIME ZONE,
    doc_expired_by_user_id UUID REFERENCES users(user_id),
    
    -- Fichiers SharePoint (chemin de base)
    doc_sharepoint_folder_path VARCHAR(500), -- Ex: "DRAFT_FOLDER/SOP-014/v4"
    doc_sharepoint_site_id VARCHAR(100),
    
    -- Colonnes importées depuis les métadonnées (draft_metadata)
    doc_title text NOT NULL,
    doc_meta_document_code text,
    doc_meta_global_status text,
    doc_meta_effective_date timestamptz,
    doc_meta_expiration_date timestamptz,
    doc_file_names_id integer REFERENCES file_names(id),
    doc_meta_version integer,
    doc_meta_tamper_warning boolean,
    doc_meta_related_documents jsonb,
    doc_file_id integer,
    doc_meta_document_type_id integer REFERENCES document_types(id),
    doc_activity text[],
    doc_process text,
    doc_is_for_dhf boolean,
    doc_created_at timestamptz,
    doc_modified_at timestamptz,    
    doc_meta_description text,
    doc_meta_writting_at timestamptz,
    doc_old_id text,
    doc_meta_writer_date timestamptz,
    doc_adate_raw text,
    doc_revdate_raw text,
    doc_keywords text,

    -- Association document -> activity/process
    doc_act_id UUID REFERENCES activities(act_id),
    doc_pro_id UUID REFERENCES processes(pro_id),

    -- Contraintes
    UNIQUE(doc_document_root_id, doc_version_number),
    
    -- Index
    INDEX idx_document_root (doc_document_root_id),
    INDEX idx_lifecycle_state (doc_lifecycle_state),
    INDEX idx_workflow_status (doc_workflow_status)
);