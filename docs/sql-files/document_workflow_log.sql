CREATE TABLE document_workflow_log (
    log_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    doc_id UUID NOT NULL REFERENCES documents(doc_id) ON DELETE CASCADE,
    step_id UUID REFERENCES steps(step_id),
    action VARCHAR(50) NOT NULL, -- 'started', 'completed', 'rejected', 'restarted'
    performed_by_user_id UUID REFERENCES users(user_id),
    performed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    comments TEXT,
    metadata JSONB DEFAULT '{}'
);
