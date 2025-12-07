# 📊 phpMyAdmin Import Guide

## ✅ SQL File Updated

**File Location**: `database.sql`

## 📋 Import Steps

### Method 1: Using phpMyAdmin Web Interface

1. **Open phpMyAdmin**
   - Go to: http://localhost/phpmyadmin
   - Or: http://127.0.0.1/phpmyadmin

2. **Create Database (Optional)**
   - Click on "New" in left sidebar
   - Database name: `cricket_ai_prediction`
   - Collation: `utf8mb4_unicode_ci`
   - Click "Create"

3. **Select Database**
   - Click on `cricket_ai_prediction` in left sidebar

4. **Import SQL File**
   - Click on "Import" tab at the top
   - Click "Choose File" button
   - Select `database.sql` file
   - Make sure "SQL" format is selected
   - Click "Go" button

5. **Verify Import**
   - Check if all tables are created:
     - `admin`
     - `matches`
     - `predictions`
     - `polls`
     - `commentary`
     - `statistics`
     - `users`

### Method 2: Using MySQL Command Line

```bash
# Navigate to project directory
cd "C:\xampp\htdocs\live ai cricket prediction"

# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE cricket_ai_prediction CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

# Use database
USE cricket_ai_prediction;

# Import SQL file
SOURCE database.sql;

# Or directly from command line:
mysql -u root -p cricket_ai_prediction < database.sql
```

## 📊 Database Structure

### Tables Created:

1. **admin** - Admin user credentials
   - id, username, password, lastLogin

2. **matches** - All cricket matches
   - 10 matches included (1 live, 9 upcoming)
   - Complete match data with scores, predictions, etc.

3. **predictions** - AI predictions
   - Next ball/over predictions
   - Confidence scores

4. **polls** - Fan polls
   - Match outcome polls
   - Vote counts

5. **commentary** - Ball-by-ball commentary
   - Live match commentary
   - Batsman/bowler info

6. **statistics** - Match statistics
   - Team stats
   - Player stats

7. **users** - User accounts (empty for now)

## 🔑 Default Admin Credentials

- **Username**: `admin`
- **Password**: `admin123`

## ✅ Data Included

- ✅ 10 Matches (1 live, 9 upcoming)
- ✅ 2 Predictions (for live match)
- ✅ 2 Polls (for live match)
- ✅ 2 Commentary entries (for live match)
- ✅ 1 Statistics entry (for live match)
- ✅ 1 Admin user

## 🔍 Verify Import

After importing, check:

1. **Tables Count**: Should see 7 tables
2. **Matches**: Should have 10 rows
3. **Predictions**: Should have 2 rows
4. **Polls**: Should have 2 rows
5. **Commentary**: Should have 2 rows
6. **Statistics**: Should have 1 row
7. **Admin**: Should have 1 row

## 🚨 Troubleshooting

### Error: "Unknown database"
- Solution: Create database first (Method 1, Step 2)

### Error: "Access denied"
- Solution: Check MySQL username/password in XAMPP

### Error: "Table already exists"
- Solution: Drop existing tables or use different database name

### Error: "JSON column not supported"
- Solution: Make sure MySQL version is 5.7.8+ or MariaDB 10.2.7+

## 📝 Notes

- SQL file uses `utf8mb4_unicode_ci` collation for proper Unicode support
- JSON columns are used for flexible data storage
- Foreign keys ensure data integrity
- All timestamps are automatically managed

## 🔗 Next Steps

After successful import:

1. Update `lib/mysql-database.ts` with your MySQL credentials
2. Test database connection
3. Start Next.js server: `npm run dev`
4. Visit: http://localhost:3000

---

**SQL file is ready for phpMyAdmin import!** ✅

