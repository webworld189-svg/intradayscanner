# 🗄️ MySQL Installation Guide (Windows)

## Step-by-Step Installation

### Method 1: XAMPP (Easiest - Recommended) ⭐

#### Step 1: Download XAMPP
1. Visit: https://www.apachefriends.org/download.html
2. Download XAMPP for Windows
3. Run installer

#### Step 2: Install XAMPP
1. Installer run karo
2. MySQL component select karo ✅
3. Install karo
4. XAMPP Control Panel open karo

#### Step 3: Start MySQL
1. XAMPP Control Panel kholo
2. MySQL ke saamne "Start" button click karo
3. MySQL running ho jayega

#### Step 4: Create Database
1. Browser mein jao: http://localhost/phpmyadmin
2. "New" click karo (left sidebar)
3. Database name: `stock_market_chatbot`
4. "Create" click karo

✅ Done! MySQL ready hai!

---

### Method 2: MySQL Standalone

#### Step 1: Download MySQL
1. Visit: https://dev.mysql.com/downloads/installer/
2. Download MySQL Installer
3. Run installer

#### Step 2: Install MySQL
1. "Developer Default" select karo
2. Installation complete karo
3. Root password set karo

#### Step 3: Verify
1. Command Prompt kholo
2. Type: `mysql --version`
3. Version dikhni chahiye

---

## 🚀 Quick Setup (XAMPP - Recommended)

### 1. Download & Install XAMPP
```
https://www.apachefriends.org/download.html
```

### 2. Start MySQL
- XAMPP Control Panel → MySQL → Start

### 3. Create Database
- phpMyAdmin → New → `stock_market_chatbot` → Create

### 4. Update .env
```env
MYSQL_HOST=localhost
MYSQL_DATABASE=stock_market_chatbot
MYSQL_USER=root
MYSQL_PASSWORD=
```

### 5. Run Migration
```bash
cd backend
python migrate_to_mysql.py
```

---

## ✅ After Installation

1. ✅ MySQL server running
2. ✅ Database created
3. ✅ phpMyAdmin access
4. ✅ Migration ready

---

**XAMPP install karo - sabse easy hai!** 🚀

