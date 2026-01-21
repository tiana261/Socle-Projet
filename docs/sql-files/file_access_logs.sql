CREATE TABLE file_access_logs (
    log_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    file_id UUID NOT NULL REFERENCES document_files(file_id),
    user_id UUID NOT NULL REFERENCES users(user_id),
    
    -- Type d'accès
    access_type VARCHAR(20) NOT NULL 
        CHECK (access_type IN ('download', 'upload', 'view', 'edit', 'delete')),
    access_details JSONB DEFAULT '{}',
    
    -- Contexte
    ip_address INET,
    user_agent TEXT,
    device_info JSONB,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Index
    INDEX idx_access_file (file_id, created_at DESC),
    INDEX idx_access_user (user_id, created_at DESC),
    INDEX idx_access_type (access_type)
);