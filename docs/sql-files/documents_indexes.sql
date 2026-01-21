-- Indexes for filtering by activity and process
CREATE INDEX IF NOT EXISTS idx_documents_do_ay_id ON documents(do_act_id);
CREATE INDEX IF NOT EXISTS idx_documents_do_pr_id ON documents(do_pro_id);
