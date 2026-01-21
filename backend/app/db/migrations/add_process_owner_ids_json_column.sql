-- Migration script to add ProcessOwnerIdsJson column to eDMS_Capa_Process table
-- This column will store a JSON array of process owner IDs for multiple owners support

-- First check if the column already exists
IF NOT EXISTS (
    SELECT 1 
    FROM information_schema.columns 
    WHERE table_name = 'eDMS_Capa_Process' 
    AND column_name = 'ProcessOwnerIdsJson'
)
BEGIN
    -- Add the new column for storing multiple process owner IDs as JSON
    ALTER TABLE "eDMS_Capa_Process"
    ADD "ProcessOwnerIdsJson" NVARCHAR(MAX) NULL;
    
    PRINT 'Added ProcessOwnerIdsJson column to eDMS_Capa_Process table';
    
    -- Update the new column with JSON arrays based on existing process owner IDs
    -- For each row, create a JSON array with the single process owner ID
    UPDATE "eDMS_Capa_Process"
    SET "ProcessOwnerIdsJson" = '[' + CAST("Process owner" AS NVARCHAR(50)) + ']'
    WHERE "Process owner" IS NOT NULL;
    
    PRINT 'Initialized ProcessOwnerIdsJson column with existing process owner IDs';
END
ELSE
BEGIN
    PRINT 'ProcessOwnerIdsJson column already exists in eDMS_Capa_Process table';
END
