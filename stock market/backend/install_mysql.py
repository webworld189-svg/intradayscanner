"""
MySQL Installation Checker & Setup Helper
Ye script check karta hai ki MySQL installed hai ya nahi
"""

import subprocess
import sys
import os

def check_mysql_installed():
    """Check if MySQL is installed"""
    try:
        result = subprocess.run(['mysql', '--version'], 
                              capture_output=True, text=True, timeout=5)
        if result.returncode == 0:
            print(f"✅ MySQL installed: {result.stdout.strip()}")
            return True
    except FileNotFoundError:
        return False
    except Exception as e:
        return False
    
    return False

def check_xampp_mysql():
    """Check if XAMPP MySQL is running"""
    xampp_paths = [
        r"C:\xampp\mysql\bin\mysql.exe",
        r"C:\xampp\mysql\bin\mysqld.exe"
    ]
    
    for path in xampp_paths:
        if os.path.exists(path):
            print(f"✅ XAMPP MySQL found at: {path}")
            return True
    
    return False

def install_instructions():
    """Show installation instructions"""
    print("=" * 60)
    print("🗄️  MySQL Installation Guide")
    print("=" * 60)
    print()
    print("MySQL abhi installed nahi hai.")
    print()
    print("📥 Installation Options:")
    print()
    print("1. XAMPP (Recommended - Easiest) ⭐")
    print("   - Download: https://www.apachefriends.org/download.html")
    print("   - Install XAMPP")
    print("   - XAMPP Control Panel → MySQL → Start")
    print("   - phpMyAdmin automatically included")
    print()
    print("2. MySQL Standalone")
    print("   - Download: https://dev.mysql.com/downloads/installer/")
    print("   - Install MySQL Server")
    print("   - Set root password")
    print()
    print("=" * 60)
    print()
    print("⚠️  Note: SQLite already working hai!")
    print("   Agar MySQL ki zarurat nahi, to SQLite hi use karein.")
    print()

def setup_database():
    """Help setup database after MySQL installation"""
    print("=" * 60)
    print("📊 Database Setup Steps")
    print("=" * 60)
    print()
    print("1. MySQL server start karo")
    print("2. phpMyAdmin kholo: http://localhost/phpmyadmin")
    print("3. New database create karo: 'stock_market_chatbot'")
    print("4. .env file mein MySQL credentials add karo:")
    print()
    print("   MYSQL_HOST=localhost")
    print("   MYSQL_DATABASE=stock_market_chatbot")
    print("   MYSQL_USER=root")
    print("   MYSQL_PASSWORD=")
    print()
    print("5. Migration run karo:")
    print("   python migrate_to_mysql.py")
    print()

if __name__ == "__main__":
    print("🔍 Checking MySQL installation...")
    print()
    
    mysql_installed = check_mysql_installed()
    xampp_found = check_xampp_mysql()
    
    if mysql_installed or xampp_found:
        print()
        print("✅ MySQL found!")
        print()
        setup_database()
    else:
        print("❌ MySQL not found")
        print()
        install_instructions()
        
        print()
        response = input("Kya aap MySQL install karna chahte hain? (y/n): ")
        if response.lower() == 'y':
            print()
            print("📥 XAMPP download karo:")
            print("   https://www.apachefriends.org/download.html")
            print()
            print("Installation ke baad phir se ye script run karo!")
        else:
            print()
            print("✅ SQLite hi use karein - already working hai!")
            print("   Database file: backend/stock_market_chatbot.db")

