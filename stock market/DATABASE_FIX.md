# 🔧 Database File Fix

## Problem
Database file folder mein show nahi ho rahi.

## Solution

### Option 1: Automatic (Recommended)
Backend start karo - database automatically create ho jayegi:
```bash
cd backend/app
python main.py
```

Database file create hogi: `backend/stock_market_chatbot.db`

### Option 2: Manual Create
Database file manually create karne ke liye:
```bash
cd backend
python create_database.py
```

### Option 3: Check Location
Database file ka location check karo:
```bash
cd backend/app
python -c "from database import db; print(db.db_path)"
```

---

## Database File Location

Default location: `backend/stock_market_chatbot.db`

Agar file nahi dikh rahi:
1. Backend start karo (automatic create)
2. Ya `create_database.py` run karo
3. File `backend/` folder mein create hogi

---

## Verify Database

Database file check karne ke liye:
```bash
# Windows
dir backend\stock_market_chatbot.db

# Linux/Mac
ls -lh backend/stock_market_chatbot.db
```

---

**Database file ab automatically create hogi!** ✅

