"""
Stock Market AI Chatbot - FastAPI Backend
Main API server with chat endpoint and market analysis
"""

from fastapi import FastAPI, HTTPException, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import os
from dotenv import load_dotenv

from services.stock_service import StockService
from services.stock_service_enhanced import EnhancedStockService
from services.indian_market_service import IndianMarketService
from services.prediction_enhancement_service import PredictionEnhancementService

# Initialize database on startup
print(f"📊 Database file location: {db.db_path}")
from services.crypto_service import CryptoService
from services.news_service import NewsService
from services.analysis_service import AnalysisService
from services.ai_service import AIService
from services.chart_analysis_service import ChartAnalysisService
from utils.domain_checker import DomainChecker

load_dotenv()

app = FastAPI(
    title="Stock Market AI Chatbot",
    description="AI-powered chatbot for stock market, crypto, and finance analysis",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
stock_service = StockService()
enhanced_stock_service = EnhancedStockService()  # Multi-source service
indian_market_service = IndianMarketService()  # Indian market service
crypto_service = CryptoService()
news_service = NewsService()
analysis_service = AnalysisService()
ai_service = AIService()
chart_analysis_service = ChartAnalysisService()
domain_checker = DomainChecker()
prediction_enhancer = PredictionEnhancementService()  # Prediction enhancement


# Request/Response Models
class ChatMessage(BaseModel):
    message: str
    conversation_id: Optional[str] = None
    user_id: Optional[str] = "default"  # Default user ID


class ChatResponse(BaseModel):
    response: str
    analysis: Optional[dict] = None
    score: Optional[dict] = None
    charts_data: Optional[dict] = None
    chart_analysis: Optional[dict] = None


class StockQuery(BaseModel):
    symbol: str
    market: Optional[str] = "US"  # US, IN, etc.


class CryptoQuery(BaseModel):
    symbol: str  # BTC, ETH, etc.


@app.get("/")
async def root():
    return {
        "message": "Stock Market AI Chatbot API",
        "version": "1.0.0",
        "endpoints": {
            "/chat": "Main chat endpoint",
            "/stock/{symbol}": "Get stock data",
            "/indian-market/{symbol}": "Get Indian stock data (NSE/BSE) with paid API",
            "/indian-market/indices/nse": "Get NSE indices",
            "/indian-market/indices/bse": "Get BSE indices",
            "/crypto/{symbol}": "Get crypto data",
            "/news/{symbol}": "Get news for symbol",
            "/analysis/{symbol}": "Get complete analysis with scoring",
            "/analyze-chart": "Analyze chart screenshot (POST with image file)"
        }
    }


@app.post("/chat", response_model=ChatResponse)
async def chat(message: ChatMessage):
    """
    Main chat endpoint - handles all user queries about stocks, crypto, markets
    Only answers financial market related questions
    """
    try:
        user_message = message.message
        user_message_lower = user_message.lower()
        
        # First check if query is financial domain related
        is_financial, reason = domain_checker.is_financial_query(user_message)
        
        if not is_financial:
            # Return polite rejection message
            rejection_msg = domain_checker.get_rejection_message(user_message)
            return ChatResponse(
                response=rejection_msg,
                analysis=None,
                score=None,
                charts_data=None
            )
        
        # Detect query type
        if any(word in user_message_lower for word in ['stock', 'share', 'equity', 'nse', 'bse', 'nifty', 'sensex']):
            # Stock market query
            symbol = extract_symbol(user_message)
            if symbol:
                # Check if Indian market
                is_indian = any(x in symbol.lower() for x in ['.ns', '.bo', 'nse', 'bse', 'nifty', 'sensex', 'reliance', 'tcs', 'infy'])
                
                if is_indian:
                    # Use Indian market service (with paid API support)
                    try:
                        exchange = "BSE" if ".BO" in symbol.upper() or "bse" in user_message_lower else "NSE"
                        stock_data = await indian_market_service.get_indian_stock_data(
                            symbol, exchange, prefer_realtime=True
                        )
                    except:
                        # Fallback to basic service
                        stock_data = await stock_service.get_stock_data(symbol, "IN")
                else:
                    # Use enhanced multi-source service for US/Global
                    try:
                        stock_data = await enhanced_stock_service.get_stock_data_multi_source(
                            symbol, "US", prefer_realtime=True
                        )
                    except:
                        # Fallback to basic service
                        stock_data = await stock_service.get_stock_data(symbol)
                news_data = await news_service.get_news(symbol, "stock")
                analysis = await analysis_service.analyze_stock(stock_data, news_data)
                score = analysis_service.calculate_score(analysis)
                
                # Enhance prediction with multiple data sources (strong predictions)
                prediction_enhancement = await prediction_enhancer.enhance_prediction(
                    symbol, "stock", stock_data
                )
                analysis['prediction_enhancement'] = prediction_enhancement
                
                ai_response = await ai_service.generate_response(
                    user_message, 
                    stock_data=stock_data,
                    analysis=analysis,
                    score=score
                )
                
                # Save to database
                db.save_chat(
                    user_id=message.conversation_id or message.user_id or "default",
                    message=user_message,
                    response=ai_response,
                    symbol=symbol,
                    market_type="stock",
                    analysis=analysis,
                    score=score
                )
                
                # Save analysis history
                db.save_analysis(
                    user_id=message.conversation_id or message.user_id or "default",
                    symbol=symbol,
                    market_type="stock",
                    analysis=analysis,
                    score=score,
                    prediction=analysis.get('prediction_enhancement')
                )
                
                return ChatResponse(
                    response=ai_response,
                    analysis=analysis,
                    score=score,
                    charts_data=stock_data.get('chart_data')
                )
        
        elif any(word in user_message_lower for word in ['crypto', 'bitcoin', 'btc', 'ethereum', 'eth', 'coin']):
            # Crypto query
            symbol = extract_crypto_symbol(user_message)
            if symbol:
                crypto_data = await crypto_service.get_crypto_data(symbol)
                news_data = await news_service.get_news(symbol, "crypto")
                analysis = await analysis_service.analyze_crypto(crypto_data, news_data)
                score = analysis_service.calculate_score(analysis)
                
                # Enhance prediction with multiple data sources
                prediction_enhancement = await prediction_enhancer.enhance_prediction(
                    symbol, "crypto", crypto_data
                )
                # Add enhancement to analysis
                analysis['prediction_enhancement'] = prediction_enhancement
                
                ai_response = await ai_service.generate_response(
                    user_message,
                    crypto_data=crypto_data,
                    analysis=analysis,
                    score=score
                )
                
                # Save to database
                db.save_chat(
                    user_id=message.conversation_id or message.user_id or "default",
                    message=user_message,
                    response=ai_response,
                    symbol=symbol,
                    market_type="crypto",
                    analysis=analysis,
                    score=score
                )
                
                # Save analysis history
                db.save_analysis(
                    user_id=message.conversation_id or message.user_id or "default",
                    symbol=symbol,
                    market_type="crypto",
                    analysis=analysis,
                    score=score,
                    prediction=analysis.get('prediction_enhancement')
                )
                
                return ChatResponse(
                    response=ai_response,
                    analysis=analysis,
                    score=score,
                    charts_data=crypto_data.get('chart_data')
                )
        
        # General finance/market query - validate again before sending to AI
        # AI will also have strict guidelines to reject non-financial queries
        ai_response = await ai_service.generate_response(user_message)
        
        # Double-check: if AI response seems to be answering non-financial query, reject
        if not domain_checker.is_financial_query(user_message)[0]:
            rejection_msg = domain_checker.get_rejection_message(user_message)
            return ChatResponse(response=rejection_msg)
        
        return ChatResponse(response=ai_response)
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/stock/{symbol}")
async def get_stock(symbol: str, market: str = "US"):
    """Get stock data for a symbol"""
    try:
        # Check if Indian market
        if market == "IN" or symbol.endswith(".NS") or symbol.endswith(".BO"):
            exchange = "BSE" if symbol.endswith(".BO") else "NSE"
            data = await indian_market_service.get_indian_stock_data(symbol, exchange, prefer_realtime=True)
        else:
            data = await stock_service.get_stock_data(symbol, market)
        return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/indian-market/{symbol}")
async def get_indian_stock(symbol: str, exchange: str = "NSE"):
    """
    Get Indian stock data (NSE/BSE) with paid API support
    Uses paid API if configured, otherwise falls back to free sources
    """
    try:
        data = await indian_market_service.get_indian_stock_data(symbol, exchange, prefer_realtime=True)
        return {
            "success": True,
            "symbol": symbol,
            "exchange": exchange,
            "data": data,
            "data_source": data.get('source', 'unknown'),
            "is_realtime": data.get('realtime', False)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/indian-market/indices/nse")
async def get_nse_indices():
    """Get NSE indices (Nifty, Bank Nifty, etc.)"""
    try:
        indices = await indian_market_service.get_nse_indices()
        return {
            "success": True,
            "indices": indices
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/indian-market/indices/bse")
async def get_bse_indices():
    """Get BSE indices (Sensex, etc.)"""
    try:
        indices = await indian_market_service.get_bse_indices()
        return {
            "success": True,
            "indices": indices
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# Database Endpoints
@app.get("/chat/history")
async def get_chat_history(user_id: str = "default", limit: int = 50):
    """Get chat history for user"""
    try:
        history = db.get_chat_history(user_id, limit)
        return {
            "success": True,
            "history": history
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.delete("/chat/history")
async def clear_chat_history(user_id: str = "default"):
    """Clear chat history for user"""
    try:
        db.clear_chat_history(user_id)
        return {"success": True, "message": "Chat history cleared"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/user/preferences")
async def get_user_preferences(user_id: str = "default"):
    """Get user preferences"""
    try:
        preferences = db.get_user_preferences(user_id)
        return {
            "success": True,
            "preferences": preferences
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/user/preferences")
async def save_user_preferences(user_id: str, preferences: dict):
    """Save user preferences"""
    try:
        db.save_user_preferences(user_id, preferences)
        return {"success": True, "message": "Preferences saved"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/user/saved-symbols")
async def get_saved_symbols(user_id: str = "default", symbol_type: Optional[str] = None):
    """Get saved symbols (watchlist)"""
    try:
        symbols = db.get_saved_symbols(user_id, symbol_type)
        return {
            "success": True,
            "symbols": symbols
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/user/saved-symbols")
async def save_symbol(user_id: str, symbol: str, symbol_type: str, 
                     market: Optional[str] = None, notes: Optional[str] = None):
    """Save symbol to watchlist"""
    try:
        symbol_id = db.save_symbol(user_id, symbol, symbol_type, market, notes)
        return {
            "success": True,
            "symbol_id": symbol_id,
            "message": "Symbol saved"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/user/analysis-history")
async def get_analysis_history(user_id: str = "default", symbol: Optional[str] = None, limit: int = 20):
    """Get analysis history"""
    try:
        history = db.get_analysis_history(user_id, symbol, limit)
        return {
            "success": True,
            "history": history
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/crypto/{symbol}")
async def get_crypto(symbol: str):
    """Get cryptocurrency data"""
    try:
        data = await crypto_service.get_crypto_data(symbol)
        return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/news/{symbol}")
async def get_news(symbol: str, type: str = "stock"):
    """Get news for a symbol"""
    try:
        data = await news_service.get_news(symbol, type)
        return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/analysis/{symbol}")
async def get_analysis(symbol: str, type: str = "stock"):
    """Get complete analysis with 0-15 scoring"""
    try:
        if type == "stock":
            stock_data = await stock_service.get_stock_data(symbol)
            news_data = await news_service.get_news(symbol, "stock")
            analysis = await analysis_service.analyze_stock(stock_data, news_data)
        else:
            crypto_data = await crypto_service.get_crypto_data(symbol)
            news_data = await news_service.get_news(symbol, "crypto")
            analysis = await analysis_service.analyze_crypto(crypto_data, news_data)
        
        score = analysis_service.calculate_score(analysis)
        
        return {
            "symbol": symbol,
            "analysis": analysis,
            "score": score,
            "total_score": sum(score.values()) if score else 0
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/analyze-chart")
async def analyze_chart(
    image: UploadFile = File(...),
    symbol: Optional[str] = Form(None),
    market_type: Optional[str] = Form("stock")
):
    """
    Analyze chart screenshot and provide probability predictions
    Supports image upload (PNG, JPG, JPEG)
    """
    try:
        # Validate image type
        if not image.content_type.startswith('image/'):
            raise HTTPException(status_code=400, detail="File must be an image")
        
        # Get real-time data if symbol provided
        real_time_data = None
        if symbol:
            try:
                if market_type == "crypto":
                    real_time_data = await crypto_service.get_crypto_data(symbol)
                else:
                    real_time_data = await stock_service.get_stock_data(symbol)
            except:
                pass  # Continue even if real-time data fetch fails
        
        # Analyze chart
        chart_analysis = await chart_analysis_service.analyze_chart_image(
            image,
            symbol=symbol,
            real_time_data=real_time_data
        )
        
        return {
            "success": True,
            "symbol": symbol,
            "chart_analysis": chart_analysis,
            "probabilities": chart_analysis.get("probabilities", {}),
            "patterns": chart_analysis.get("patterns", []),
            "recommendation": chart_analysis.get("recommendation", ""),
            "analysis_text": chart_analysis.get("analysis", "")
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


def extract_symbol(message: str) -> Optional[str]:
    """Extract stock symbol from message"""
    # Simple extraction - can be improved with NLP
    words = message.split()
    for word in words:
        if len(word) <= 5 and word.isupper():
            return word
    return None


def extract_crypto_symbol(message: str) -> Optional[str]:
    """Extract crypto symbol from message"""
    crypto_map = {
        'bitcoin': 'BTC',
        'btc': 'BTC',
        'ethereum': 'ETH',
        'eth': 'ETH',
        'binance': 'BNB',
        'cardano': 'ADA',
        'solana': 'SOL',
        'ripple': 'XRP',
        'xrp': 'XRP'
    }
    
    for key, value in crypto_map.items():
        if key in message:
            return value
    
    # Check for uppercase symbols
    words = message.split()
    for word in words:
        if word.isupper() and len(word) <= 5:
            return word
    
    return None


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

