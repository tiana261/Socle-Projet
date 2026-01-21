CREATE TABLE step_workflows (
    step_id UUID NOT NULL REFERENCES steps(step_id) ON DELETE CASCADE,
    wfl_id UUID NOT NULL REFERENCES workflows(wfl_id) ON DELETE CASCADE,
    
    -- Configuration
    step_order INTEGER NOT NULL DEFAULT 0,
    is_required BOOLEAN DEFAULT TRUE,
    auto_assign_to_creator BOOLEAN DEFAULT FALSE,
    default_due_days INTEGER,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Contraintes
    PRIMARY KEY (step_id, wfl_id),
    
    -- Index
    INDEX idx_workflow_steps (wfl_id, step_order)
);