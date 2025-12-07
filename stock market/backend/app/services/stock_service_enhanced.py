"""
Enhanced Stock Service with Multiple API Providers
Supports real-time data from multiple sources for accuracy
"""

import yfinance as yf
import pandas as pd
from datetime import datetime, timedelta
from typing import Dict, Optional, List
import requests
import os
import asyncio


class EnhancedStockService:
    def __init__(self):
        # API Keys
        self.alpha_vantage_key = os.getenv("ALPHA_VANTAGE_API_KEY", "")
        self.iex_cloud_key = os.getenv("IEX_CLOUD_API_KEY", "")
        self.polygon_key = os.getenv("POLYGON_API_KEY", "")
        self.twelve_data_key = os.getenv("TWELVE_DATA_API_KEY", "")
        self.zerodha_api_key = os.getenv("ZERODHA_API_KEY", "")
        self.zerodha_api_secret = os.getenv("ZERODHA_API_SECRET", "")
        self.finnhub_key = os.getenv("FINNHUB_API_KEY", "")
        
        # API Base URLs
        self.alpha_vantage_base = "https://www.alphavantage.co/query"
        self.iex_base = "https://cloud.iexapis.com/stable"
        self.polygon_base = "https://api.polygon.io/v2"
        self.twelve_data_base = "https://api.twelvedata.com"
        self.finnhub_base = "https://finnhub.io/api/v1"
    
    async def get_stock_data_multi_source(
        self,
        symbol: str,
        market: str = "US",
        prefer_realtime: bool = True
    ) -> Dict:
        """
        Get stock data from multiple sources for accuracy
        Tries multiple APIs and returns best available data
        """
        results = []
        
        # Try multiple sources in parallel
        tasks = []
        
        if market == "US":
            # US Market Sources
            if self.polygon_key and prefer_realtime:
                tasks.append(self._get_polygon_data(symbol))
            if self.iex_cloud_key:
                tasks.append(self._get_iex_data(symbol))
            if self.twelve_data_key:
                tasks.append(self._get_twelve_data(symbol))
            if self.alpha_vantage_key:
                tasks.append(self._get_alpha_vantage_data(symbol))
        
        # Always try yfinance as fallback
        tasks.append(self._get_yfinance_data(symbol, market))
        
        # Run all tasks in parallel
        results = await asyncio.gather(*tasks, return_exceptions=True)
        
        # Filter out errors and get best result
        valid_results = [r for r in results if isinstance(r, dict) and r]
        
        if not valid_results:
            raise Exception("No data available from any source")
        
        # Merge results, prioritizing real-time sources
        return self._merge_stock_data(valid_results, prefer_realtime)
    
    async def _get_polygon_data(self, symbol: str) -> Optional[Dict]:
        """Get data from Polygon.io (Best for real-time US stocks)"""
        try:
            # Get latest quote
            url = f"{self.polygon_base}/aggs/ticker/{symbol}/prev"
            params = {"apikey": self.polygon_key}
            
            response = requests.get(url, params=params, timeout=5)
            if response.status_code != 200:
                return None
            
            data = response.json()
            if data.get('status') != 'OK' or not data.get('results'):
                return None
            
            result = data['results'][0]
            
            return {
                "source": "polygon",
                "symbol": symbol,
                "current_price": result.get('c', 0),  # Close price
                "open": result.get('o', 0),
                "high": result.get('h', 0),
                "low": result.get('l', 0),
                "volume": result.get('v', 0),
                "timestamp": result.get('t', 0),
                "realtime": True
            }
        except Exception as e:
            return None
    
    async def _get_iex_data(self, symbol: str) -> Optional[Dict]:
        """Get data from IEX Cloud (Good for US stocks)"""
        try:
            url = f"{self.iex_base}/stock/{symbol}/quote"
            params = {"token": self.iex_cloud_key}
            
            response = requests.get(url, params=params, timeout=5)
            if response.status_code != 200:
                return None
            
            data = response.json()
            
            return {
                "source": "iex",
                "symbol": data.get('symbol', symbol),
                "current_price": data.get('latestPrice', 0),
                "open": data.get('open', 0),
                "high": data.get('high', 0),
                "low": data.get('low', 0),
                "volume": data.get('volume', 0),
                "market_cap": data.get('marketCap', 0),
                "pe_ratio": data.get('peRatio', None),
                "52_week_high": data.get('week52High', 0),
                "52_week_low": data.get('week52Low', 0),
                "realtime": True
            }
        except Exception as e:
            return None
    
    async def _get_twelve_data(self, symbol: str) -> Optional[Dict]:
        """Get data from Twelve Data (Global markets)"""
        try:
            url = f"{self.twelve_data_base}/price"
            params = {
                "symbol": symbol,
                "apikey": self.twelve_data_key
            }
            
            response = requests.get(url, params=params, timeout=5)
            if response.status_code != 200:
                return None
            
            price_data = response.json()
            
            # Get quote data
            quote_url = f"{self.twelve_data_base}/quote"
            quote_response = requests.get(quote_url, params=params, timeout=5)
            quote_data = quote_response.json() if quote_response.status_code == 200 else {}
            
            return {
                "source": "twelve_data",
                "symbol": symbol,
                "current_price": float(price_data.get('price', 0)),
                "open": float(quote_data.get('open', 0)) if quote_data.get('open') else None,
                "high": float(quote_data.get('high', 0)) if quote_data.get('high') else None,
                "low": float(quote_data.get('low', 0)) if quote_data.get('low') else None,
                "volume": int(quote_data.get('volume', 0)) if quote_data.get('volume') else None,
                "realtime": True
            }
        except Exception as e:
            return None
    
    async def _get_alpha_vantage_data(self, symbol: str) -> Optional[Dict]:
        """Get data from Alpha Vantage"""
        try:
            url = f"{self.alpha_vantage_base}"
            params = {
                "function": "GLOBAL_QUOTE",
                "symbol": symbol,
                "apikey": self.alpha_vantage_key
            }
            
            response = requests.get(url, params=params, timeout=5)
            if response.status_code != 200:
                return None
            
            data = response.json()
            quote = data.get('Global Quote', {})
            
            if not quote:
                return None
            
            return {
                "source": "alpha_vantage",
                "symbol": quote.get('01. symbol', symbol),
                "current_price": float(quote.get('05. price', 0)),
                "open": float(quote.get('02. open', 0)),
                "high": float(quote.get('03. high', 0)),
                "low": float(quote.get('04. low', 0)),
                "volume": int(quote.get('06. volume', 0)),
                "change": float(quote.get('09. change', 0)),
                "change_percent": float(quote.get('10. change percent', '0%').replace('%', '')),
                "realtime": True
            }
        except Exception as e:
            return None
    
    async def _get_yfinance_data(self, symbol: str, market: str) -> Optional[Dict]:
        """Get data from yfinance (fallback)"""
        try:
            if market == "IN" and not symbol.endswith(".NS") and not symbol.endswith(".BO"):
                symbol = f"{symbol}.NS"
            
            ticker = yf.Ticker(symbol)
            info = ticker.info
            hist = ticker.history(period="1d")
            
            if hist.empty:
                return None
            
            current_price = info.get('currentPrice') or info.get('regularMarketPrice') or hist['Close'].iloc[-1]
            
            return {
                "source": "yfinance",
                "symbol": symbol,
                "current_price": float(current_price),
                "open": float(hist['Open'].iloc[-1]),
                "high": float(hist['High'].iloc[-1]),
                "low": float(hist['Low'].iloc[-1]),
                "volume": int(hist['Volume'].iloc[-1]),
                "market_cap": info.get('marketCap', 0),
                "pe_ratio": info.get('trailingPE', None),
                "realtime": False  # yfinance is delayed
            }
        except Exception as e:
            return None
    
    def _merge_stock_data(self, data_list: List[Dict], prefer_realtime: bool) -> Dict:
        """Merge data from multiple sources, prioritizing real-time"""
        if not data_list:
            return {}
        
        # Sort by realtime flag
        if prefer_realtime:
            data_list.sort(key=lambda x: x.get('realtime', False), reverse=True)
        
        # Use first (best) source as base
        base_data = data_list[0].copy()
        
        # Fill missing fields from other sources
        for data in data_list[1:]:
            for key, value in data.items():
                if key not in base_data or base_data[key] is None or base_data[key] == 0:
                    if value and value != 0:
                        base_data[key] = value
        
        # Calculate price change if not present
        if 'change' not in base_data or base_data.get('change') is None:
            if 'open' in base_data and base_data['open']:
                base_data['change'] = base_data['current_price'] - base_data['open']
                base_data['change_percent'] = (base_data['change'] / base_data['open'] * 100) if base_data['open'] != 0 else 0
        
        # Add metadata
        base_data['data_sources'] = [d.get('source') for d in data_list]
        base_data['data_quality'] = 'realtime' if any(d.get('realtime') for d in data_list) else 'delayed'
        
        return base_data
    
    async def get_indian_stock_data(self, symbol: str) -> Dict:
        """Get Indian stock data (NSE/BSE)"""
        # Try Zerodha Kite if available
        if self.zerodha_api_key:
            try:
                return await self._get_zerodha_data(symbol)
            except:
                pass
        
        # Fallback to yfinance
        return await self._get_yfinance_data(symbol, "IN")
    
    async def _get_zerodha_data(self, symbol: str) -> Optional[Dict]:
        """Get data from Zerodha Kite API"""
        try:
            from kiteconnect import KiteConnect
            
            kite = KiteConnect(api_key=self.zerodha_api_key)
            # Note: Requires access token (OAuth flow needed)
            # This is a placeholder - full implementation needs OAuth
            
            # For now, return None to use fallback
            return None
        except Exception as e:
            return None

