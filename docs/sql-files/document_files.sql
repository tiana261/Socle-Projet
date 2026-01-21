CREATE TABLE document_files (
    file_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    doc_id UUID NOT NULL REFERENCES documents(doc_id) ON DELETE CASCADE,
    
    -- Type de fichier
    file_category VARCHAR(20) NOT NULL 
        CHECK (file_category IN ('editable', 'pdf', 'template', 'attachment')),
    
    -- Détails SharePoint
    sharepoint_item_id VARCHAR(500) NOT NULL, -- ID unique SharePoint
    sharepoint_file_name VARCHAR(500) NOT NULL, -- Nom dans SharePoint
    sharepoint_web_url TEXT NOT NULL, -- URL d'accès web
    sharepoint_edit_url TEXT, -- URL d'édition Office Online (pour fichiers editables)
    sharepoint_download_url TEXT, -- URL de téléchargement
    
    -- Métadonnées du fichier
    original_file_name VARCHAR(500) NOT NULL,
    mime_type VARCHAR(100) NOT NULL,
    file_size BIGINT NOT NULL,
    file_hash VARCHAR(64), -- Pour détecter les modifications
    
    -- Information de gestion
    uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    uploaded_by_user_id UUID REFERENCES users(user_id),
    is_current BOOLEAN DEFAULT TRUE,
    
    -- Index
    UNIQUE(doc_id, file_category), -- Un seul fichier de chaque catégorie par version
    INDEX idx_sharepoint_id (sharepoint_item_id)
);