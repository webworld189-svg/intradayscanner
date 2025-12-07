@echo off
echo ========================================
echo   House Plan Generator - Quick Start
echo ========================================
echo.

cd /d "c:\xampp\htdocs\elevation house"

echo Current directory: %CD%
echo.

echo Step 1: Cleaning old files...
if exist "node_modules" (
    echo Deleting node_modules...
    rmdir /s /q "node_modules"
)
if exist "package-lock.json" (
    echo Deleting package-lock.json...
    del /q "package-lock.json"
)
echo.

echo Step 2: Clearing npm cache...
call npm cache clean --force
echo.

echo Step 3: Installing dependencies...
echo This will take 3-5 minutes, please wait...
echo.
call npm install

if errorlevel 1 (
    echo.
    echo Installation had errors. Trying with --legacy-peer-deps...
    call npm install --legacy-peer-deps
)

echo.
echo Step 4: Starting development server...
echo.
echo Server will be available at: http://localhost:3000
echo Press Ctrl+C to stop the server
echo.

call npm run dev

pause

