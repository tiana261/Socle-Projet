CREATE TABLE processes (
    pro_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pro_name TEXT NOT NULL,
    pro_code TEXT UNIQUE,
    pro_active BOOLEAN DEFAULT TRUE,
    pro_owner_us_id UUID NULL REFERENCES users(user_id),

    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for common lookups
CREATE INDEX IF NOT EXISTS idx_processes_name ON processes(pr_name);
CREATE INDEX IF NOT EXISTS idx_processes_code ON processes(pr_code);
