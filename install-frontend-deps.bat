@echo off
echo ========================================
echo Installing Frontend Dependencies in Docker
echo ========================================
echo.

echo Step 1: Checking if container is running...
docker ps | findstr edms_frontend
if %errorlevel% neq 0 (
    echo Container is not running. Starting it...
    docker-compose up -d frontend
    timeout /t 5
)

echo.
echo Step 2: Installing npm dependencies...
docker exec -it edms_frontend npm install

echo.
echo Step 3: Verifying installation...
docker exec -it edms_frontend npm list --depth=0 | findstr "@mui/material"

echo.
echo ========================================
echo Installation Complete!
echo ========================================
echo.
echo You can now access the AllComponents page at:
echo http://localhost:3000/all-components
echo.
pause
