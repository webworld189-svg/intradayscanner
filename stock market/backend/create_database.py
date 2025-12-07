"""
Quick script to create database file
Run: python create_database.py
"""

import sys
import os

# Add app directory to path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'app'))

from database import db

if __name__ == "__main__":
    print("🔄 Creating database...")
    print(f"📁 Database will be created at: {os.path.abspath(db.db_path)}")
    
    # Force database creation by making a test operation
    try:
        db.save_chat("init", "Database initialization", "Database created successfully")
        print("✅ Database created successfully!")
        print(f"📊 Location: {os.path.abspath(db.db_path)}")
        
        if os.path.exists(db.db_path):
            file_size = os.path.getsize(db.db_path)
            print(f"📏 File size: {file_size} bytes")
        else:
            print("⚠️  File not found, but database should be initialized")
    except Exception as e:
        print(f"❌ Error: {e}")
        import traceback
        traceback.print_exc()

