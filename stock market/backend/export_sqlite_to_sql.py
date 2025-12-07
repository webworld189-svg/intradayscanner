"""
SQLite to SQL Export Script
SQLite database ko SQL file mein convert karta hai jo phpMyAdmin mein import ho sakti hai
"""

import sqlite3
import os
from datetime import datetime

def export_sqlite_to_sql():
    """SQLite database ko SQL file mein export karta hai"""
    
    sqlite_db = os.path.join(os.path.dirname(__file__), 'stock_market_chatbot.db')
    sql_file = os.path.join(os.path.dirname(__file__), 'stock_market_chatbot.sql')
    
    if not os.path.exists(sqlite_db):
        print("❌ SQLite database file nahi mili!")
        return
    
    print("🔄 Exporting SQLite to SQL file...")
    print(f"📁 Input: {sqlite_db}")
    print(f"📁 Output: {sql_file}")
    print()
    
    try:
        # Connect to SQLite
        conn = sqlite3.connect(sqlite_db)
        cursor = conn.cursor()
        
        # Open SQL file for writing
        with open(sql_file, 'w', encoding='utf-8') as f:
            # Write header
            f.write("-- SQL Export from SQLite Database\n")
            f.write(f"-- Generated: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n")
            f.write("-- Database: stock_market_chatbot\n\n")
            
            # MySQL compatible SQL
            f.write("SET SQL_MODE = 'NO_AUTO_VALUE_ON_ZERO';\n")
            f.write("SET time_zone = '+00:00';\n\n")
            
            # Create database (commented out - already exists)
            f.write("-- CREATE DATABASE IF NOT EXISTS `stock_market_chatbot`;\n")
            f.write("-- Use database (works even if already selected)\n")
            f.write("USE `stock_market_chatbot`;\n\n")
            
            # Export each table
            tables = [
                'chat_history',
                'user_preferences',
                'saved_symbols',
                'analysis_history',
                'chart_analysis'
            ]
            
            for table in tables:
                try:
                    # Get table structure
                    cursor.execute(f"SELECT sql FROM sqlite_master WHERE type='table' AND name='{table}'")
                    create_sql = cursor.fetchone()
                    
                    if create_sql:
                        # Convert SQLite CREATE to MySQL CREATE
                        mysql_create = convert_to_mysql_create(create_sql[0], table)
                        f.write(f"-- Table structure for `{table}`\n")
                        f.write(f"DROP TABLE IF EXISTS `{table}`;\n")
                        f.write(mysql_create)
                        f.write(";\n\n")
                        
                        # Get data
                        cursor.execute(f"SELECT * FROM {table}")
                        rows = cursor.fetchall()
                        
                        if rows:
                            # Get column names
                            cursor.execute(f"PRAGMA table_info({table})")
                            columns = [col[1] for col in cursor.fetchall()]
                            
                            f.write(f"-- Data for table `{table}`\n")
                            for row in rows:
                                values = []
                                for val in row:
                                    if val is None:
                                        values.append('NULL')
                                    elif isinstance(val, str):
                                        # Escape quotes
                                        val = val.replace("'", "''")
                                        values.append(f"'{val}'")
                                    elif isinstance(val, (int, float)):
                                        values.append(str(val))
                                    else:
                                        values.append(f"'{str(val)}'")
                                
                                f.write(f"INSERT INTO `{table}` (`{'`, `'.join(columns)}`) VALUES ({', '.join(values)});\n")
                            f.write("\n")
                except Exception as e:
                    print(f"⚠️  Error exporting {table}: {e}")
            
            f.write("-- End of export\n")
        
        conn.close()
        
        print("✅ SQL file created successfully!")
        print(f"📁 File: {sql_file}")
        print()
        print("📝 Ab aap ye file phpMyAdmin mein import kar sakte hain:")
        print("   1. phpMyAdmin kholo: http://localhost/phpmyadmin")
        print("   2. 'stock_market_chatbot' database select karo")
        print("   3. 'Import' tab click karo")
        print("   4. 'Choose File' → 'stock_market_chatbot.sql' select karo")
        print("   5. 'Go' click karo")
        
    except Exception as e:
        print(f"❌ Error: {e}")
        import traceback
        traceback.print_exc()

def convert_to_mysql_create(sqlite_sql, table_name):
    """Convert SQLite CREATE statement to MySQL"""
    # Basic conversion
    mysql_sql = sqlite_sql
    
    # Replace SQLite types with MySQL types
    mysql_sql = mysql_sql.replace('INTEGER PRIMARY KEY AUTOINCREMENT', 'INT AUTO_INCREMENT PRIMARY KEY')
    mysql_sql = mysql_sql.replace('TEXT', 'TEXT')
    mysql_sql = mysql_sql.replace('TIMESTAMP DEFAULT CURRENT_TIMESTAMP', 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP')
    
    # Add backticks for table and column names
    mysql_sql = mysql_sql.replace(f'CREATE TABLE {table_name}', f'CREATE TABLE `{table_name}`')
    
    # Remove SQLite specific syntax
    mysql_sql = mysql_sql.replace('AUTOINCREMENT', 'AUTO_INCREMENT')
    
    return mysql_sql

if __name__ == "__main__":
    print("=" * 60)
    print("📤 SQLite to SQL Export Tool")
    print("=" * 60)
    print()
    export_sqlite_to_sql()

