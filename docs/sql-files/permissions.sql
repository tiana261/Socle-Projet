CREATE TABLE permissions (
    permission_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Identification
    permission_code VARCHAR(100) UNIQUE NOT NULL,
    permission_name VARCHAR(200) NOT NULL,
    permission_description TEXT,
    
    -- Catégorisation
    resource_type VARCHAR(50) NOT NULL,
    action_type VARCHAR(50) NOT NULL,
    category VARCHAR(50),
    
    -- Contraintes
    requires_ownership BOOLEAN DEFAULT FALSE,
    applies_to_all_resources BOOLEAN DEFAULT FALSE,
    
    -- Gestion
    is_system_permission BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Index
    INDEX idx_permission_code (permission_code),
    INDEX idx_resource_action (resource_type, action_type),
    INDEX idx_permission_category (category)
);