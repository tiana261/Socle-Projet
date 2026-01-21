"""
Script to create activity tables in the EDMS database
"""
import logging
from sqlalchemy import create_engine, text
from app.core.config import settings

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def create_activity_tables():
    """Create the activity tables in the database if they don't exist."""
    try:
        # Create database connection
        engine = create_engine(settings.SQLALCHEMY_DATABASE_URI)
        conn = engine.connect()
        
        # Check if activity table exists
        check_activity_table_query = text("""
            SELECT EXISTS (
                SELECT FROM information_schema.tables 
                WHERE table_schema = 'public' 
                AND table_name = 'edms_activitytable'
            )
        """)
        activity_table_exists = conn.execute(check_activity_table_query).scalar()
        logger.info(f"Activity table exists: {activity_table_exists}")
        
        # Create activity table if it doesn't exist
        if not activity_table_exists:
            logger.info("Creating activity table...")
            create_activity_table_query = text("""
                CREATE TABLE IF NOT EXISTS edms_activitytable (
                    id SERIAL PRIMARY KEY,
                    activity_name VARCHAR(255) NOT NULL,
                    activity_owner_id VARCHAR(255),
                    activity_owners TEXT
                )
            """)
            conn.execute(create_activity_table_query)
            conn.commit()
            logger.info("Activity table created successfully")
        
        # Check if junction table exists
        check_junction_table_query = text("""
            SELECT EXISTS (
                SELECT FROM information_schema.tables 
                WHERE table_schema = 'public' 
                AND table_name = 'edms_activity_owners'
            )
        """)
        junction_table_exists = conn.execute(check_junction_table_query).scalar()
        logger.info(f"Junction table exists: {junction_table_exists}")
        
        # Create junction table if it doesn't exist
        if not junction_table_exists:
            logger.info("Creating activity owners junction table...")
            create_junction_table_query = text("""
                CREATE TABLE IF NOT EXISTS edms_activity_owners (
                    id SERIAL PRIMARY KEY,
                    activity_id INTEGER NOT NULL,
                    owner_id VARCHAR(255) NOT NULL,
                    created TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                    created_by VARCHAR(255),
                    CONSTRAINT ux_edms_activity_owners_activity_owner UNIQUE (activity_id, owner_id)
                )
            """)
            conn.execute(create_junction_table_query)
            conn.commit()
            logger.info("Junction table created successfully")
        
        # Close connection
        conn.close()
        
        return {
            "success": True,
            "activity_table_exists": activity_table_exists,
            "junction_table_exists": junction_table_exists
        }
    
    except Exception as e:
        logger.error(f"Error creating tables: {str(e)}")
        return {
            "success": False,
            "error": str(e)
        }

if __name__ == "__main__":
    result = create_activity_tables()
    print(result)
