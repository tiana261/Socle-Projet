CREATE TABLE audit_logs (
    audit_log_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Utilisateur
    user_id UUID REFERENCES users(user_id),
    user_ip INET,
    user_agent TEXT,
    
    -- Action
    action_type VARCHAR(50) NOT NULL,
    resource_type VARCHAR(50) NOT NULL,
    resource_id UUID,
    
    -- Détails
    action_details JSONB DEFAULT '{}',
    old_values JSONB,
    new_values JSONB,
    
    -- Statut
    status VARCHAR(20) DEFAULT 'SUCCESS' 
        CHECK (status IN ('SUCCESS', 'FAILURE', 'DENIED')),
    error_message TEXT,
    
    -- Métadonnées
    correlation_id VARCHAR(100),
    session_id VARCHAR(100),
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Index
    INDEX idx_audit_user (user_id, created_at),
    INDEX idx_audit_resource (resource_type, resource_id),
    INDEX idx_audit_date (created_at DESC),
    INDEX idx_audit_action (action_type)
);