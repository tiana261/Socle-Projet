CREATE TABLE roles (
    role_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Identification
    role_code VARCHAR(50) UNIQUE NOT NULL,
    role_name VARCHAR(100) NOT NULL,
    role_description TEXT,
    
    -- Hiérarchie
    parent_role_id UUID REFERENCES roles(role_id),
    role_level INTEGER DEFAULT 0,
    
    -- Portée
    is_system_role BOOLEAN DEFAULT FALSE,
    scope_type VARCHAR(20) DEFAULT 'GLOBAL' 
        CHECK (scope_type IN ('GLOBAL', 'DEPARTMENT', 'TEAM', 'PROJECT')),
    
    -- Gestion
    is_active BOOLEAN DEFAULT TRUE,
    is_default BOOLEAN DEFAULT FALSE,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_by_user_id UUID REFERENCES users(user_id),
    
    -- Index
    INDEX idx_role_code (role_code),
    INDEX idx_role_parent (parent_role_id),
    INDEX idx_role_scope (scope_type)
);