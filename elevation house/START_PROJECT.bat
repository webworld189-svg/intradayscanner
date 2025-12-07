@echo off
echo ========================================
echo   House Plan Generator - Starting...
echo ========================================
echo.

cd /d "c:\xampp\htdocs\elevation house"

echo Checking dependencies...
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    echo.
)

echo Starting development server...
echo.
echo Server will be available at: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo.

call npm run dev

pause

