"""
Stock Market Data Service
Fetches data from multiple sources: Alpha Vantage, yfinance, NSE India
"""

import yfinance as yf
import pandas as pd
from datetime import datetime, timedelta
from typing import Dict, Optional
import requests
import os


class StockService:
    def __init__(self):
        self.alpha_vantage_key = os.getenv("ALPHA_VANTAGE_API_KEY", "")
        self.alpha_vantage_base = "https://www.alphavantage.co/query"
    
    async def get_stock_data(self, symbol: str, market: str = "US") -> Dict:
        """
        Get comprehensive stock data
        Supports: US stocks, Indian stocks (NSE/BSE)
        """
        try:
            if market == "IN" or symbol.endswith(".NS") or symbol.endswith(".BO"):
                # Indian stock market
                return await self._get_indian_stock_data(symbol)
            else:
                # US/Global stock market
                return await self._get_us_stock_data(symbol)
        except Exception as e:
            raise Exception(f"Error fetching stock data: {str(e)}")
    
    async def _get_us_stock_data(self, symbol: str) -> Dict:
        """Get US stock data using yfinance"""
        try:
            ticker = yf.Ticker(symbol)
            info = ticker.info
            
            # Get historical data
            hist = ticker.history(period="1y")
            
            # Current price
            current_price = info.get('currentPrice') or info.get('regularMarketPrice', 0)
            
            # Calculate basic metrics
            if not hist.empty:
                prices = hist['Close'].tolist()
                volumes = hist['Volume'].tolist()
                dates = hist.index.strftime('%Y-%m-%d').tolist()
                
                # Calculate changes
                price_change = prices[-1] - prices[-2] if len(prices) > 1 else 0
                price_change_percent = (price_change / prices[-2] * 100) if len(prices) > 1 and prices[-2] != 0 else 0
                
                # Calculate moving averages
                sma_20 = hist['Close'].rolling(window=20).mean().iloc[-1] if len(hist) >= 20 else None
                sma_50 = hist['Close'].rolling(window=50).mean().iloc[-1] if len(hist) >= 50 else None
                
                # Volume average
                avg_volume = sum(volumes[-20:]) / len(volumes[-20:]) if len(volumes) >= 20 else volumes[-1] if volumes else 0
            else:
                prices = []
                volumes = []
                dates = []
                price_change = 0
                price_change_percent = 0
                sma_20 = None
                sma_50 = None
                avg_volume = 0
            
            return {
                "symbol": symbol,
                "name": info.get('longName', symbol),
                "current_price": current_price,
                "price_change": price_change,
                "price_change_percent": price_change_percent,
                "market_cap": info.get('marketCap', 0),
                "volume": info.get('volume', 0),
                "avg_volume": avg_volume,
                "pe_ratio": info.get('trailingPE', None),
                "dividend_yield": info.get('dividendYield', 0),
                "52_week_high": info.get('fiftyTwoWeekHigh', 0),
                "52_week_low": info.get('fiftyTwoWeekLow', 0),
                "sma_20": float(sma_20) if sma_20 else None,
                "sma_50": float(sma_50) if sma_50 else None,
                "chart_data": {
                    "dates": dates,
                    "prices": prices,
                    "volumes": volumes
                },
                "market": "US"
            }
        except Exception as e:
            raise Exception(f"Error fetching US stock data: {str(e)}")
    
    async def _get_indian_stock_data(self, symbol: str) -> Dict:
        """Get Indian stock data (NSE/BSE)"""
        try:
            # For NSE stocks, add .NS suffix if not present
            if not symbol.endswith(".NS") and not symbol.endswith(".BO"):
                symbol = f"{symbol}.NS"  # Default to NSE
            
            ticker = yf.Ticker(symbol)
            info = ticker.info
            hist = ticker.history(period="1y")
            
            if hist.empty:
                raise Exception("No data found for Indian stock")
            
            current_price = hist['Close'].iloc[-1]
            prices = hist['Close'].tolist()
            volumes = hist['Volume'].tolist()
            dates = hist.index.strftime('%Y-%m-%d').tolist()
            
            price_change = prices[-1] - prices[-2] if len(prices) > 1 else 0
            price_change_percent = (price_change / prices[-2] * 100) if len(prices) > 1 and prices[-2] != 0 else 0
            
            sma_20 = hist['Close'].rolling(window=20).mean().iloc[-1] if len(hist) >= 20 else None
            sma_50 = hist['Close'].rolling(window=50).mean().iloc[-1] if len(hist) >= 50 else None
            
            return {
                "symbol": symbol,
                "name": info.get('longName', symbol),
                "current_price": float(current_price),
                "price_change": price_change,
                "price_change_percent": price_change_percent,
                "market_cap": info.get('marketCap', 0),
                "volume": int(hist['Volume'].iloc[-1]) if not hist['Volume'].empty else 0,
                "sma_20": float(sma_20) if sma_20 else None,
                "sma_50": float(sma_50) if sma_50 else None,
                "chart_data": {
                    "dates": dates,
                    "prices": prices,
                    "volumes": volumes
                },
                "market": "IN"
            }
        except Exception as e:
            raise Exception(f"Error fetching Indian stock data: {str(e)}")
    
    async def get_technical_indicators(self, symbol: str, market: str = "US") -> Dict:
        """Get technical indicators using Alpha Vantage or calculated"""
        try:
            if self.alpha_vantage_key:
                return await self._get_alpha_vantage_indicators(symbol)
            else:
                # Calculate indicators from yfinance data
                return await self._calculate_indicators(symbol, market)
        except Exception as e:
            return await self._calculate_indicators(symbol, market)
    
    async def _calculate_indicators(self, symbol: str, market: str) -> Dict:
        """Calculate technical indicators from price data"""
        try:
            if market == "IN" and not symbol.endswith(".NS"):
                symbol = f"{symbol}.NS"
            
            ticker = yf.Ticker(symbol)
            hist = ticker.history(period="6mo")
            
            if hist.empty:
                return {}
            
            close = hist['Close']
            high = hist['High']
            low = hist['Low']
            volume = hist['Volume']
            
            # RSI calculation
            delta = close.diff()
            gain = (delta.where(delta > 0, 0)).rolling(window=14).mean()
            loss = (-delta.where(delta < 0, 0)).rolling(window=14).mean()
            rs = gain / loss
            rsi = 100 - (100 / (1 + rs))
            current_rsi = rsi.iloc[-1] if not rsi.empty else 50
            
            # MACD
            ema_12 = close.ewm(span=12, adjust=False).mean()
            ema_26 = close.ewm(span=26, adjust=False).mean()
            macd = ema_12 - ema_26
            signal = macd.ewm(span=9, adjust=False).mean()
            macd_histogram = macd - signal
            
            # Bollinger Bands
            sma_20 = close.rolling(window=20).mean()
            std_20 = close.rolling(window=20).std()
            bb_upper = sma_20 + (std_20 * 2)
            bb_lower = sma_20 - (std_20 * 2)
            
            # Moving Averages
            sma_50 = close.rolling(window=50).mean()
            sma_200 = close.rolling(window=200).mean() if len(close) >= 200 else None
            
            return {
                "rsi": float(current_rsi) if not pd.isna(current_rsi) else 50,
                "macd": float(macd.iloc[-1]) if not macd.empty else 0,
                "macd_signal": float(signal.iloc[-1]) if not signal.empty else 0,
                "macd_histogram": float(macd_histogram.iloc[-1]) if not macd_histogram.empty else 0,
                "bollinger_upper": float(bb_upper.iloc[-1]) if not bb_upper.empty else None,
                "bollinger_lower": float(bb_lower.iloc[-1]) if not bb_lower.empty else None,
                "bollinger_middle": float(sma_20.iloc[-1]) if not sma_20.empty else None,
                "sma_50": float(sma_50.iloc[-1]) if not sma_50.empty and not pd.isna(sma_50.iloc[-1]) else None,
                "sma_200": float(sma_200.iloc[-1]) if sma_200 is not None and not pd.isna(sma_200.iloc[-1]) else None,
            }
        except Exception as e:
            return {}
    
    async def _get_alpha_vantage_indicators(self, symbol: str) -> Dict:
        """Get indicators from Alpha Vantage API"""
        try:
            # RSI
            rsi_url = f"{self.alpha_vantage_base}?function=RSI&symbol={symbol}&interval=daily&time_period=14&series_type=close&apikey={self.alpha_vantage_key}"
            rsi_response = requests.get(rsi_url).json()
            
            # MACD
            macd_url = f"{self.alpha_vantage_base}?function=MACD&symbol={symbol}&interval=daily&series_type=close&apikey={self.alpha_vantage_key}"
            macd_response = requests.get(macd_url).json()
            
            indicators = {}
            
            if "Technical Analysis: RSI" in rsi_response:
                latest_rsi = list(rsi_response["Technical Analysis: RSI"].values())[0]
                indicators["rsi"] = float(latest_rsi.get("RSI", 50))
            
            if "Technical Analysis: MACD" in macd_response:
                latest_macd = list(macd_response["Technical Analysis: MACD"].values())[0]
                indicators["macd"] = float(latest_macd.get("MACD", 0))
                indicators["macd_signal"] = float(latest_macd.get("MACD_Signal", 0))
                indicators["macd_histogram"] = float(latest_macd.get("MACD_Hist", 0))
            
            return indicators
        except Exception as e:
            return {}

