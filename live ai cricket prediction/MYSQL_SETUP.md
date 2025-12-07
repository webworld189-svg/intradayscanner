# 🗄️ MySQL Database Setup Guide

## 📋 Step-by-Step Instructions

### Step 1: Open phpMyAdmin
1. Start XAMPP
2. Open browser: `http://localhost/phpmyadmin`
3. Make sure MySQL is running in XAMPP Control Panel

### Step 2: Import SQL File
1. Click on **"Import"** tab in phpMyAdmin
2. Click **"Choose File"** button
3. Select `database.sql` file from project root
4. Click **"Go"** button at bottom
5. Wait for import to complete

### Step 3: Verify Database
1. Check left sidebar - you should see `cricket_ai_prediction` database
2. Click on database name
3. You should see these tables:
   - `admin`
   - `matches`
   - `predictions`
   - `polls`
   - `commentary`
   - `statistics`

### Step 4: Configure Environment Variables
Create/update `.env.local` file:

```env
# OpenAI API Key
OPENAI_API_KEY=your_openai_api_key_here

# MySQL Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=cricket_ai_prediction
```

### Step 5: Update Code to Use MySQL
If you want to use MySQL instead of JSON file, update `lib/matches.ts`:

```typescript
// Change from:
import { getAllMatches as getDBMatches, getMatchById as getDBMatchById } from './database'

// To:
import { getAllMatches as getDBMatches, getMatchById as getDBMatchById } from './mysql-database'
```

And update `app/api/admin/matches/route.ts` to use MySQL functions.

## 📊 Database Structure

### Tables Created:
1. **admin** - Admin login credentials
2. **matches** - All cricket matches
3. **predictions** - AI predictions for matches
4. **polls** - Fan polls data
5. **commentary** - AI-generated commentary
6. **statistics** - Overall statistics

### Default Data:
- Admin user: `admin` / `admin123`
- 5 sample matches
- Statistics initialized to 0

## 🔧 Default Credentials

**MySQL:**
- Host: `localhost`
- User: `root`
- Password: (empty by default in XAMPP)
- Database: `cricket_ai_prediction`

**Admin Panel:**
- Username: `admin`
- Password: `admin123`

## ⚠️ Important Notes

1. **Change Admin Password**: Update password in `admin` table
2. **MySQL vs JSON**: You can use either:
   - JSON file (`lib/database.ts`) - No setup needed
   - MySQL (`lib/mysql-database.ts`) - Requires import
3. **Connection Pool**: MySQL uses connection pooling for better performance

## 🚀 Quick Start

1. Import `database.sql` in phpMyAdmin
2. Add MySQL config to `.env.local`
3. Install MySQL package: `npm install mysql2`
4. Update imports to use `mysql-database.ts`
5. Restart server: `npm run dev`

## 📝 SQL File Location

The SQL file is at: `database.sql` in project root.

---

**Note**: If you prefer JSON file (no MySQL setup), keep using `lib/database.ts`. MySQL is optional but recommended for production.

