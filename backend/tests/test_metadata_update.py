import unittest
from fastapi.testclient import TestClient
import json
import logging

from app.main import app
from app.api.deps import get_db
from sqlalchemy import text
from sqlalchemy.orm import Session

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

client = TestClient(app)

def setup_test_data(db: Session):
    """Create test metadata records for testing the update endpoints"""
    try:
        # Create test draft metadata
        draft_query = text("""
            INSERT INTO "eDMS_DraftMetadata" 
            ("ID", "MetaApprover", "MetaWriter", "MetaQAReviewer", "MetaReviewer", "Metacoauthors")
            VALUES 
            ('test-draft-1', '1001', '1002', '1003', '1004', '1005')
            ON CONFLICT ("ID") DO NOTHING
        """)
        db.execute(draft_query)
        
        # Create test expired metadata
        expired_query = text("""
            INSERT INTO "eDMS_ExpiredMetadata" 
            ("ID", "MetaApprover", "MetaWriter", "MetaQAReviewer", "MetaReviewer", "Metacoauthors")
            VALUES 
            ('test-expired-1', '1001', '1002', '1003', '1004', '1005')
            ON CONFLICT ("ID") DO NOTHING
        """)
        db.execute(expired_query)
        
        # Create test published metadata
        published_query = text("""
            INSERT INTO "eDMS_PublishedMetadata" 
            ("ID", "MetaApprover", "MetaWriter", "MetaQAReviewer", "MetaReviewer", "Metacoauthors")
            VALUES 
            ('test-published-1', '1001', '1002', '1003', '1004', '1005')
            ON CONFLICT ("ID") DO NOTHING
        """)
        db.execute(published_query)
        
        # Create junction tables if they don't exist
        with open("create_metadata_junction_tables.sql", "r") as f:
            sql_script = f.read()
        db.execute(text(sql_script))
        
        db.commit()
        logger.info("Test data setup completed successfully")
        return True
    except Exception as e:
        logger.error(f"Error setting up test data: {str(e)}")
        db.rollback()
        return False

def test_update_draft_metadata():
    """Test updating draft metadata with multiple users per role"""
    try:
        # Get a database session
        db = next(get_db())
        
        # Setup test data
        setup_result = setup_test_data(db)
        if not setup_result:
            logger.error("Failed to set up test data")
            return False
        
        # Test data
        test_data = {
            "id": "test-draft-1",
            "meta_approver_id": "1001",
            "meta_writer_id": "1002",
            "meta_qa_reviewer_id": "1003",
            "meta_reviewer_id": "1004",
            "metacoauthors_id": "1005",
            "meta_approver_ids": ["1001", "2001", "3001"],
            "meta_writer_ids": ["1002", "2002"],
            "meta_qa_reviewer_ids": ["1003", "2003"],
            "meta_reviewer_ids": ["1004", "2004"],
            "metacoauthors_ids": ["1005", "2005", "3005"]
        }
        
        # Make the request
        response = client.post("/api/metadata/update-draft-metadata", json=test_data)
        if response.status_code != 200:
            logger.error(f"Expected status code 200, got {response.status_code}")
            return False
        
        # Check the response
        data = response.json()
        if not data["success"]:
            logger.error(f"Expected success to be True, got {data['success']}")
            return False
            
        if data["metadata_id"] != "test-draft-1":
            logger.error(f"Expected metadata_id to be 'test-draft-1', got {data['metadata_id']}")
            return False
        
        # Verify the junction table entries
        verify_query = text("""
            SELECT COUNT(*) FROM edms_draft_metaapprovers WHERE metadata_id = 'test-draft-1'
        """)
        count = db.execute(verify_query).scalar()
        if count != 3:
            logger.error(f"Expected 3 meta approvers, got {count}")
            return False
        
        # Verify JSON column
        json_query = text("""
            SELECT "MetaApprovers" FROM "eDMS_DraftMetadata" WHERE "ID" = 'test-draft-1'
        """)
        json_data = db.execute(json_query).scalar()
        approvers = json.loads(json_data)
        if len(approvers) != 3:
            logger.error(f"Expected 3 meta approvers in JSON, got {len(approvers)}")
            return False
        
        logger.info("Draft metadata update test passed successfully")
        return True
    except Exception as e:
        logger.error(f"Error in test_update_draft_metadata: {str(e)}")
        return False

def test_update_expired_metadata():
    """Test updating expired metadata with multiple users per role"""
    try:
        # Get a database session
        db = next(get_db())
        
        # Test data
        test_data = {
            "id": "test-expired-1",
            "meta_approver_id": "1001",
            "meta_writer_id": "1002",
            "meta_qa_reviewer_id": "1003",
            "meta_reviewer_id": "1004",
            "metacoauthors_id": "1005",
            "meta_approver_ids": ["1001", "2001"],
            "meta_writer_ids": ["1002", "2002", "3002"],
            "meta_qa_reviewer_ids": ["1003"],
            "meta_reviewer_ids": ["1004", "2004", "3004", "4004"],
            "metacoauthors_ids": ["1005", "2005"]
        }
        
        # Make the request
        response = client.post("/api/metadata/update-expired-metadata", json=test_data)
        if response.status_code != 200:
            logger.error(f"Expected status code 200, got {response.status_code}")
            return False
        
        # Check the response
        data = response.json()
        if not data["success"]:
            logger.error(f"Expected success to be True, got {data['success']}")
            return False
            
        if data["metadata_id"] != "test-expired-1":
            logger.error(f"Expected metadata_id to be 'test-expired-1', got {data['metadata_id']}")
            return False
        
        # Verify the junction table entries for writers
        verify_query = text("""
            SELECT COUNT(*) FROM edms_expired_metawriters WHERE metadata_id = 'test-expired-1'
        """)
        count = db.execute(verify_query).scalar()
        if count != 3:
            logger.error(f"Expected 3 meta writers, got {count}")
            return False
        
        # Verify JSON column for reviewers
        json_query = text("""
            SELECT "MetaReviewers" FROM "eDMS_ExpiredMetadata" WHERE "ID" = 'test-expired-1'
        """)
        json_data = db.execute(json_query).scalar()
        reviewers = json.loads(json_data)
        if len(reviewers) != 4:
            logger.error(f"Expected 4 meta reviewers in JSON, got {len(reviewers)}")
            return False
        
        logger.info("Expired metadata update test passed successfully")
        return True
    except Exception as e:
        logger.error(f"Error in test_update_expired_metadata: {str(e)}")
        return False

def test_update_published_metadata():
    """Test updating published metadata with multiple users per role"""
    try:
        # Get a database session
        db = next(get_db())
        
        # Test data
        test_data = {
            "id": "test-published-1",
            "meta_approver_id": "1001",
            "meta_writer_id": "1002",
            "meta_qa_reviewer_id": "1003",
            "meta_reviewer_id": "1004",
            "metacoauthors_id": "1005",
            "meta_approver_ids": ["1001", "2001", "3001", "4001"],
            "meta_writer_ids": ["1002"],
            "meta_qa_reviewer_ids": ["1003", "2003", "3003"],
            "meta_reviewer_ids": ["1004"],
            "metacoauthors_ids": ["1005", "2005", "3005", "4005", "5005"]
        }
        
        # Make the request
        response = client.post("/api/metadata/update-published-metadata", json=test_data)
        if response.status_code != 200:
            logger.error(f"Expected status code 200, got {response.status_code}")
            return False
        
        # Check the response
        data = response.json()
        if not data["success"]:
            logger.error(f"Expected success to be True, got {data['success']}")
            return False
            
        if data["metadata_id"] != "test-published-1":
            logger.error(f"Expected metadata_id to be 'test-published-1', got {data['metadata_id']}")
            return False
        
        # Verify the junction table entries for QA reviewers
        verify_query = text("""
            SELECT COUNT(*) FROM edms_published_metaqareviewers WHERE metadata_id = 'test-published-1'
        """)
        count = db.execute(verify_query).scalar()
        if count != 3:
            logger.error(f"Expected 3 meta QA reviewers, got {count}")
            return False
        
        # Verify JSON column for coauthors
        json_query = text("""
            SELECT "Metacoauthors_list" FROM "eDMS_PublishedMetadata" WHERE "ID" = 'test-published-1'
        """)
        json_data = db.execute(json_query).scalar()
        coauthors = json.loads(json_data)
        if len(coauthors) != 5:
            logger.error(f"Expected 5 metacoauthors in JSON, got {len(coauthors)}")
            return False
        
        logger.info("Published metadata update test passed successfully")
        return True
    except Exception as e:
        logger.error(f"Error in test_update_published_metadata: {str(e)}")
        return False

if __name__ == "__main__":
    # This allows running the tests directly with python
    try:
        db = next(get_db())
        if not setup_test_data(db):
            print("Failed to set up test data")
            exit(1)
            
        draft_result = test_update_draft_metadata()
        expired_result = test_update_expired_metadata()
        published_result = test_update_published_metadata()
        
        if draft_result and expired_result and published_result:
            print("All tests passed successfully!")
            exit(0)
        else:
            print("Some tests failed. Check the logs for details.")
            exit(1)
    except Exception as e:
        print(f"Error running tests: {str(e)}")
        exit(1)
