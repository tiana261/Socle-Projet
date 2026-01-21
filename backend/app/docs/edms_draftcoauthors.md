# eDMS_DraftCoauthors Integration Documentation

## Overview

The `eDMS_DraftCoauthors` table is designed to store information about co-authors associated with document drafts in the EDMS system. This integration provides a complete backend implementation including database schema, SQLAlchemy models, Pydantic schemas, CRUD operations, and REST API endpoints.

## Database Schema

The `eDMS_DraftCoauthors` table has the following structure:

```sql
CREATE TABLE IF NOT EXISTS "eDMS_DraftCoauthors" (
    "ID" SERIAL PRIMARY KEY,
    "DocumentID" INTEGER NOT NULL,
    "UserID" INTEGER,
    "UserDisplayName" VARCHAR(255),
    "SortOrder" INTEGER,
    "Status" VARCHAR(50),
    "MetaCoauthorDate" TIMESTAMP
);
```

## SQLAlchemy Model

The SQLAlchemy model for `eDMS_DraftCoauthors` is defined in `app/models/edms_draftcoauthors.py`:

```python
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship

from app.db.base_class import Base

class EDMSDraftCoauthors(Base):
    __tablename__ = "eDMS_DraftCoauthors"

    ID = Column(Integer, primary_key=True, index=True)
    DocumentID = Column(Integer, nullable=False)
    UserID = Column(Integer, nullable=True)
    UserDisplayName = Column(String, nullable=True)
    SortOrder = Column(Integer, nullable=True)
    Status = Column(String, nullable=True)
    MetaCoauthorDate = Column(DateTime, nullable=True)
```

## Pydantic Schemas

The Pydantic schemas for `eDMS_DraftCoauthors` are defined in `app/schemas/edms_draftcoauthors.py`:

- `EDMSDraftCoauthorsBase`: Base schema with common attributes
- `EDMSDraftCoauthorsCreate`: Schema for creating new records
- `EDMSDraftCoauthorsUpdate`: Schema for updating existing records
- `EDMSDraftCoauthorsInDBBase`: Schema for records in the database
- `EDMSDraftCoauthors`: Complete schema for API responses

## CRUD Operations

CRUD operations for `eDMS_DraftCoauthors` are implemented in `app/crud/crud_edms_draftcoauthors.py`:

- `get`: Retrieve a single record by ID
- `get_multi`: Retrieve multiple records with pagination
- `get_by_document`: Retrieve all co-authors for a specific document
- `create`: Create a new record
- `create_with_document`: Create a new record with document association
- `update`: Update an existing record
- `remove`: Delete a record

## API Endpoints

API endpoints for `eDMS_DraftCoauthors` are defined in `app/api/endpoints/edms_draftcoauthors.py` and mounted at `/edms-draftcoauthors`:

- `GET /edms-draftcoauthors/`: List all draft co-authors
- `POST /edms-draftcoauthors/`: Create a new draft co-author
- `GET /edms-draftcoauthors/{id}`: Get a specific draft co-author by ID
- `PUT /edms-draftcoauthors/{id}`: Update a draft co-author
- `DELETE /edms-draftcoauthors/{id}`: Delete a draft co-author
- `GET /edms-draftcoauthors/document/{document_id}`: Get all co-authors for a specific document

## Migration

A migration script is provided in `app/db/migrations/create_edms_draftcoauthors_table.py` to create the `eDMS_DraftCoauthors` table in the database. The script can be run directly to create the table if it doesn't exist.

## Testing

Tests for the `eDMS_DraftCoauthors` API endpoints are implemented in `app/tests/api/test_edms_draftcoauthors.py`. These tests cover:

- Creating a new draft co-author
- Reading all draft co-authors
- Reading draft co-authors by document ID
- Updating a draft co-author
- Deleting a draft co-author

## Usage Examples

### Creating a new draft co-author

```python
import requests

response = requests.post(
    "http://localhost:8000/edms-draftcoauthors/",
    json={
        "DocumentID": 1,
        "UserID": 1,
        "UserDisplayName": "John Doe",
        "SortOrder": 1,
        "Status": "Active",
        "MetaCoauthorDate": "2023-01-01T00:00:00"
    }
)

print(response.json())
```

### Getting co-authors for a document

```python
import requests

document_id = 1
response = requests.get(f"http://localhost:8000/edms-draftcoauthors/document/{document_id}")

print(response.json())
```

## Integration with Frontend

The backend endpoints can be integrated with the frontend by making API calls to the provided endpoints. For example, to display co-authors for a document in a React component:

```jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DocumentCoauthors = ({ documentId }) => {
  const [coauthors, setCoauthors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCoauthors = async () => {
      try {
        const response = await axios.get(`/edms-draftcoauthors/document/${documentId}`);
        setCoauthors(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching co-authors:', error);
        setLoading(false);
      }
    };

    fetchCoauthors();
  }, [documentId]);

  if (loading) return <div>Loading co-authors...</div>;

  return (
    <div className="coauthors-list">
      <h3>Co-authors</h3>
      {coauthors.length === 0 ? (
        <p>No co-authors for this document</p>
      ) : (
        <ul>
          {coauthors.map((coauthor) => (
            <li key={coauthor.ID}>
              {coauthor.UserDisplayName} - {coauthor.Status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DocumentCoauthors;
```
