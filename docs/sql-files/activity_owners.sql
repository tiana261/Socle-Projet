CREATE TABLE activity_owners (
    ayo_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ayo_act_id UUID NOT NULL REFERENCES activities(act_id) ON DELETE CASCADE,
    ayo_us_id UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,

    UNIQUE (ayo_act_id, ayo_us_id)
);

CREATE INDEX IF NOT EXISTS idx_activity_owners_act ON activity_owners(ayo_act_id);
CREATE INDEX IF NOT EXISTS idx_activity_owners_user ON activity_owners(ayo_us_id);
