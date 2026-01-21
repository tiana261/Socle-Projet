CREATE TABLE document_version_links (
    link_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    parent_doc_id UUID NOT NULL REFERENCES documents(doc_id),
    child_doc_id UUID NOT NULL REFERENCES documents(doc_id),
    link_type VARCHAR(20) NOT NULL 
        CHECK (link_type IN ('supersedes', 'replaces', 'updates')),
    
    -- Quand la version enfant remplace la version parent
    UNIQUE(parent_doc_id, child_doc_id, link_type),
    
    -- Index
    INDEX idx_parent_child (parent_doc_id, child_doc_id)
);