CREATE TABLE users (
    user_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Identification
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    
    -- Informations personnelles
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    display_name VARCHAR(200) GENERATED ALWAYS AS (
        COALESCE(first_name || ' ' || last_name, username)
    ) STORED,
    
    -- Contact
    phone_number VARCHAR(50),
    department VARCHAR(200),
    job_title VARCHAR(200),
    
    -- Intégration Microsoft/AD
    azure_ad_id VARCHAR(255) UNIQUE,
    microsoft_graph_id VARCHAR(255),
    employee_id VARCHAR(100),
    
    -- État du compte
    is_active BOOLEAN DEFAULT TRUE,
    is_verified BOOLEAN DEFAULT FALSE,
    is_superuser BOOLEAN DEFAULT FALSE,
    must_change_password BOOLEAN DEFAULT FALSE,
    
    -- Sécurité
    mfa_enabled BOOLEAN DEFAULT FALSE,
    mfa_secret VARCHAR(100),
    failed_login_attempts INTEGER DEFAULT 0,
    locked_until TIMESTAMP WITH TIME ZONE,
    
    -- Sessions
    last_login_at TIMESTAMP WITH TIME ZONE,
    last_login_ip INET,
    last_password_change TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Métadonnées
    profile_picture_url TEXT,
    preferred_language VARCHAR(10) DEFAULT 'fr',
    timezone VARCHAR(50) DEFAULT 'Europe/Paris',
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP WITH TIME ZONE,
    
    -- Index
    INDEX idx_user_email (email),
    INDEX idx_user_azure_ad (azure_ad_id),
    INDEX idx_user_active (is_active),
    INDEX idx_user_department (department),
    INDEX idx_user_username (username)
);