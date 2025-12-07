"""
SQLite to MySQL Migration Script
Agar aap MySQL use karna chahte hain, to ye script run karo
"""

import sqlite3
import mysql.connector
from mysql.connector import Error
import os
from dotenv import load_dotenv

load_dotenv()

def migrate_sqlite_to_mysql():
    """
    SQLite database ko MySQL mein migrate karta hai
    """
    # MySQL connection details
    mysql_config = {
        'host': os.getenv('MYSQL_HOST', 'localhost'),
        'database': os.getenv('MYSQL_DATABASE', 'stock_market_chatbot'),
        'user': os.getenv('MYSQL_USER', 'root'),
        'password': os.getenv('MYSQL_PASSWORD', '')
    }
    
    # SQLite database path
    sqlite_db = os.path.join(os.path.dirname(__file__), 'stock_market_chatbot.db')
    
    if not os.path.exists(sqlite_db):
        print("❌ SQLite database file nahi mili!")
        return
    
    print("🔄 Starting migration from SQLite to MySQL...")
    
    try:
        # Connect to SQLite
        sqlite_conn = sqlite3.connect(sqlite_db)
        sqlite_cursor = sqlite_conn.cursor()
        
        # Connect to MySQL
        mysql_conn = mysql.connector.connect(**mysql_config)
        mysql_cursor = mysql_conn.cursor()
        
        # Create tables in MySQL
        print("📊 Creating tables in MySQL...")
        
        # Chat History Table
        mysql_cursor.execute("""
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
        
        # User Preferences Table
        mysql_cursor.execute("""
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
        
        # Saved Symbols Table
        mysql_cursor.execute("""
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
        
        # Analysis History Table
        mysql_cursor.execute("""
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
        
        # Chart Analysis Table
        mysql_cursor.execute("""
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
        
        mysql_conn.commit()
        print("✅ Tables created in MySQL")
        
        # Migrate data
        print("📦 Migrating data...")
        
        # Migrate chat_history
        sqlite_cursor.execute("SELECT * FROM chat_history")
        for row in sqlite_cursor.fetchall():
            mysql_cursor.execute("""
                INSERT INTO chat_history 
                (user_id, message, response, symbol, market_type, analysis_data, score_data, created_at)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
            """, row[1:])  # Skip id (auto-increment)
        
        # Migrate user_preferences
        sqlite_cursor.execute("SELECT * FROM user_preferences")
        for row in sqlite_cursor.fetchall():
            mysql_cursor.execute("""
                INSERT INTO user_preferences 
                (user_id, preferred_market, preferred_language, notification_enabled, saved_stocks, saved_cryptos, created_at, updated_at)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
            """, row[1:])
        
        # Migrate saved_symbols
        sqlite_cursor.execute("SELECT * FROM saved_symbols")
        for row in sqlite_cursor.fetchall():
            mysql_cursor.execute("""
                INSERT INTO saved_symbols 
                (user_id, symbol, symbol_type, market, notes, created_at)
                VALUES (%s, %s, %s, %s, %s, %s)
            """, row[1:])
        
        # Migrate analysis_history
        sqlite_cursor.execute("SELECT * FROM analysis_history")
        for row in sqlite_cursor.fetchall():
            mysql_cursor.execute("""
                INSERT INTO analysis_history 
                (user_id, symbol, market_type, analysis_data, score_data, prediction_data, created_at)
                VALUES (%s, %s, %s, %s, %s, %s, %s)
            """, row[1:])
        
        # Migrate chart_analysis
        sqlite_cursor.execute("SELECT * FROM chart_analysis")
        for row in sqlite_cursor.fetchall():
            mysql_cursor.execute("""
                INSERT INTO chart_analysis 
                (user_id, symbol, chart_image_path, analysis_result, probabilities, created_at)
                VALUES (%s, %s, %s, %s, %s, %s)
            """, row[1:])
        
        mysql_conn.commit()
        print("✅ Migration completed successfully!")
        
        # Close connections
        sqlite_conn.close()
        mysql_conn.close()
        
    except Error as e:
        print(f"❌ MySQL Error: {e}")
    except Exception as e:
        print(f"❌ Error: {e}")

if __name__ == "__main__":
    print("=" * 50)
    print("SQLite to MySQL Migration Tool")
    print("=" * 50)
    print()
    print("⚠️  Important:")
    print("1. MySQL server running hona chahiye")
    print("2. Database create karna padega")
    print("3. .env mein MySQL credentials add karo")
    print()
    
    response = input("Kya aap MySQL use karna chahte hain? (y/n): ")
    if response.lower() == 'y':
        migrate_sqlite_to_mysql()
    else:
        print("✅ SQLite hi use karein - already working hai!")

