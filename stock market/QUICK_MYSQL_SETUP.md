# ⚡ Quick MySQL Setup (5 Minutes)

## 🎯 Fastest Method: XAMPP

### Step 1: Download XAMPP (2 min)
1. Visit: https://www.apachefriends.org/download.html
2. Download XAMPP for Windows
3. File size: ~150 MB

### Step 2: Install XAMPP (2 min)
1. Installer run karo
2. Default settings theek hain
3. Install button click karo
4. Wait for installation

### Step 3: Start MySQL (30 sec)
1. XAMPP Control Panel kholo
2. MySQL ke saamne **"Start"** button click karo
3. Green ho jayega = Running ✅

### Step 4: Create Database (30 sec)
1. Browser mein jao: **http://localhost/phpmyadmin**
2. Left sidebar mein **"New"** click karo
3. Database name: **`stock_market_chatbot`**
4. **"Create"** button click karo

### Step 5: Update .env (1 min)
`.env` file mein add karo:
```env
MYSQL_HOST=localhost
MYSQL_DATABASE=stock_market_chatbot
MYSQL_USER=root
MYSQL_PASSWORD=
```

### Step 6: Run Migration (30 sec)
```bash
cd backend
python migrate_to_mysql.py
```

---

## ✅ Done!

Ab MySQL ready hai aur phpMyAdmin mein database dikhegi!

---

## 📝 Alternative: SQLite (Already Working)

Agar MySQL ki zarurat nahi:
- ✅ SQLite already working
- ✅ No installation needed
- ✅ Database file: `backend/stock_market_chatbot.db`

---

**XAMPP install karo - sabse easy!** 🚀

