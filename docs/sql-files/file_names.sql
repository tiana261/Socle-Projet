CREATE TABLE file_names (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    date TIMESTAMP WITH TIME ZONE,
    modified_at TIMESTAMP WITH TIME ZONE,
    id_index INTEGER,
    adate_raw TEXT,
    revdate_raw TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Optional index to speed up lookups by name
CREATE INDEX IF NOT EXISTS idx_file_names_name ON file_names(name);
