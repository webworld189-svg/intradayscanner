# 💾 Database Setup Guide

## Database Structure

### SQLite Database (Default)
- **File**: `stock_market_chatbot.db`
- **Location**: Backend root directory
- **Type**: SQLite (lightweight, no setup needed)

### Tables Created:

1. **chat_history** - Stores all chat messages
2. **user_preferences** - User settings and preferences
3. **saved_symbols** - Watchlist (saved stocks/crypto)
4. **analysis_history** - Historical analysis data
5. **chart_analysis** - Chart analysis results

---

## Features

### ✅ Chat History
- Save all conversations
- Retrieve chat history
- Clear history

### ✅ User Preferences
- Preferred market (US/IN)
- Language preference
- Notification settings
- Saved stocks/crypto lists

### ✅ Watchlist
- Save favorite symbols
- Add notes
- Track multiple symbols

### ✅ Analysis History
- Store analysis results
- Track predictions
- Historical data

---

## API Endpoints

### Chat History
- `GET /chat/history?user_id=default&limit=50` - Get history
- `DELETE /chat/history?user_id=default` - Clear history

### User Preferences
- `GET /user/preferences?user_id=default` - Get preferences
- `POST /user/preferences` - Save preferences

### Saved Symbols
- `GET /user/saved-symbols?user_id=default` - Get watchlist
- `POST /user/saved-symbols` - Add to watchlist

### Analysis History
- `GET /user/analysis-history?user_id=default` - Get history

---

## Usage

### Automatic
- Chat messages automatically saved
- Analysis automatically stored
- No manual setup needed

### Customization
- Change database path in `database.py`
- Switch to PostgreSQL if needed
- Add custom tables as required

---

## Migration to PostgreSQL (Optional)

If you want to use PostgreSQL instead:

1. Install: `pip install psycopg2-binary`
2. Update `database.py` connection string
3. Run migrations

---

**Database is ready to use!** 🚀

