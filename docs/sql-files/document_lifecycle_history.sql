CREATE TABLE document_lifecycle_history (
    history_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    doc_id UUID NOT NULL REFERENCES documents(doc_id),
    
    -- Transition
    from_state VARCHAR(20) NOT NULL,
    to_state VARCHAR(20) NOT NULL,
    
    -- Raison et contexte
    transition_reason TEXT,
    triggered_by_user_id UUID REFERENCES users(user_id),
    triggered_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Actions SharePoint effectuées
    sharepoint_actions JSONB DEFAULT '{}', -- Stocke les actions comme {"moved_to": "PUBLISHED_FOLDER", "permissions_updated": true}
    
    -- Index
    INDEX idx_doc_transitions (doc_id, triggered_at DESC)
);