# 🔧 Fixed Import Instructions - phpMyAdmin

## ❌ Problem
- Error: `Unknown column 'teams' in 'field list'`
- Existing `matches` table has different structure (probably `team1` and `team2` columns)

## ✅ Solution

### Method 1: Complete Fix (Recommended)

1. **Open phpMyAdmin**: http://localhost/phpmyadmin
2. **Select Database**: Click on `cricket_ai_prediction`
3. **Go to SQL Tab**: Click "SQL" tab at the top
4. **Copy & Paste**: Open `COMPLETE_FIX.sql` file and copy ALL content
5. **Paste in SQL tab**: Paste the entire content
6. **Click Go**: Execute the SQL

This will:
- ✅ Drop all existing tables
- ✅ Create all tables with correct structure
- ✅ Insert all data

### Method 2: Quick Fix (Only matches table)

If you just want to fix the matches table:

```sql
USE cricket_ai_prediction;

-- Drop existing matches table
DROP TABLE IF EXISTS `matches`;

-- Create with correct structure
CREATE TABLE `matches` (
  `id` varchar(50) NOT NULL,
  `teams` json NOT NULL,
  `date` varchar(100) NOT NULL,
  `venue` varchar(255) NOT NULL,
  `status` enum('upcoming','live','completed') NOT NULL DEFAULT 'upcoming',
  `format` enum('T20','ODI','Test') NOT NULL DEFAULT 'T20',
  `tournament` varchar(255) DEFAULT NULL,
  `country` varchar(100) DEFAULT NULL,
  `type` enum('international','league') DEFAULT 'international',
  `scores` json DEFAULT NULL,
  `winProbability` json DEFAULT NULL,
  `winProbabilityHistory` json DEFAULT NULL,
  `currentOver` decimal(4,1) DEFAULT NULL,
  `currentBall` int(11) DEFAULT NULL,
  `pitch` text DEFAULT NULL,
  `weather` text DEFAULT NULL,
  `aiPrediction` int(11) DEFAULT NULL,
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `status` (`status`),
  KEY `format` (`format`),
  KEY `type` (`type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

Then import `database.sql` again.

## 📋 Files Created

1. **COMPLETE_FIX.sql** - Complete solution (use this!)
2. **FIX_MATCHES_TABLE.sql** - Helper file

## 🎯 Recommended Steps

1. Use `COMPLETE_FIX.sql` - It's the easiest and most reliable
2. Copy entire file content
3. Paste in phpMyAdmin SQL tab
4. Click Go
5. Done! ✅

---

**Use COMPLETE_FIX.sql for best results!** 🚀

