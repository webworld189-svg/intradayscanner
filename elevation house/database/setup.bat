@echo off
REM Database Setup Script for Windows
REM Run this to set up the database quickly

echo Setting up House Plan Generator Database...

REM Check if MySQL is in PATH
where mysql >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo MySQL is not found in PATH. Please add MySQL to your PATH or use full path.
    pause
    exit /b 1
)

REM Get database credentials
set /p DB_USER="Enter MySQL username (default: root): "
if "%DB_USER%"=="" set DB_USER=root

set /p DB_PASSWORD="Enter MySQL password: "

set /p DB_NAME="Enter database name (default: house_plan_generator): "
if "%DB_NAME%"=="" set DB_NAME=house_plan_generator

REM Create database
echo Creating database...
mysql -u %DB_USER% -p%DB_PASSWORD% -e "CREATE DATABASE IF NOT EXISTS %DB_NAME% CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;" 2>nul

if %ERRORLEVEL% EQU 0 (
    echo Database created successfully!
) else (
    echo Failed to create database. Please check your credentials.
    pause
    exit /b 1
)

REM Import schema
echo Importing schema...
mysql -u %DB_USER% -p%DB_PASSWORD% %DB_NAME% < schema.sql

if %ERRORLEVEL% EQU 0 (
    echo Schema imported successfully!
) else (
    echo Failed to import schema.
    pause
    exit /b 1
)

REM Ask to seed data
set /p SEED_DATA="Do you want to import sample data? (y/n): "
if /i "%SEED_DATA%"=="y" (
    echo Importing sample data...
    mysql -u %DB_USER% -p%DB_PASSWORD% %DB_NAME% < seed.sql
    
    if %ERRORLEVEL% EQU 0 (
        echo Sample data imported successfully!
    ) else (
        echo Failed to import sample data.
    )
)

echo.
echo Database setup completed!
echo.
echo Database: %DB_NAME%
echo Username: %DB_USER%
echo.
echo Add these to your .env.local file:
echo DB_HOST=localhost
echo DB_USER=%DB_USER%
echo DB_PASSWORD=your_password
echo DB_NAME=%DB_NAME%
echo.
pause

