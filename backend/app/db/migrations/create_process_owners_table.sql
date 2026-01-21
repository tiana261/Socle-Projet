-- Migration script to create a junction table for process owners
-- This allows storing multiple process owners per process in a normalized way

-- First check if the table already exists
IF NOT EXISTS (
    SELECT 1 
    FROM information_schema.tables 
    WHERE table_name = 'eDMS_Process_Owners'
)
BEGIN
    -- Create the junction table
    CREATE TABLE "eDMS_Process_Owners" (
        "ID" INT IDENTITY(1,1) PRIMARY KEY,
        "ProcessID" NVARCHAR(50) NOT NULL,
        "OwnerID" NVARCHAR(50) NOT NULL,
        "Created" DATETIME DEFAULT CURRENT_TIMESTAMP,
        "CreatedBy" NVARCHAR(100),
        "Modified" DATETIME DEFAULT CURRENT_TIMESTAMP,
        "ModifiedBy" NVARCHAR(100)
    );
    
    PRINT 'Created eDMS_Process_Owners junction table';
    
    -- Create an index on ProcessID for faster lookups
    CREATE INDEX "IX_eDMS_Process_Owners_ProcessID" ON "eDMS_Process_Owners" ("ProcessID");
    
    -- Create an index on OwnerID for faster lookups
    CREATE INDEX "IX_eDMS_Process_Owners_OwnerID" ON "eDMS_Process_Owners" ("OwnerID");
    
    -- Create a unique constraint to prevent duplicate process-owner pairs
    CREATE UNIQUE INDEX "UX_eDMS_Process_Owners_Process_Owner" 
    ON "eDMS_Process_Owners" ("ProcessID", "OwnerID");
    
    PRINT 'Created indexes and constraints on eDMS_Process_Owners table';
    
    -- Migrate existing data from eDMS_Capa_Process
    INSERT INTO "eDMS_Process_Owners" ("ProcessID", "OwnerID")
    SELECT "ID", "Process owner"
    FROM "eDMS_Capa_Process"
    WHERE "Process owner" IS NOT NULL;
    
    PRINT 'Migrated existing process owner relationships to the new table';
END
ELSE
BEGIN
    PRINT 'eDMS_Process_Owners table already exists';
END
