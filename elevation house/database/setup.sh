#!/bin/bash
# Database Setup Script
# Run this to set up the database quickly

echo "🚀 Setting up House Plan Generator Database..."

# Check if MySQL is installed
if ! command -v mysql &> /dev/null; then
    echo "❌ MySQL is not installed. Please install MySQL first."
    exit 1
fi

# Get database credentials
read -p "Enter MySQL username (default: root): " DB_USER
DB_USER=${DB_USER:-root}

read -sp "Enter MySQL password: " DB_PASSWORD
echo ""

read -p "Enter database name (default: house_plan_generator): " DB_NAME
DB_NAME=${DB_NAME:-house_plan_generator}

# Create database
echo "📦 Creating database..."
mysql -u "$DB_USER" -p"$DB_PASSWORD" -e "CREATE DATABASE IF NOT EXISTS $DB_NAME CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;" 2>/dev/null

if [ $? -eq 0 ]; then
    echo "✅ Database created successfully!"
else
    echo "❌ Failed to create database. Please check your credentials."
    exit 1
fi

# Import schema
echo "📋 Importing schema..."
mysql -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" < schema.sql

if [ $? -eq 0 ]; then
    echo "✅ Schema imported successfully!"
else
    echo "❌ Failed to import schema."
    exit 1
fi

# Ask to seed data
read -p "Do you want to import sample data? (y/n): " SEED_DATA
if [ "$SEED_DATA" = "y" ] || [ "$SEED_DATA" = "Y" ]; then
    echo "🌱 Importing sample data..."
    mysql -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" < seed.sql
    
    if [ $? -eq 0 ]; then
        echo "✅ Sample data imported successfully!"
    else
        echo "❌ Failed to import sample data."
    fi
fi

echo ""
echo "🎉 Database setup completed!"
echo ""
echo "Database: $DB_NAME"
echo "Username: $DB_USER"
echo ""
echo "Add these to your .env.local file:"
echo "DB_HOST=localhost"
echo "DB_USER=$DB_USER"
echo "DB_PASSWORD=your_password"
echo "DB_NAME=$DB_NAME"

