"""
Automatic MySQL Database Setup
Ye script automatically database create karega
"""

import mysql.connector
from mysql.connector import Error
import os

def auto_setup_mysql():
    """Automatically setup MySQL database"""
    print("=" * 60)
    print("🗄️  Automatic MySQL Database Setup")
    print("=" * 60)
    print()
    
    try:
        # Connect to MySQL
        print("🔌 Connecting to MySQL...")
        connection = mysql.connector.connect(
            host='localhost',
            user='root',
            password=''  # XAMPP default (no password)
        )
        
        if connection.is_connected():
            print("✅ Connected to MySQL!")
            cursor = connection.cursor()
            
            # Create database
            db_name = 'stock_market_chatbot'
            print(f"\n📊 Creating database: {db_name}")
            cursor.execute(f"CREATE DATABASE IF NOT EXISTS {db_name}")
            print(f"✅ Database '{db_name}' created!")
            
            # Use database
            cursor.execute(f"USE {db_name}")
            
            # Create all tables
            print("\n📋 Creating tables...")
            
            tables = [
                ("""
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
                """, "chat_history"),
                
                ("""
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
                """, "user_preferences"),
                
                ("""
                CREATE TABLE IF NOT EXISTS saved_symbols (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    user_id VARCHAR(255),
                    symbol VARCHAR(50) NOT NULL,
                    symbol_type VARCHAR(50) NOT NULL,
                    market VARCHAR(50),
                    notes TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
                """, "saved_symbols"),
                
                ("""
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
                """, "analysis_history"),
                
                ("""
                CREATE TABLE IF NOT EXISTS chart_analysis (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    user_id VARCHAR(255),
                    symbol VARCHAR(50),
                    chart_image_path TEXT,
                    analysis_result TEXT,
                    probabilities TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
                """, "chart_analysis")
            ]
            
            for sql, table_name in tables:
                cursor.execute(sql)
                print(f"✅ {table_name} table created")
            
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
            print()
            print("📝 Next Steps:")
            print("1. .env file mein add karo:")
            print("   MYSQL_HOST=localhost")
            print("   MYSQL_DATABASE=stock_market_chatbot")
            print("   MYSQL_USER=root")
            print("   MYSQL_PASSWORD=")
            print()
            print("2. SQLite se data migrate karo (optional):")
            print("   python migrate_to_mysql.py")
            
            cursor.close()
            connection.close()
            
    except Error as e:
        print(f"\n❌ MySQL Error: {e}")
        print()
        print("⚠️  Solutions:")
        print("1. XAMPP Control Panel kholo")
        print("2. MySQL ke saamne 'Start' button click karo")
        print("3. Green ho jane ke baad phir se try karo")
        print()
        print("Ya phir SQLite use karein - already working hai!")
        
    except Exception as e:
        print(f"\n❌ Error: {e}")
        print()
        print("⚠️  Make sure XAMPP MySQL is running!")

if __name__ == "__main__":
    auto_setup_mysql()

