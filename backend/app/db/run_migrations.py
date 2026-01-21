import os
import sys
import logging
from pathlib import Path
from sqlalchemy import create_engine, text
from dotenv import load_dotenv

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="[%(asctime)s] [%(levelname)s] %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S"
)
logger = logging.getLogger(__name__)

# Load environment variables from .env file
load_dotenv()

def run_migration(db_url, migration_file):
    """Run a single SQL migration file against the database"""
    try:
        # Create SQLAlchemy engine
        engine = create_engine(db_url)
        
        # Read the migration file
        with open(migration_file, 'r') as f:
            sql_script = f.read()
        
        # Connect to the database and execute the script
        with engine.connect() as conn:
            logger.info(f"Executing migration: {os.path.basename(migration_file)}")
            conn.execute(text(sql_script))
            conn.commit()
            logger.info(f"Migration completed successfully: {os.path.basename(migration_file)}")
        
        return True
    except Exception as e:
        logger.error(f"Error executing migration {os.path.basename(migration_file)}: {str(e)}")
        return False

def run_all_migrations(db_url, migrations_dir):
    """Run all SQL migration files in the specified directory"""
    success_count = 0
    failed_count = 0
    
    # Get all SQL files in the migrations directory
    migration_files = sorted(list(Path(migrations_dir).glob("*.sql")))
    
    if not migration_files:
        logger.info(f"No migration files found in {migrations_dir}")
        return
    
    logger.info(f"Found {len(migration_files)} migration files to execute")
    
    # Execute each migration file
    for migration_file in migration_files:
        if run_migration(db_url, migration_file):
            success_count += 1
        else:
            failed_count += 1
    
    logger.info(f"Migration summary: {success_count} succeeded, {failed_count} failed")

if __name__ == "__main__":
    # Get database URL from environment variables or use the default EDMS connection
    db_host = os.getenv("EDMS_DB_HOST", "mssql")
    db_port = os.getenv("EDMS_DB_PORT", "1433")
    db_name = os.getenv("EDMS_DB_NAME", "EDMS")
    db_user = os.getenv("EDMS_DB_USER", "sa")
    db_pass = os.getenv("EDMS_DB_PASSWORD", "YourStrong!Passw0rd")
    
    # Construct the database URL
    db_url = f"mssql+pyodbc://{db_user}:{db_pass}@{db_host}:{db_port}/{db_name}?driver=ODBC+Driver+17+for+SQL+Server"
    
    logger.info(f"Using database connection: {db_host}:{db_port}/{db_name}")
    
    # Fallback to DATABASE_URL if explicitly set
    if os.getenv("DATABASE_URL"):
        db_url = os.getenv("DATABASE_URL")
        logger.info("Using DATABASE_URL from environment variable")
    
    # Get migrations directory
    migrations_dir = os.path.dirname(os.path.abspath(__file__)) + "/migrations"
    
    # Run all migrations
    run_all_migrations(db_url, migrations_dir)
