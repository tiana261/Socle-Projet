from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.main import app
from app.api.deps import get_db
from app import crud
from app.schemas.edms_draftcoauthors import EDMSDraftCoauthorsCreate

client = TestClient(app)

def test_create_edms_draftcoauthor(db: Session):
    """Test creating a new draft coauthor."""
    coauthor_data = {
        "DocumentID": 1,
        "UserID": 1,
        "UserDisplayName": "Test User",
        "SortOrder": 1,
        "Status": "Active",
        "MetaCoauthorDate": "2023-01-01T00:00:00"
    }
    
    response = client.post(
        "/edms-draftcoauthors/",
        json=coauthor_data,
    )
    
    assert response.status_code == 200
    content = response.json()
    assert content["DocumentID"] == coauthor_data["DocumentID"]
    assert content["UserID"] == coauthor_data["UserID"]
    assert content["UserDisplayName"] == coauthor_data["UserDisplayName"]
    assert "ID" in content
    
    # Clean up
    crud.edms_draftcoauthors.remove(db=db, id=content["ID"])

def test_read_edms_draftcoauthors():
    """Test reading all draft coauthors."""
    response = client.get("/edms-draftcoauthors/")
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_read_edms_draftcoauthor_by_document(db: Session):
    """Test reading draft coauthors by document ID."""
    # Create a test coauthor
    coauthor_in = EDMSDraftCoauthorsCreate(
        DocumentID=2,
        UserID=2,
        UserDisplayName="Test User 2",
        SortOrder=1,
        Status="Active",
        MetaCoauthorDate="2023-01-01T00:00:00"
    )
    coauthor = crud.edms_draftcoauthors.create_with_document(db=db, obj_in=coauthor_in)
    
    response = client.get(f"/edms-draftcoauthors/document/{coauthor.DocumentID}")
    assert response.status_code == 200
    content = response.json()
    assert isinstance(content, list)
    assert len(content) >= 1
    
    # Clean up
    crud.edms_draftcoauthors.remove(db=db, id=coauthor.ID)

def test_update_edms_draftcoauthor(db: Session):
    """Test updating a draft coauthor."""
    # Create a test coauthor
    coauthor_in = EDMSDraftCoauthorsCreate(
        DocumentID=3,
        UserID=3,
        UserDisplayName="Test User 3",
        SortOrder=1,
        Status="Active",
        MetaCoauthorDate="2023-01-01T00:00:00"
    )
    coauthor = crud.edms_draftcoauthors.create_with_document(db=db, obj_in=coauthor_in)
    
    update_data = {
        "UserDisplayName": "Updated User",
        "Status": "Inactive"
    }
    
    response = client.put(
        f"/edms-draftcoauthors/{coauthor.ID}",
        json=update_data,
    )
    
    assert response.status_code == 200
    content = response.json()
    assert content["UserDisplayName"] == update_data["UserDisplayName"]
    assert content["Status"] == update_data["Status"]
    
    # Clean up
    crud.edms_draftcoauthors.remove(db=db, id=coauthor.ID)

def test_delete_edms_draftcoauthor(db: Session):
    """Test deleting a draft coauthor."""
    # Create a test coauthor
    coauthor_in = EDMSDraftCoauthorsCreate(
        DocumentID=4,
        UserID=4,
        UserDisplayName="Test User 4",
        SortOrder=1,
        Status="Active",
        MetaCoauthorDate="2023-01-01T00:00:00"
    )
    coauthor = crud.edms_draftcoauthors.create_with_document(db=db, obj_in=coauthor_in)
    
    response = client.delete(f"/edms-draftcoauthors/{coauthor.ID}")
    
    assert response.status_code == 200
    content = response.json()
    assert content["ID"] == coauthor.ID
    
    # Verify it's deleted
    response = client.get(f"/edms-draftcoauthors/{coauthor.ID}")
    assert response.status_code == 404
