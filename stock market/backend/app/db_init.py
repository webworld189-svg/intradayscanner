"""
Database Initialization Script
Run this to create database file immediately
"""

from database import db
import os

def init_db():
    """Initialize database and verify it exists"""
    print("🔄 Initializing database...")
    
    # Database is already initialized in __init__
    # Just verify it exists
    if os.path.exists(db.db_path):
        file_size = os.path.getsize(db.db_path)
        print(f"✅ Database file created successfully!")
        print(f"📁 Location: {os.path.abspath(db.db_path)}")
        print(f"📊 Size: {file_size} bytes")
    else:
        print(f"❌ Database file not found at: {db.db_path}")
        print("Creating database now...")
        # Force initialization by creating a test entry
        try:
            db.save_chat("test", "test", "test")
            print("✅ Database created successfully!")
        except Exception as e:
            print(f"❌ Error creating database: {e}")

if __name__ == "__main__":
    init_db()

