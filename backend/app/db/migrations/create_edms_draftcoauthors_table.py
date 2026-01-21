import os
import sys
from sqlalchemy import create_engine, text
import logging

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# Add the parent directory to sys.path
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

from app.core.config import settings

def create_edms_draftcoauthors_table():
    """Create the eDMS_DraftCoauthors table in the database."""
    try:
        # Create SQLAlchemy engine
        engine = create_engine(settings.DATABASE_URL)
        
        # SQL statement to create the table
        create_table_sql = """
        CREATE TABLE IF NOT EXISTS "eDMS_DraftCoauthors" (
            "ID" SERIAL PRIMARY KEY,
            "DocumentID" INTEGER NOT NULL,
            "UserID" INTEGER,
            "UserDisplayName" VARCHAR(255),
            "SortOrder" INTEGER,
            "Status" VARCHAR(50),
            "MetaCoauthorDate" TIMESTAMP
        );
        """
        
        # Execute the SQL statement
        with engine.connect() as connection:
            connection.execute(text(create_table_sql))
            connection.commit()
        
        logger.info("eDMS_DraftCoauthors table created successfully")
        return True
    except Exception as e:
        logger.error(f"Error creating eDMS_DraftCoauthors table: {str(e)}")
        return False

def check_table_exists():
    """Check if the eDMS_DraftCoauthors table already exists."""
    try:
        # Create SQLAlchemy engine
        engine = create_engine(settings.DATABASE_URL)
        
        # SQL statement to check if table exists
        check_table_sql = """
        SELECT EXISTS (
            SELECT FROM information_schema.tables 
            WHERE table_name = 'eDMS_DraftCoauthors'
        );
        """
        
        # Execute the SQL statement
        with engine.connect() as connection:
            result = connection.execute(text(check_table_sql))
            exists = result.scalar()
        
        return exists
    except Exception as e:
        logger.error(f"Error checking if eDMS_DraftCoauthors table exists: {str(e)}")
        return False

if __name__ == "__main__":
    if check_table_exists():
        logger.info("eDMS_DraftCoauthors table already exists")
    else:
        if create_edms_draftcoauthors_table():
            logger.info("eDMS_DraftCoauthors table creation completed")
        else:
            logger.error("eDMS_DraftCoauthors table creation failed")
