CREATE TABLE activities (
    act_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    act_name TEXT UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Optional: index to speed up name search (UNIQUE already creates one)
-- CREATE INDEX IF NOT EXISTS idx_activities_name ON activities(ay_name);
