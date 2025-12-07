"""
Indian Stock Market Service
Supports multiple paid APIs for NSE/BSE real-time data
"""

import yfinance as yf
import pandas as pd
from typing import Dict, Optional
import requests
import os
import asyncio
from datetime import datetime


class IndianMarketService:
    def __init__(self):
        # API Keys for Indian market services
        self.zerodha_api_key = os.getenv("ZERODHA_API_KEY", "")
        self.zerodha_api_secret = os.getenv("ZERODHA_API_SECRET", "")
        self.zerodha_access_token = os.getenv("ZERODHA_ACCESS_TOKEN", "")
        
        # Dhan API (Indian market paid API)
        self.dhan_api_key = os.getenv("DHAN_API_KEY", "")
        self.dhan_api_secret = os.getenv("DHAN_API_SECRET", "")
        self.dhan_base_url = os.getenv("DHAN_BASE_URL", "https://api.dhan.co")
        
        # Custom paid API (user will provide)
        self.custom_indian_api_key = os.getenv("CUSTOM_INDIAN_API_KEY", "")
        self.custom_indian_api_url = os.getenv("CUSTOM_INDIAN_API_URL", "")
        
        # MarketXLS (if using)
        self.marketxls_api_key = os.getenv("MARKETXLS_API_KEY", "")
        
        # Alpha Vantage (supports Indian stocks)
        self.alpha_vantage_key = os.getenv("ALPHA_VANTAGE_API_KEY", "")
        self.alpha_vantage_base = "https://www.alphavantage.co/query"
    
    async def get_indian_stock_data(
        self,
        symbol: str,
        exchange: str = "NSE",
        prefer_realtime: bool = True
    ) -> Dict:
        """
        Get Indian stock data from multiple sources
        Tries paid APIs first, then free fallbacks
        """
        # Normalize symbol
        symbol = self._normalize_symbol(symbol, exchange)
        
        results = []
        tasks = []
        
        # Try Dhan API first (paid Indian market API)
        if self.dhan_api_key:
            tasks.append(self._get_dhan_data(symbol, exchange))
        
        # Try paid/custom API
        if self.custom_indian_api_key and self.custom_indian_api_url:
            tasks.append(self._get_custom_indian_api(symbol))
        
        # Try Zerodha Kite if available
        if self.zerodha_api_key and self.zerodha_access_token:
            tasks.append(self._get_zerodha_data(symbol))
        
        # Try MarketXLS if available
        if self.marketxls_api_key:
            tasks.append(self._get_marketxls_data(symbol))
        
        # Try Alpha Vantage (supports Indian stocks)
        if self.alpha_vantage_key:
            tasks.append(self._get_alpha_vantage_indian(symbol))
        
        # Always try yfinance as fallback
        tasks.append(self._get_yfinance_indian(symbol))
        
        # Run all tasks in parallel
        results = await asyncio.gather(*tasks, return_exceptions=True)
        
        # Filter valid results
        valid_results = [r for r in results if isinstance(r, dict) and r]
        
        if not valid_results:
            raise Exception(f"No data available for {symbol}")
        
        # Merge and return best data
        return self._merge_indian_data(valid_results, prefer_realtime)
    
    def _normalize_symbol(self, symbol: str, exchange: str) -> str:
        """Normalize Indian stock symbol"""
        symbol = symbol.upper().strip()
        
        # If already has suffix, return as is
        if symbol.endswith('.NS') or symbol.endswith('.BO'):
            return symbol
        
        # Add suffix based on exchange
        if exchange.upper() == 'BSE':
            return f"{symbol}.BO"
        else:
            return f"{symbol}.NS"  # Default to NSE
    
    async def _get_dhan_data(self, symbol: str, exchange: str) -> Optional[Dict]:
        """Get data from Dhan API (Indian market paid API)"""
        try:
            # Remove .NS/.BO suffix
            clean_symbol = symbol.replace('.NS', '').replace('.BO', '')
            
            # Dhan API endpoint for quote
            url = f"{self.dhan_base_url}/api/v1/quote"
            headers = {
                "Authorization": f"Bearer {self.dhan_api_key}",
                "Content-Type": "application/json"
            }
            params = {
                "symbol": clean_symbol,
                "exchange": exchange
            }
            
            response = requests.get(url, headers=headers, params=params, timeout=5)
            
            if response.status_code != 200:
                return None
            
            data = response.json()
            
            # Adjust based on Dhan API response format
            # Common formats: data.price, data.lastPrice, data.closePrice
            price = data.get('price') or data.get('lastPrice') or data.get('closePrice') or data.get('ltp', 0)
            open_price = data.get('open') or data.get('openPrice', 0)
            high = data.get('high') or data.get('highPrice', 0)
            low = data.get('low') or data.get('lowPrice', 0)
            volume = data.get('volume') or data.get('totalVolume', 0)
            change = data.get('change') or data.get('netChange', 0)
            change_percent = data.get('changePercent') or data.get('pctChange', 0)
            
            return {
                "source": "dhan",
                "symbol": symbol,
                "current_price": float(price),
                "open": float(open_price),
                "high": float(high),
                "low": float(low),
                "volume": int(volume),
                "change": float(change),
                "change_percent": float(change_percent),
                "realtime": True,
                "market": "IN"
            }
        except Exception as e:
            return None
    
    async def _get_custom_indian_api(self, symbol: str) -> Optional[Dict]:
        """
        Get data from custom paid Indian market API
        User will provide API details
        """
        try:
            # Remove .NS/.BO suffix for API call
            clean_symbol = symbol.replace('.NS', '').replace('.BO', '')
            
            # Example API call structure (adjust based on your API)
            url = f"{self.custom_indian_api_url}/quote"
            headers = {
                "Authorization": f"Bearer {self.custom_indian_api_key}",
                "Content-Type": "application/json"
            }
            params = {
                "symbol": clean_symbol,
                "exchange": "NSE" if ".NS" in symbol else "BSE"
            }
            
            response = requests.get(url, headers=headers, params=params, timeout=5)
            
            if response.status_code != 200:
                return None
            
            data = response.json()
            
            # Adjust based on your API response format
            return {
                "source": "custom_indian_api",
                "symbol": symbol,
                "current_price": float(data.get('price', data.get('lastPrice', 0))),
                "open": float(data.get('open', data.get('openPrice', 0))),
                "high": float(data.get('high', data.get('highPrice', 0))),
                "low": float(data.get('low', data.get('lowPrice', 0))),
                "volume": int(data.get('volume', data.get('totalVolume', 0))),
                "change": float(data.get('change', data.get('netChange', 0))),
                "change_percent": float(data.get('changePercent', data.get('pctChange', 0))),
                "realtime": True,
                "market": "IN"
            }
        except Exception as e:
            return None
    
    async def _get_zerodha_data(self, symbol: str) -> Optional[Dict]:
        """Get data from Zerodha Kite Connect"""
        try:
            from kiteconnect import KiteConnect
            
            kite = KiteConnect(api_key=self.zerodha_api_key)
            kite.set_access_token(self.zerodha_access_token)
            
            # Remove .NS/.BO suffix
            clean_symbol = symbol.replace('.NS', '').replace('.BO', '')
            exchange = "NSE" if ".NS" in symbol else "BSE"
            
            # Get quote
            quote = kite.quote(f"{exchange}:{clean_symbol}")
            ltp_data = quote.get(f"{exchange}:{clean_symbol", {})
            
            if not ltp_data:
                return None
            
            return {
                "source": "zerodha",
                "symbol": symbol,
                "current_price": float(ltp_data.get('last_price', 0)),
                "open": float(ltp_data.get('ohlc', {}).get('open', 0)),
                "high": float(ltp_data.get('ohlc', {}).get('high', 0)),
                "low": float(ltp_data.get('ohlc', {}).get('low', 0)),
                "volume": int(ltp_data.get('volume', 0)),
                "change": float(ltp_data.get('net_change', 0)),
                "realtime": True,
                "market": "IN"
            }
        except Exception as e:
            return None
    
    async def _get_marketxls_data(self, symbol: str) -> Optional[Dict]:
        """Get data from MarketXLS API"""
        try:
            clean_symbol = symbol.replace('.NS', '').replace('.BO', '')
            
            url = "https://api.marketxls.com/v1/quote"
            params = {
                "symbol": clean_symbol,
                "apikey": self.marketxls_api_key
            }
            
            response = requests.get(url, params=params, timeout=5)
            
            if response.status_code != 200:
                return None
            
            data = response.json()
            
            return {
                "source": "marketxls",
                "symbol": symbol,
                "current_price": float(data.get('price', 0)),
                "open": float(data.get('open', 0)),
                "high": float(data.get('high', 0)),
                "low": float(data.get('low', 0)),
                "volume": int(data.get('volume', 0)),
                "realtime": True,
                "market": "IN"
            }
        except Exception as e:
            return None
    
    async def _get_alpha_vantage_indian(self, symbol: str) -> Optional[Dict]:
        """Get Indian stock data from Alpha Vantage"""
        try:
            # Alpha Vantage uses format: SYMBOL.NS or SYMBOL.BO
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
                "realtime": False,  # Alpha Vantage is delayed
                "market": "IN"
            }
        except Exception as e:
            return None
    
    async def _get_yfinance_indian(self, symbol: str) -> Optional[Dict]:
        """Get Indian stock data from yfinance (fallback)"""
        try:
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
                "realtime": False,
                "market": "IN"
            }
        except Exception as e:
            return None
    
    def _merge_indian_data(self, data_list: list, prefer_realtime: bool) -> Dict:
        """Merge data from multiple sources"""
        if not data_list:
            return {}
        
        # Sort by realtime flag
        if prefer_realtime:
            data_list.sort(key=lambda x: x.get('realtime', False), reverse=True)
        
        # Use best source as base
        base_data = data_list[0].copy()
        
        # Fill missing fields from other sources
        for data in data_list[1:]:
            for key, value in data.items():
                if key not in base_data or base_data[key] is None or base_data[key] == 0:
                    if value and value != 0:
                        base_data[key] = value
        
        # Calculate change if not present
        if 'change' not in base_data or base_data.get('change') is None:
            if 'open' in base_data and base_data['open']:
                base_data['change'] = base_data['current_price'] - base_data['open']
                base_data['change_percent'] = (base_data['change'] / base_data['open'] * 100) if base_data['open'] != 0 else 0
        
        # Add metadata
        base_data['data_sources'] = [d.get('source') for d in data_list]
        base_data['data_quality'] = 'realtime' if any(d.get('realtime') for d in data_list) else 'delayed'
        
        return base_data
    
    async def get_nse_indices(self) -> Dict:
        """Get NSE indices (Nifty, Bank Nifty, etc.)"""
        indices = {
            "NIFTY 50": "NIFTY",
            "NIFTY BANK": "BANKNIFTY",
            "NIFTY IT": "NIFTYIT",
            "NIFTY FMCG": "NIFTYFMCG"
        }
        
        results = {}
        for name, symbol in indices.items():
            try:
                data = await self.get_indian_stock_data(f"{symbol}.NS", "NSE")
                results[name] = {
                    "symbol": symbol,
                    "price": data.get('current_price', 0),
                    "change": data.get('change', 0),
                    "change_percent": data.get('change_percent', 0)
                }
            except:
                pass
        
        return results
    
    async def get_bse_indices(self) -> Dict:
        """Get BSE indices (Sensex, etc.)"""
        indices = {
            "SENSEX": "SENSEX"
        }
        
        results = {}
        for name, symbol in indices.items():
            try:
                data = await self.get_indian_stock_data(f"{symbol}.BO", "BSE")
                results[name] = {
                    "symbol": symbol,
                    "price": data.get('current_price', 0),
                    "change": data.get('change', 0),
                    "change_percent": data.get('change_percent', 0)
                }
            except:
                pass
        
        return results

