CREATE TABLE workflows (
    wfl_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Identification
    wfl_name VARCHAR(200) NOT NULL,
    wfl_code VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    
    -- Configuration
    is_active BOOLEAN DEFAULT TRUE,
    is_template BOOLEAN DEFAULT FALSE,
    version INTEGER DEFAULT 1,
    
    -- Métadonnées
    requires_approval BOOLEAN DEFAULT TRUE,
    min_approvers INTEGER DEFAULT 1,
    max_duration_days INTEGER,
    
    -- SharePoint
    sharepoint_folder_template VARCHAR(500),
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_by_user_id UUID REFERENCES users(user_id),
    
    -- Index
    INDEX idx_workflow_code (wfl_code),
    INDEX idx_workflow_active (is_active)
);