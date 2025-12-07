"""
MySQL Database Setup Script
XAMPP MySQL ke liye database create karta hai
"""

import mysql.connector
from mysql.connector import Error
import os
from dotenv import load_dotenv

load_dotenv()

def create_database():
    """Create MySQL database and tables"""
    try:
        # Connect to MySQL (without database)
        connection = mysql.connector.connect(
            host=os.getenv('MYSQL_HOST', 'localhost'),
            user=os.getenv('MYSQL_USER', 'root'),
            password=os.getenv('MYSQL_PASSWORD', '')
        )
        
        if connection.is_connected():
            cursor = connection.cursor()
            
            # Create database
            db_name = os.getenv('MYSQL_DATABASE', 'stock_market_chatbot')
            print(f"📊 Creating database: {db_name}")
            cursor.execute(f"CREATE DATABASE IF NOT EXISTS {db_name}")
            print(f"✅ Database '{db_name}' created!")
            
            # Use database
            cursor.execute(f"USE {db_name}")
            
            # Create tables
            print("📋 Creating tables...")
            
            # Chat History Table
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS chat_history (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    user_id VARCHAR(255),
                    message TEXT NOT NULL,
                    response TEXT NOT NULL,
                    symbol VARCHAR(50),
                    market_type VARCHAR(50),
                    analysis_data TEXT,
                    score_data TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)
            print("✅ chat_history table created")
            
            # User Preferences Table
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS user_preferences (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    user_id VARCHAR(255) UNIQUE,
                    preferred_market VARCHAR(50) DEFAULT 'US',
                    preferred_language VARCHAR(50) DEFAULT 'hinglish',
                    notification_enabled TINYINT DEFAULT 0,
                    saved_stocks TEXT,
                    saved_cryptos TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                )
            """)
            print("✅ user_preferences table created")
            
            # Saved Symbols Table
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS saved_symbols (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    user_id VARCHAR(255),
                    symbol VARCHAR(50) NOT NULL,
                    symbol_type VARCHAR(50) NOT NULL,
                    market VARCHAR(50),
                    notes TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)
            print("✅ saved_symbols table created")
            
            # Analysis History Table
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS analysis_history (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    user_id VARCHAR(255),
                    symbol VARCHAR(50) NOT NULL,
                    market_type VARCHAR(50),
                    analysis_data TEXT,
                    score_data TEXT,
                    prediction_data TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)
            print("✅ analysis_history table created")
            
            # Chart Analysis Table
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS chart_analysis (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    user_id VARCHAR(255),
                    symbol VARCHAR(50),
                    chart_image_path TEXT,
                    analysis_result TEXT,
                    probabilities TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)
            print("✅ chart_analysis table created")
            
            connection.commit()
            print()
            print("=" * 60)
            print("✅ MySQL Database Setup Complete!")
            print("=" * 60)
            print()
            print(f"📊 Database: {db_name}")
            print("🌐 phpMyAdmin: http://localhost/phpmyadmin")
            print()
            print("Ab aap phpMyAdmin mein database dikhegi!")
            
    except Error as e:
        print(f"❌ MySQL Error: {e}")
        print()
        print("⚠️  Make sure:")
        print("1. XAMPP Control Panel mein MySQL 'Start' hai")
        print("2. MySQL server running hai")
        print("3. .env file mein credentials sahi hain")
    except Exception as e:
        print(f"❌ Error: {e}")
        import traceback
        traceback.print_exc()
    finally:
        if connection.is_connected():
            cursor.close()
            connection.close()
            print("✅ Connection closed")

if __name__ == "__main__":
    print("=" * 60)
    print("🗄️  MySQL Database Setup")
    print("=" * 60)
    print()
    print("⚠️  Make sure XAMPP MySQL is running!")
    print("   XAMPP Control Panel → MySQL → Start")
    print()
    
    response = input("Continue? (y/n): ")
    if response.lower() == 'y':
        create_database()
    else:
        print("❌ Cancelled")

