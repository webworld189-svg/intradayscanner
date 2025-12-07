@echo off
echo ========================================
echo   Clean Install - House Plan Generator
echo ========================================
echo.

cd /d "%~dp0"

echo Step 1: Deleting node_modules...
if exist "node_modules" (
    rmdir /s /q "node_modules"
    echo node_modules deleted!
) else (
    echo node_modules not found.
)
echo.

echo Step 2: Deleting package-lock.json...
if exist "package-lock.json" (
    del /q "package-lock.json"
    echo package-lock.json deleted!
) else (
    echo package-lock.json not found.
)
echo.

echo Step 3: Deleting .next folder...
if exist ".next" (
    rmdir /s /q ".next"
    echo .next folder deleted!
) else (
    echo .next folder not found.
)
echo.

echo Step 4: Clearing npm cache...
call npm cache clean --force
echo npm cache cleared!
echo.

echo Step 5: Installing dependencies...
echo This may take 3-5 minutes, please wait...
echo.
call npm install

if errorlevel 1 (
    echo.
    echo ERROR: Installation failed!
    echo Try running: npm install --legacy-peer-deps
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Installation Complete!
echo ========================================
echo.
echo Now run: npm run dev
echo.
pause

