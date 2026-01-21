CREATE TABLE steps (
    step_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Identification
    step_code VARCHAR(50) UNIQUE NOT NULL,
    step_name VARCHAR(100) NOT NULL,
    description TEXT,
    
    -- Configuration
    step_order INTEGER DEFAULT 0,
    min_approvals INTEGER DEFAULT 1,
    max_duration_hours INTEGER,
    
    -- Permissions associées
    required_permission_code VARCHAR(100),
    can_edit_document BOOLEAN DEFAULT FALSE,
    can_download_pdf BOOLEAN DEFAULT TRUE,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Index
    INDEX idx_step_code (step_code)
);