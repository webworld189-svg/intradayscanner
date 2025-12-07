"""
News Service
Fetches financial news and performs sentiment analysis
"""

import requests
from typing import Dict, List, Optional
from datetime import datetime, timedelta
import os


class NewsService:
    def __init__(self):
        self.newsapi_key = os.getenv("NEWSAPI_KEY", "")
        self.newsapi_base = "https://newsapi.org/v2"
        self.alpha_vantage_key = os.getenv("ALPHA_VANTAGE_API_KEY", "")
        self.alpha_vantage_base = "https://www.alphavantage.co/query"
    
    async def get_news(self, symbol: str, type: str = "stock") -> Dict:
        """
        Get news articles for a symbol with sentiment analysis
        type: "stock" or "crypto"
        """
        try:
            articles = []
            sentiment_score = 0
            
            # Try NewsAPI first
            if self.newsapi_key:
                articles = await self._get_newsapi_news(symbol, type)
            
            # If no articles, try Alpha Vantage
            if not articles and self.alpha_vantage_key and type == "stock":
                articles = await self._get_alpha_vantage_news(symbol)
            
            # Perform sentiment analysis
            if articles:
                sentiment_score = self._analyze_sentiment(articles)
            
            return {
                "symbol": symbol,
                "articles": articles[:10],  # Limit to 10 most recent
                "total_articles": len(articles),
                "sentiment_score": sentiment_score,
                "sentiment_label": self._get_sentiment_label(sentiment_score)
            }
        except Exception as e:
            return {
                "symbol": symbol,
                "articles": [],
                "total_articles": 0,
                "sentiment_score": 0,
                "sentiment_label": "neutral"
            }
    
    async def _get_newsapi_news(self, symbol: str, type: str) -> List[Dict]:
        """Get news from NewsAPI"""
        try:
            # Build query
            if type == "crypto":
                query = f"{symbol} cryptocurrency OR {symbol} crypto"
            else:
                query = f"{symbol} stock OR {symbol} shares"
            
            url = f"{self.newsapi_base}/everything"
            params = {
                "q": query,
                "language": "en",
                "sortBy": "publishedAt",
                "pageSize": 20,
                "apiKey": self.newsapi_key
            }
            
            response = requests.get(url, params=params, timeout=10)
            
            if response.status_code != 200:
                return []
            
            data = response.json()
            articles = data.get('articles', [])
            
            return [
                {
                    "title": article.get('title', ''),
                    "description": article.get('description', ''),
                    "url": article.get('url', ''),
                    "source": article.get('source', {}).get('name', ''),
                    "published_at": article.get('publishedAt', ''),
                    "image": article.get('urlToImage', '')
                }
                for article in articles
            ]
        except Exception as e:
            return []
    
    async def _get_alpha_vantage_news(self, symbol: str) -> List[Dict]:
        """Get news from Alpha Vantage"""
        try:
            url = f"{self.alpha_vantage_base}?function=NEWS_SENTIMENT&tickers={symbol}&apikey={self.alpha_vantage_key}"
            response = requests.get(url, timeout=10)
            
            if response.status_code != 200:
                return []
            
            data = response.json()
            feed = data.get('feed', [])
            
            return [
                {
                    "title": item.get('title', ''),
                    "description": item.get('summary', ''),
                    "url": item.get('url', ''),
                    "source": item.get('source', ''),
                    "published_at": item.get('time_published', ''),
                    "sentiment_score": float(item.get('overall_sentiment_score', 0))
                }
                for item in feed[:20]
            ]
        except Exception as e:
            return []
    
    def _analyze_sentiment(self, articles: List[Dict]) -> float:
        """
        Simple sentiment analysis based on keywords
        Returns score from -1 (very negative) to 1 (very positive)
        """
        positive_keywords = [
            'surge', 'rally', 'gain', 'up', 'bullish', 'growth', 'profit',
            'increase', 'rise', 'soar', 'jump', 'climb', 'positive', 'strong',
            'outperform', 'beat', 'exceed', 'success', 'breakthrough'
        ]
        
        negative_keywords = [
            'drop', 'fall', 'decline', 'down', 'bearish', 'loss', 'decrease',
            'plunge', 'crash', 'slump', 'negative', 'weak', 'underperform',
            'miss', 'fail', 'concern', 'risk', 'worry', 'crisis'
        ]
        
        total_score = 0
        article_count = 0
        
        for article in articles:
            text = (article.get('title', '') + ' ' + article.get('description', '')).lower()
            
            # Count positive and negative keywords
            positive_count = sum(1 for word in positive_keywords if word in text)
            negative_count = sum(1 for word in negative_keywords if word in text)
            
            # Calculate article sentiment
            if positive_count + negative_count > 0:
                article_sentiment = (positive_count - negative_count) / (positive_count + negative_count)
            else:
                article_sentiment = 0
            
            # If article has sentiment_score from API, use it
            if 'sentiment_score' in article:
                article_sentiment = article['sentiment_score']
            
            total_score += article_sentiment
            article_count += 1
        
        # Average sentiment
        if article_count > 0:
            return total_score / article_count
        return 0
    
    def _get_sentiment_label(self, score: float) -> str:
        """Convert sentiment score to label"""
        if score > 0.3:
            return "very_positive"
        elif score > 0.1:
            return "positive"
        elif score > -0.1:
            return "neutral"
        elif score > -0.3:
            return "negative"
        else:
            return "very_negative"

