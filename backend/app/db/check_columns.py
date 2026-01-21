import os
import sys
from sqlalchemy import create_engine, text

# Add the parent directory to sys.path
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

from app.core.config import settings

def check_columns():
    """Check column names in the eDMS_UsersList and eDMS_Capa_Process tables."""
    try:
        print(f"Using database URL: {settings.DATABASE_URL}")
        engine = create_engine(settings.DATABASE_URL)
        with engine.connect() as conn:
            # Check eDMS_UsersList table
            print("\n=== Checking eDMS_UsersList table ===")
            try:
                # Check if table exists
                table_exists = conn.execute(text("SELECT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'eDMS_UsersList')")).scalar()
                print(f"eDMS_UsersList table exists: {table_exists}")
                
                if table_exists:
                    # Get column names
                    result = conn.execute(text("SELECT column_name FROM information_schema.columns WHERE table_name = 'eDMS_UsersList'"))
                    print("Column names in eDMS_UsersList table:")
                    columns = [row[0] for row in result]
                    for col in columns:
                        print(f"- {col}")
                    
                    # Get a sample row
                    if columns:
                        sample = conn.execute(text("SELECT * FROM \"eDMS_UsersList\" LIMIT 1"))
                        row = sample.fetchone()
                        if row:
                            print("\nSample data:")
                            for i, col in enumerate(columns):
                                print(f"{col}: {row[i]}")
                        else:
                            print("No data found in eDMS_UsersList table")
            except Exception as e:
                print(f"Error checking eDMS_UsersList: {e}")
            
            # Check eDMS_Capa_Process table
            print("\n=== Checking eDMS_Capa_Process table ===")
            try:
                # Check if table exists
                table_exists = conn.execute(text("SELECT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'eDMS_Capa_Process')")).scalar()
                print(f"eDMS_Capa_Process table exists: {table_exists}")
                
                if table_exists:
                    # Get column names
                    result = conn.execute(text("SELECT column_name FROM information_schema.columns WHERE table_name = 'eDMS_Capa_Process'"))
                    print("Column names in eDMS_Capa_Process table:")
                    columns = [row[0] for row in result]
                    for col in columns:
                        print(f"- {col}")
                    
                    # Get a sample row
                    if columns:
                        sample = conn.execute(text("SELECT * FROM \"eDMS_Capa_Process\" LIMIT 1"))
                        row = sample.fetchone()
                        if row:
                            print("\nSample data:")
                            for i, col in enumerate(columns):
                                print(f"{col}: {row[i]}")
                        else:
                            print("No data found in eDMS_Capa_Process table")
            except Exception as e:
                print(f"Error checking eDMS_Capa_Process: {e}")
    except Exception as e:
        print(f"Error connecting to database: {e}")

if __name__ == "__main__":
    check_columns()
