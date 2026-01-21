CREATE TABLE sharepoint_folders (
    folder_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    folder_type VARCHAR(20) NOT NULL 
        CHECK (folder_type IN ('DRAFT', 'PUBLISHED', 'EXPIRED', 'ARCHIVED')),
    
    -- Configuration SharePoint
    sharepoint_folder_id VARCHAR(500) NOT NULL, -- ID SharePoint du dossier
    sharepoint_path VARCHAR(500) NOT NULL, -- Chemin complet
    sharepoint_site_url TEXT NOT NULL,
    
    -- Configuration de gestion
    retention_policy_days INTEGER, -- Combien de jours garder les fichiers
    auto_cleanup BOOLEAN DEFAULT FALSE,
    
    -- Index
    UNIQUE(folder_type)
);