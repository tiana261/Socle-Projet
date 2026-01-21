import os
import sys
from sqlalchemy import create_engine, text, inspect
import logging

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# Add the parent directory to sys.path
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

from app.core.config import settings

def check_edms_userslist_table():
    """Check if the eDMS_UsersList table exists in the database and display its structure."""
    try:
        # Create SQLAlchemy engine
        engine = create_engine(settings.DATABASE_URL)
        
        # Get inspector
        inspector = inspect(engine)
        
        # Check if table exists
        table_exists = "eDMS_UsersList" in inspector.get_table_names()
        logger.info(f"Table eDMS_UsersList exists: {table_exists}")
        
        if table_exists:
            # Get columns
            columns = inspector.get_columns("eDMS_UsersList")
            logger.info("Table structure:")
            for column in columns:
                logger.info(f"  - {column['name']}: {column['type']}")
            
            # Check row count
            with engine.connect() as connection:
                result = connection.execute(text('SELECT COUNT(*) FROM "eDMS_UsersList"'))
                row_count = result.scalar()
                logger.info(f"Row count: {row_count}")
                
                # Show sample data if available
                if row_count > 0:
                    sample = connection.execute(text('SELECT * FROM "eDMS_UsersList" LIMIT 2'))
                    logger.info("Sample data:")
                    for row in sample:
                        logger.info(f"  - {dict(row)}")
        else:
            # List all tables in the database
            tables = inspector.get_table_names()
            logger.info("Available tables in the database:")
            for table in tables:
                logger.info(f"  - {table}")
            
            # Check if a similar table exists (case insensitive)
            similar_tables = [t for t in tables if t.lower() == "edms_userslist".lower()]
            if similar_tables:
                logger.info(f"Found similar table: {similar_tables[0]}")
        
        return table_exists
    except Exception as e:
        logger.error(f"Error checking eDMS_UsersList table: {e}")
        return False

if __name__ == "__main__":
    check_edms_userslist_table()
