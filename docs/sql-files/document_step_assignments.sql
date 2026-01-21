CREATE TABLE document_step_assignments (
    assignment_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    doc_id UUID NOT NULL REFERENCES documents(doc_id) ON DELETE CASCADE,
    step_id UUID NOT NULL REFERENCES steps(step_id),
    user_id UUID NOT NULL REFERENCES users(user_id),
    
    -- Information d'assignation
    assigned_by_user_id UUID REFERENCES users(user_id),
    assigned_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    due_date TIMESTAMP WITH TIME ZONE,
    completed_at TIMESTAMP WITH TIME ZONE,
    
    -- Statut
    status VARCHAR(20) DEFAULT 'pending' 
        CHECK (status IN ('pending', 'in_progress', 'completed', 'rejected', 'cancelled', 'skipped')),
    
    -- Actions
    last_action VARCHAR(50),
    last_action_at TIMESTAMP WITH TIME ZONE,
    
    -- Commentaires
    comments TEXT,
    feedback TEXT,
    rating INTEGER CHECK (rating BETWEEN 1 AND 5),
    
    -- Suivi version
    document_version_when_assigned INTEGER,
    is_current_assignment BOOLEAN DEFAULT TRUE,
    
    -- Priorité
    priority INTEGER DEFAULT 1 CHECK (priority BETWEEN 1 AND 5),
    is_mandatory BOOLEAN DEFAULT TRUE,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Index
    INDEX idx_assignment_doc_step (doc_id, step_id),
    INDEX idx_assignment_user_status (user_id, status),
    INDEX idx_assignment_due_date (due_date),
    INDEX idx_assignment_completed (completed_at)
);