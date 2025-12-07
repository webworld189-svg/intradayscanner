@echo off
echo ========================================
echo   Starting Development Server
echo ========================================
echo.

cd /d "%~dp0"

echo Starting server at http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo.

call npm run dev

pause

