CREATE TABLE role_permissions (
    role_permission_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    role_id UUID NOT NULL REFERENCES roles(role_id) ON DELETE CASCADE,
    permission_id UUID NOT NULL REFERENCES permissions(permission_id) ON DELETE CASCADE,
    
    -- Conditions
    condition_expression JSONB,
    is_inherited BOOLEAN DEFAULT FALSE,
    
    -- Scope spécifique
    scope_id UUID,
    scope_type VARCHAR(50),
    
    -- Type d'autorisation
    grant_type VARCHAR(10) DEFAULT 'ALLOW' 
        CHECK (grant_type IN ('ALLOW', 'DENY')),
    
    -- Validité
    valid_from TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    valid_until TIMESTAMP WITH TIME ZONE,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_by_user_id UUID REFERENCES users(user_id),
    
    -- Contraintes
    UNIQUE(role_id, permission_id, scope_id),
    
    -- Index
    INDEX idx_role_permission (role_id, permission_id),
    INDEX idx_permission_role (permission_id, role_id),
    INDEX idx_role_permission_validity (valid_from, valid_until)
);