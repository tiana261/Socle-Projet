CREATE TABLE notification_logs (
    notification_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Destinataire
    user_id UUID REFERENCES users(user_id),
    email VARCHAR(255),
    
    -- Contenu
    notification_type VARCHAR(50) NOT NULL,
    subject VARCHAR(500),
    content TEXT,
    metadata JSONB DEFAULT '{}',
    
    -- Statut
    status VARCHAR(20) DEFAULT 'PENDING' 
        CHECK (status IN ('PENDING', 'SENT', 'DELIVERED', 'FAILED', 'READ')),
    sent_at TIMESTAMP WITH TIME ZONE,
    read_at TIMESTAMP WITH TIME ZONE,
    error_message TEXT,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Index
    INDEX idx_notification_user (user_id, created_at DESC),
    INDEX idx_notification_status (status),
    INDEX idx_notification_type (notification_type)
);