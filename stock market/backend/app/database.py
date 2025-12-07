"""
Database Setup and Models
SQLite database for chat history, user preferences, and saved data
"""

import sqlite3
import json
from datetime import datetime
from typing import Optional, List, Dict
import os
from contextlib import contextmanager


class Database:
    def __init__(self, db_path: str = "stock_market_chatbot.db"):
        # Ensure database directory exists
        db_dir = os.path.dirname(os.path.abspath(db_path))
        if db_dir and not os.path.exists(db_dir):
            os.makedirs(db_dir, exist_ok=True)
        
        # Use absolute path
        if not os.path.isabs(db_path):
            # If relative path, create in backend directory
            backend_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
            self.db_path = os.path.join(backend_dir, db_path)
        else:
            self.db_path = db_path
        
        self.init_database()
        print(f"✅ Database initialized at: {self.db_path}")
    
    def init_database(self):
        """Initialize database with required tables"""
        # Ensure directory exists
        db_dir = os.path.dirname(os.path.abspath(self.db_path))
        if db_dir and not os.path.exists(db_dir):
            os.makedirs(db_dir, exist_ok=True)
        
        with self.get_connection() as conn:
            cursor = conn.cursor()
            
            # Chat History Table
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS chat_history (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    user_id TEXT,
                    message TEXT NOT NULL,
                    response TEXT NOT NULL,
                    symbol TEXT,
                    market_type TEXT,
                    analysis_data TEXT,
                    score_data TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)
            
            # User Preferences Table
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS user_preferences (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    user_id TEXT UNIQUE,
                    preferred_market TEXT DEFAULT 'US',
                    preferred_language TEXT DEFAULT 'hinglish',
                    notification_enabled INTEGER DEFAULT 0,
                    saved_stocks TEXT,
                    saved_cryptos TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)
            
            # Saved Stocks/Crypto Table
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS saved_symbols (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    user_id TEXT,
                    symbol TEXT NOT NULL,
                    symbol_type TEXT NOT NULL,
                    market TEXT,
                    notes TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)
            
            # Analysis History Table
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS analysis_history (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    user_id TEXT,
                    symbol TEXT NOT NULL,
                    market_type TEXT,
                    analysis_data TEXT,
                    score_data TEXT,
                    prediction_data TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)
            
            # Chart Analysis History
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS chart_analysis (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    user_id TEXT,
                    symbol TEXT,
                    chart_image_path TEXT,
                    analysis_result TEXT,
                    probabilities TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)
            
            conn.commit()
    
    @contextmanager
    def get_connection(self):
        """Get database connection with context manager"""
        conn = sqlite3.connect(self.db_path)
        conn.row_factory = sqlite3.Row
        try:
            yield conn
        finally:
            conn.close()
    
    # Chat History Methods
    def save_chat(self, user_id: str, message: str, response: str, 
                  symbol: Optional[str] = None, market_type: Optional[str] = None,
                  analysis: Optional[Dict] = None, score: Optional[Dict] = None):
        """Save chat message and response"""
        with self.get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute("""
                INSERT INTO chat_history 
                (user_id, message, response, symbol, market_type, analysis_data, score_data)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            """, (
                user_id,
                message,
                response,
                symbol,
                market_type,
                json.dumps(analysis) if analysis else None,
                json.dumps(score) if score else None
            ))
            conn.commit()
            return cursor.lastrowid
    
    def get_chat_history(self, user_id: str, limit: int = 50) -> List[Dict]:
        """Get chat history for user"""
        with self.get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute("""
                SELECT * FROM chat_history 
                WHERE user_id = ? 
                ORDER BY created_at DESC 
                LIMIT ?
            """, (user_id, limit))
            
            rows = cursor.fetchall()
            return [dict(row) for row in rows]
    
    def clear_chat_history(self, user_id: str):
        """Clear chat history for user"""
        with self.get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute("DELETE FROM chat_history WHERE user_id = ?", (user_id,))
            conn.commit()
    
    # User Preferences Methods
    def get_user_preferences(self, user_id: str) -> Dict:
        """Get user preferences"""
        with self.get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute("SELECT * FROM user_preferences WHERE user_id = ?", (user_id,))
            row = cursor.fetchone()
            
            if row:
                prefs = dict(row)
                # Parse JSON fields
                if prefs.get('saved_stocks'):
                    prefs['saved_stocks'] = json.loads(prefs['saved_stocks'])
                if prefs.get('saved_cryptos'):
                    prefs['saved_cryptos'] = json.loads(prefs['saved_cryptos'])
                return prefs
            return {}
    
    def save_user_preferences(self, user_id: str, preferences: Dict):
        """Save user preferences"""
        with self.get_connection() as conn:
            cursor = conn.cursor()
            
            # Check if exists
            cursor.execute("SELECT id FROM user_preferences WHERE user_id = ?", (user_id,))
            exists = cursor.fetchone()
            
            if exists:
                # Update
                cursor.execute("""
                    UPDATE user_preferences 
                    SET preferred_market = ?,
                        preferred_language = ?,
                        notification_enabled = ?,
                        saved_stocks = ?,
                        saved_cryptos = ?,
                        updated_at = CURRENT_TIMESTAMP
                    WHERE user_id = ?
                """, (
                    preferences.get('preferred_market', 'US'),
                    preferences.get('preferred_language', 'hinglish'),
                    preferences.get('notification_enabled', 0),
                    json.dumps(preferences.get('saved_stocks', [])),
                    json.dumps(preferences.get('saved_cryptos', [])),
                    user_id
                ))
            else:
                # Insert
                cursor.execute("""
                    INSERT INTO user_preferences 
                    (user_id, preferred_market, preferred_language, notification_enabled, saved_stocks, saved_cryptos)
                    VALUES (?, ?, ?, ?, ?, ?)
                """, (
                    user_id,
                    preferences.get('preferred_market', 'US'),
                    preferences.get('preferred_language', 'hinglish'),
                    preferences.get('notification_enabled', 0),
                    json.dumps(preferences.get('saved_stocks', [])),
                    json.dumps(preferences.get('saved_cryptos', []))
                ))
            
            conn.commit()
    
    # Saved Symbols Methods
    def save_symbol(self, user_id: str, symbol: str, symbol_type: str, 
                   market: Optional[str] = None, notes: Optional[str] = None):
        """Save a symbol to watchlist"""
        with self.get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute("""
                INSERT INTO saved_symbols (user_id, symbol, symbol_type, market, notes)
                VALUES (?, ?, ?, ?, ?)
            """, (user_id, symbol, symbol_type, market, notes))
            conn.commit()
            return cursor.lastrowid
    
    def get_saved_symbols(self, user_id: str, symbol_type: Optional[str] = None) -> List[Dict]:
        """Get saved symbols for user"""
        with self.get_connection() as conn:
            cursor = conn.cursor()
            
            if symbol_type:
                cursor.execute("""
                    SELECT * FROM saved_symbols 
                    WHERE user_id = ? AND symbol_type = ?
                    ORDER BY created_at DESC
                """, (user_id, symbol_type))
            else:
                cursor.execute("""
                    SELECT * FROM saved_symbols 
                    WHERE user_id = ?
                    ORDER BY created_at DESC
                """, (user_id,))
            
            rows = cursor.fetchall()
            return [dict(row) for row in rows]
    
    def delete_saved_symbol(self, user_id: str, symbol_id: int):
        """Delete saved symbol"""
        with self.get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute("DELETE FROM saved_symbols WHERE id = ? AND user_id = ?", 
                         (symbol_id, user_id))
            conn.commit()
    
    # Analysis History Methods
    def save_analysis(self, user_id: str, symbol: str, market_type: str,
                     analysis: Dict, score: Dict, prediction: Optional[Dict] = None):
        """Save analysis history"""
        with self.get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute("""
                INSERT INTO analysis_history 
                (user_id, symbol, market_type, analysis_data, score_data, prediction_data)
                VALUES (?, ?, ?, ?, ?, ?)
            """, (
                user_id,
                symbol,
                market_type,
                json.dumps(analysis),
                json.dumps(score),
                json.dumps(prediction) if prediction else None
            ))
            conn.commit()
            return cursor.lastrowid
    
    def get_analysis_history(self, user_id: str, symbol: Optional[str] = None, 
                           limit: int = 20) -> List[Dict]:
        """Get analysis history"""
        with self.get_connection() as conn:
            cursor = conn.cursor()
            
            if symbol:
                cursor.execute("""
                    SELECT * FROM analysis_history 
                    WHERE user_id = ? AND symbol = ?
                    ORDER BY created_at DESC 
                    LIMIT ?
                """, (user_id, symbol, limit))
            else:
                cursor.execute("""
                    SELECT * FROM analysis_history 
                    WHERE user_id = ?
                    ORDER BY created_at DESC 
                    LIMIT ?
                """, (user_id, limit))
            
            rows = cursor.fetchall()
            return [dict(row) for row in rows]
    
    # Chart Analysis Methods
    def save_chart_analysis(self, user_id: str, symbol: Optional[str], 
                           chart_image_path: str, analysis_result: Dict,
                           probabilities: Dict):
        """Save chart analysis"""
        with self.get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute("""
                INSERT INTO chart_analysis 
                (user_id, symbol, chart_image_path, analysis_result, probabilities)
                VALUES (?, ?, ?, ?, ?)
            """, (
                user_id,
                symbol,
                chart_image_path,
                json.dumps(analysis_result),
                json.dumps(probabilities)
            ))
            conn.commit()
            return cursor.lastrowid
    
    def get_chart_analysis_history(self, user_id: str, limit: int = 10) -> List[Dict]:
        """Get chart analysis history"""
        with self.get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute("""
                SELECT * FROM chart_analysis 
                WHERE user_id = ?
                ORDER BY created_at DESC 
                LIMIT ?
            """, (user_id, limit))
            
            rows = cursor.fetchall()
            return [dict(row) for row in rows]


# Global database instance
db = Database()

