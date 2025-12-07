"""
Prediction Enhancement Service
Uses multiple data sources to make predictions stronger and more reliable
"""

import requests
import os
from typing import Dict, Optional, List
from datetime import datetime, timedelta
import asyncio


class PredictionEnhancementService:
    def __init__(self):
        # Technical Indicators APIs
        self.alpha_vantage_key = os.getenv("ALPHA_VANTAGE_API_KEY", "")
        self.twelve_data_key = os.getenv("TWELVE_DATA_API_KEY", "")
        
        # Economic Data APIs
        self.fred_api_key = os.getenv("FRED_API_KEY", "")  # Free
        self.fred_base = "https://api.stlouisfed.org/fred"
        
        # Sentiment APIs
        self.finnhub_key = os.getenv("FINNHUB_API_KEY", "")
        self.finnhub_base = "https://finnhub.io/api/v1"
        
        # News APIs (multiple sources)
        self.newsapi_key = os.getenv("NEWSAPI_KEY", "")
        self.newsapi_base = "https://newsapi.org/v2"
    
    async def enhance_prediction(
        self,
        symbol: str,
        market_type: str = "stock",
        base_data: Optional[Dict] = None
    ) -> Dict:
        """
        Enhance prediction with multiple data sources
        Makes predictions stronger and more reliable
        """
        enhancement_data = {
            "technical_indicators": {},
            "economic_indicators": {},
            "sentiment_data": {},
            "news_sentiment": {},
            "historical_patterns": {},
            "confidence_score": 0.0
        }
        
        # Get data from multiple sources in parallel
        tasks = []
        
        # Technical indicators
        if self.alpha_vantage_key:
            tasks.append(self._get_alpha_vantage_indicators(symbol))
        if self.twelve_data_key:
            tasks.append(self._get_twelve_data_indicators(symbol))
        
        # Economic indicators (for market context)
        if self.fred_api_key:
            tasks.append(self._get_economic_indicators())
        
        # Sentiment data
        if self.finnhub_key:
            tasks.append(self._get_finnhub_sentiment(symbol))
        
        # News sentiment (multiple sources)
        tasks.append(self._get_multi_source_news_sentiment(symbol, market_type))
        
        # Run all tasks
        results = await asyncio.gather(*tasks, return_exceptions=True)
        
        # Process results
        for result in results:
            if isinstance(result, dict):
                if 'technical' in result:
                    enhancement_data['technical_indicators'].update(result['technical'])
                if 'economic' in result:
                    enhancement_data['economic_indicators'].update(result['economic'])
                if 'sentiment' in result:
                    enhancement_data['sentiment_data'].update(result['sentiment'])
                if 'news' in result:
                    enhancement_data['news_sentiment'].update(result['news'])
        
        # Calculate confidence score
        enhancement_data['confidence_score'] = self._calculate_confidence(enhancement_data)
        
        return enhancement_data
    
    async def _get_alpha_vantage_indicators(self, symbol: str) -> Dict:
        """Get technical indicators from Alpha Vantage"""
        try:
            indicators = {}
            
            # RSI
            rsi_url = f"https://www.alphavantage.co/query"
            rsi_params = {
                "function": "RSI",
                "symbol": symbol,
                "interval": "daily",
                "time_period": 14,
                "series_type": "close",
                "apikey": self.alpha_vantage_key
            }
            rsi_response = requests.get(rsi_url, params=rsi_params, timeout=5)
            if rsi_response.status_code == 200:
                rsi_data = rsi_response.json()
                if "Technical Analysis: RSI" in rsi_data:
                    latest = list(rsi_data["Technical Analysis: RSI"].values())[0]
                    indicators['rsi'] = float(latest.get("RSI", 50))
            
            # MACD
            macd_params = {
                "function": "MACD",
                "symbol": symbol,
                "interval": "daily",
                "series_type": "close",
                "apikey": self.alpha_vantage_key
            }
            macd_response = requests.get(rsi_url, params=macd_params, timeout=5)
            if macd_response.status_code == 200:
                macd_data = macd_response.json()
                if "Technical Analysis: MACD" in macd_data:
                    latest = list(macd_data["Technical Analysis: MACD"].values())[0]
                    indicators['macd'] = float(latest.get("MACD", 0))
                    indicators['macd_signal'] = float(latest.get("MACD_Signal", 0))
            
            return {"technical": indicators}
        except:
            return {}
    
    async def _get_twelve_data_indicators(self, symbol: str) -> Dict:
        """Get technical indicators from Twelve Data"""
        try:
            url = f"https://api.twelvedata.com/rsi"
            params = {
                "symbol": symbol,
                "interval": "1day",
                "time_period": 14,
                "apikey": self.twelve_data_key
            }
            response = requests.get(url, params=params, timeout=5)
            
            if response.status_code == 200:
                data = response.json()
                return {
                    "technical": {
                        "rsi_twelve": float(data.get('values', [{}])[0].get('rsi', 50)) if data.get('values') else 50
                    }
                }
            return {}
        except:
            return {}
    
    async def _get_economic_indicators(self) -> Dict:
        """Get economic indicators from FRED (Free)"""
        try:
            # Get VIX (Volatility Index) - market fear indicator
            vix_url = f"{self.fred_base}/series/observations"
            vix_params = {
                "series_id": "VIXCLS",
                "api_key": self.fred_api_key,
                "file_type": "json",
                "limit": 1,
                "sort_order": "desc"
            }
            response = requests.get(vix_url, params=vix_params, timeout=5)
            
            if response.status_code == 200:
                data = response.json()
                if data.get('observations'):
                    vix_value = float(data['observations'][0].get('value', 20))
                    return {
                        "economic": {
                            "vix": vix_value,
                            "market_fear": "high" if vix_value > 30 else "moderate" if vix_value > 20 else "low"
                        }
                    }
            return {}
        except:
            return {}
    
    async def _get_finnhub_sentiment(self, symbol: str) -> Dict:
        """Get sentiment from Finnhub"""
        try:
            url = f"{self.finnhub_base}/news-sentiment"
            params = {
                "symbol": symbol,
                "token": self.finnhub_key
            }
            response = requests.get(url, params=params, timeout=5)
            
            if response.status_code == 200:
                data = response.json()
                return {
                    "sentiment": {
                        "finnhub_sentiment": data.get('sentiment', 0),
                        "buzz": data.get('buzz', {}).get('articlesInLastWeek', 0)
                    }
                }
            return {}
        except:
            return {}
    
    async def _get_multi_source_news_sentiment(self, symbol: str, market_type: str) -> Dict:
        """Get news sentiment from multiple sources"""
        try:
            sentiments = []
            
            # NewsAPI
            if self.newsapi_key:
                query = f"{symbol} {'stock' if market_type == 'stock' else 'crypto'}"
                url = f"{self.newsapi_base}/everything"
                params = {
                    "q": query,
                    "language": "en",
                    "sortBy": "publishedAt",
                    "pageSize": 10,
                    "apiKey": self.newsapi_key
                }
                response = requests.get(url, params=params, timeout=5)
                
                if response.status_code == 200:
                    articles = response.json().get('articles', [])
                    # Simple sentiment analysis
                    positive = sum(1 for a in articles if any(word in a.get('title', '').lower() 
                        for word in ['surge', 'gain', 'rise', 'up', 'bullish']))
                    negative = sum(1 for a in articles if any(word in a.get('title', '').lower() 
                        for word in ['drop', 'fall', 'decline', 'down', 'bearish']))
                    
                    if positive + negative > 0:
                        sentiment = (positive - negative) / (positive + negative)
                        sentiments.append(sentiment)
            
            # Calculate average sentiment
            avg_sentiment = sum(sentiments) / len(sentiments) if sentiments else 0
            
            return {
                "news": {
                    "multi_source_sentiment": avg_sentiment,
                    "sources_used": len(sentiments)
                }
            }
        except:
            return {}
    
    def _calculate_confidence(self, enhancement_data: Dict) -> float:
        """Calculate confidence score based on data quality"""
        confidence = 0.0
        
        # Technical indicators present
        if enhancement_data.get('technical_indicators'):
            confidence += 0.3
        
        # Economic indicators present
        if enhancement_data.get('economic_indicators'):
            confidence += 0.2
        
        # Sentiment data present
        if enhancement_data.get('sentiment_data'):
            confidence += 0.2
        
        # News sentiment present
        if enhancement_data.get('news_sentiment'):
            confidence += 0.2
        
        # Multiple sources
        sources_count = sum([
            len(enhancement_data.get('technical_indicators', {})),
            len(enhancement_data.get('economic_indicators', {})),
            len(enhancement_data.get('sentiment_data', {})),
            len(enhancement_data.get('news_sentiment', {}))
        ])
        
        if sources_count > 5:
            confidence += 0.1
        
        return min(confidence, 1.0)

