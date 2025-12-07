"""
Database Models and Schemas
Pydantic models for request/response validation
"""

from pydantic import BaseModel
from typing import Optional, List, Dict
from datetime import datetime


class ChatHistoryItem(BaseModel):
    id: Optional[int] = None
    user_id: str
    message: str
    response: str
    symbol: Optional[str] = None
    market_type: Optional[str] = None
    created_at: Optional[datetime] = None


class UserPreferences(BaseModel):
    user_id: str
    preferred_market: str = "US"
    preferred_language: str = "hinglish"
    notification_enabled: bool = False
    saved_stocks: List[str] = []
    saved_cryptos: List[str] = []


class SavedSymbol(BaseModel):
    id: Optional[int] = None
    user_id: str
    symbol: str
    symbol_type: str  # 'stock' or 'crypto'
    market: Optional[str] = None
    notes: Optional[str] = None
    created_at: Optional[datetime] = None


class AnalysisHistoryItem(BaseModel):
    id: Optional[int] = None
    user_id: str
    symbol: str
    market_type: str
    analysis_data: Optional[Dict] = None
    score_data: Optional[Dict] = None
    prediction_data: Optional[Dict] = None
    created_at: Optional[datetime] = None

