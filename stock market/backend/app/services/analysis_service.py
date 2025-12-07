"""
Analysis Service
Performs comprehensive market analysis and calculates 0-15 scoring system
"""

from typing import Dict, Optional
from services.stock_service import StockService
from utils.support_resistance import SupportResistanceAnalyzer
import pandas as pd


class AnalysisService:
    def __init__(self):
        self.stock_service = StockService()
        self.sr_analyzer = SupportResistanceAnalyzer()
    
    async def analyze_stock(self, stock_data: Dict, news_data: Dict) -> Dict:
        """
        Comprehensive stock analysis
        Returns analysis with all indicators
        """
        try:
            # Get technical indicators
            symbol = stock_data.get('symbol', '').replace('.NS', '').replace('.BO', '')
            market = stock_data.get('market', 'US')
            indicators = await self.stock_service.get_technical_indicators(symbol, market)
            
            # Get price data for support/resistance
            chart_data = stock_data.get('chart_data', {})
            prices = chart_data.get('prices', [])
            volumes = chart_data.get('volumes', [])
            
            # Calculate Support/Resistance
            support_resistance = {}
            if len(prices) >= 20:
                support_resistance = self.sr_analyzer.calculate_support_resistance(prices, volumes if volumes else None)
            
            # Calculate trend
            trend = self._determine_trend(prices, indicators.get('sma_20'), indicators.get('sma_50'))
            
            # Calculate volume ratio
            volume_ratio = stock_data.get('volume', 0) / stock_data.get('avg_volume', 1) if stock_data.get('avg_volume', 0) > 0 else 1.0
            
            # Calculate Breakout/Breakdown Probability
            breakout_analysis = {}
            if support_resistance:
                breakout_analysis = self.sr_analyzer.calculate_breakout_probability(
                    stock_data.get('current_price', 0),
                    support_resistance,
                    volume_ratio,
                    trend,
                    indicators.get('rsi', 50)
                )
            
            # Technical Analysis
            technical = {
                "rsi": indicators.get('rsi', 50),
                "macd": indicators.get('macd', 0),
                "macd_signal": indicators.get('macd_signal', 0),
                "macd_histogram": indicators.get('macd_histogram', 0),
                "bollinger_upper": indicators.get('bollinger_upper'),
                "bollinger_lower": indicators.get('bollinger_lower'),
                "bollinger_middle": indicators.get('bollinger_middle'),
                "sma_20": stock_data.get('sma_20'),
                "sma_50": stock_data.get('sma_50'),
                "sma_200": indicators.get('sma_200'),
                "price_vs_sma20": self._compare_price_to_sma(stock_data.get('current_price', 0), stock_data.get('sma_20')),
                "price_vs_sma50": self._compare_price_to_sma(stock_data.get('current_price', 0), stock_data.get('sma_50')),
                "volume_analysis": self._analyze_volume(stock_data.get('volume', 0), stock_data.get('avg_volume', 0)),
                "trend": trend,
                "support_resistance": support_resistance,
                "breakout_analysis": breakout_analysis
            }
            
            # Fundamental Analysis
            fundamental = {
                "pe_ratio": stock_data.get('pe_ratio'),
                "market_cap": stock_data.get('market_cap', 0),
                "dividend_yield": stock_data.get('dividend_yield', 0),
                "52_week_high": stock_data.get('52_week_high', 0),
                "52_week_low": stock_data.get('52_week_low', 0),
                "price_vs_52w_high": self._calculate_percentage(stock_data.get('current_price', 0), stock_data.get('52_week_high', 0)),
                "price_vs_52w_low": self._calculate_percentage(stock_data.get('current_price', 0), stock_data.get('52_week_low', 0))
            }
            
            # News Sentiment
            news_sentiment = {
                "sentiment_score": news_data.get('sentiment_score', 0),
                "sentiment_label": news_data.get('sentiment_label', 'neutral'),
                "total_articles": news_data.get('total_articles', 0),
                "positive_articles": self._count_sentiment_articles(news_data.get('articles', []), 'positive'),
                "negative_articles": self._count_sentiment_articles(news_data.get('articles', []), 'negative'),
                "neutral_articles": self._count_sentiment_articles(news_data.get('articles', []), 'neutral')
            }
            
            return {
                "symbol": stock_data.get('symbol'),
                "technical": technical,
                "fundamental": fundamental,
                "news_sentiment": news_sentiment,
                "price_data": {
                    "current_price": stock_data.get('current_price', 0),
                    "price_change": stock_data.get('price_change', 0),
                    "price_change_percent": stock_data.get('price_change_percent', 0)
                }
            }
        except Exception as e:
            return {}
    
    async def analyze_crypto(self, crypto_data: Dict, news_data: Dict) -> Dict:
        """
        Comprehensive crypto analysis
        """
        try:
            # For crypto, we focus on price action and sentiment
            # Calculate basic technical indicators from price data
            prices = crypto_data.get('chart_data', {}).get('prices', [])
            volumes = crypto_data.get('chart_data', {}).get('volumes', [])
            
            technical = {}
            if len(prices) >= 20:
                # Calculate simple moving averages
                sma_20 = sum(prices[-20:]) / 20
                sma_50 = sum(prices[-50:]) / 50 if len(prices) >= 50 else None
                
                # RSI-like calculation
                price_changes = [prices[i] - prices[i-1] for i in range(1, len(prices))]
                gains = [c for c in price_changes if c > 0]
                losses = [-c for c in price_changes if c < 0]
                
                avg_gain = sum(gains[-14:]) / 14 if len(gains) >= 14 else 0
                avg_loss = sum(losses[-14:]) / 14 if len(losses) >= 14 else 0
                
                rs = avg_gain / avg_loss if avg_loss != 0 else 1
                rsi = 100 - (100 / (1 + rs))
                
                # Calculate Support/Resistance
                support_resistance = self.sr_analyzer.calculate_support_resistance(prices, volumes if volumes else None)
                
                # Calculate trend
                trend = self._determine_trend(prices, sma_20, sma_50)
                
                # Calculate Breakout/Breakdown Probability
                breakout_analysis = {}
                if support_resistance:
                    volume_ratio = 1.0  # Default for crypto
                    breakout_analysis = self.sr_analyzer.calculate_breakout_probability(
                        crypto_data.get('current_price', 0),
                        support_resistance,
                        volume_ratio,
                        trend,
                        rsi
                    )
                
                technical = {
                    "rsi": rsi,
                    "sma_20": sma_20,
                    "sma_50": sma_50,
                    "price_vs_sma20": self._compare_price_to_sma(crypto_data.get('current_price', 0), sma_20),
                    "price_vs_sma50": self._compare_price_to_sma(crypto_data.get('current_price', 0), sma_50) if sma_50 else None,
                    "volume_24h": crypto_data.get('volume_24h', 0),
                    "trend": trend,
                    "support_resistance": support_resistance,
                    "breakout_analysis": breakout_analysis
                }
            
            # Fundamental (crypto-specific)
            fundamental = {
                "market_cap": crypto_data.get('market_cap', 0),
                "circulating_supply": crypto_data.get('circulating_supply', 0),
                "total_supply": crypto_data.get('total_supply', 0),
                "ath": crypto_data.get('ath', 0),
                "atl": crypto_data.get('atl', 0),
                "price_vs_ath": self._calculate_percentage(crypto_data.get('current_price', 0), crypto_data.get('ath', 0)),
                "price_vs_atl": self._calculate_percentage(crypto_data.get('current_price', 0), crypto_data.get('atl', 0))
            }
            
            # News Sentiment
            news_sentiment = {
                "sentiment_score": news_data.get('sentiment_score', 0),
                "sentiment_label": news_data.get('sentiment_label', 'neutral'),
                "total_articles": news_data.get('total_articles', 0),
                "positive_articles": self._count_sentiment_articles(news_data.get('articles', []), 'positive'),
                "negative_articles": self._count_sentiment_articles(news_data.get('articles', []), 'negative'),
                "neutral_articles": self._count_sentiment_articles(news_data.get('articles', []), 'neutral')
            }
            
            return {
                "symbol": crypto_data.get('symbol'),
                "technical": technical,
                "fundamental": fundamental,
                "news_sentiment": news_sentiment,
                "price_data": {
                    "current_price": crypto_data.get('current_price', 0),
                    "price_change_24h": crypto_data.get('price_change_24h', 0),
                    "price_change_percent": crypto_data.get('price_change_percent', 0)
                }
            }
        except Exception as e:
            return {}
    
    def calculate_score(self, analysis: Dict) -> Dict:
        """
        Calculate 0-15 scoring system:
        - Technical Analysis: 0-5 points
        - Fundamental Analysis: 0-5 points
        - News Sentiment: 0-5 points
        """
        technical_score = 0
        fundamental_score = 0
        news_score = 0
        
        technical = analysis.get('technical', {})
        fundamental = analysis.get('fundamental', {})
        news_sentiment = analysis.get('news_sentiment', {})
        
        # Technical Analysis Score (0-5)
        # 1. RSI (0-1 point)
        rsi = technical.get('rsi', 50)
        if 30 <= rsi <= 70:
            technical_score += 0.5
        if 40 <= rsi <= 60:
            technical_score += 0.5
        
        # 2. MACD (0-1 point)
        macd_hist = technical.get('macd_histogram', 0)
        if macd_hist > 0:
            technical_score += 1
        
        # 3. Moving Averages (0-1 point)
        price_vs_sma20 = technical.get('price_vs_sma20')
        price_vs_sma50 = technical.get('price_vs_sma50')
        if price_vs_sma20 == 'above' and price_vs_sma50 == 'above':
            technical_score += 1
        
        # 4. Bollinger Bands / Price Position (0-1 point)
        current_price = analysis.get('price_data', {}).get('current_price', 0)
        bb_upper = technical.get('bollinger_upper')
        bb_lower = technical.get('bollinger_lower')
        if bb_upper and bb_lower:
            bb_range = bb_upper - bb_lower
            if bb_range > 0:
                price_position = (current_price - bb_lower) / bb_range
                if 0.2 <= price_position <= 0.8:  # Not overbought/oversold
                    technical_score += 1
        
        # 5. Volume Analysis (0-1 point)
        volume_analysis = technical.get('volume_analysis', 'normal')
        if volume_analysis == 'high':
            technical_score += 1
        
        # Fundamental Analysis Score (0-5)
        # 1. P/E Ratio (0-1 point) - only for stocks
        pe_ratio = fundamental.get('pe_ratio')
        if pe_ratio:
            if 10 <= pe_ratio <= 25:
                fundamental_score += 1
        
        # 2. Market Cap (0-1 point)
        market_cap = fundamental.get('market_cap', 0)
        if market_cap > 1000000000:  # > 1B
            fundamental_score += 1
        
        # 3. Price vs 52W High/Low (0-1 point)
        price_vs_52w_high = fundamental.get('price_vs_52w_high', 0)
        if 0.7 <= price_vs_52w_high <= 0.95:  # Not at peak, but strong
            fundamental_score += 1
        
        # 4. Dividend Yield (0-1 point) - for stocks
        dividend_yield = fundamental.get('dividend_yield', 0)
        if dividend_yield > 0:
            fundamental_score += 0.5
        if dividend_yield > 0.02:  # > 2%
            fundamental_score += 0.5
        
        # 5. Overall Fundamental Health (0-1 point)
        if market_cap > 0 and (pe_ratio is None or 5 <= pe_ratio <= 30):
            fundamental_score += 1
        
        # News Sentiment Score (0-5)
        sentiment_score = news_sentiment.get('sentiment_score', 0)
        total_articles = news_sentiment.get('total_articles', 0)
        
        # 1-3. Sentiment Score (0-3 points)
        if sentiment_score > 0.3:
            news_score += 3
        elif sentiment_score > 0.1:
            news_score += 2
        elif sentiment_score > -0.1:
            news_score += 1
        
        # 4. Article Volume (0-1 point)
        if total_articles >= 5:
            news_score += 1
        
        # 5. Positive/Negative Ratio (0-1 point)
        positive = news_sentiment.get('positive_articles', 0)
        negative = news_sentiment.get('negative_articles', 0)
        if positive + negative > 0:
            ratio = positive / (positive + negative)
            if ratio > 0.6:
                news_score += 1
        
        return {
            "technical_score": round(technical_score, 2),
            "fundamental_score": round(fundamental_score, 2),
            "news_score": round(news_score, 2),
            "total_score": round(technical_score + fundamental_score + news_score, 2)
        }
    
    def _compare_price_to_sma(self, price: float, sma: Optional[float]) -> Optional[str]:
        """Compare price to SMA"""
        if sma is None or sma == 0:
            return None
        if price > sma:
            return "above"
        elif price < sma:
            return "below"
        return "equal"
    
    def _analyze_volume(self, volume: float, avg_volume: float) -> str:
        """Analyze volume"""
        if avg_volume == 0:
            return "normal"
        ratio = volume / avg_volume
        if ratio > 1.5:
            return "high"
        elif ratio < 0.5:
            return "low"
        return "normal"
    
    def _calculate_percentage(self, value: float, base: float) -> float:
        """Calculate percentage"""
        if base == 0:
            return 0
        return (value / base) * 100
    
    def _count_sentiment_articles(self, articles: list, sentiment: str) -> int:
        """Count articles by sentiment"""
        count = 0
        for article in articles:
            # Simple keyword-based classification
            text = (article.get('title', '') + ' ' + article.get('description', '')).lower()
            if sentiment == 'positive':
                if any(word in text for word in ['surge', 'gain', 'rise', 'up', 'bullish', 'growth']):
                    count += 1
            elif sentiment == 'negative':
                if any(word in text for word in ['drop', 'fall', 'decline', 'down', 'bearish', 'loss']):
                    count += 1
            else:  # neutral
                if not any(word in text for word in ['surge', 'gain', 'rise', 'drop', 'fall', 'decline']):
                    count += 1
        return count
    
    def _determine_trend(self, prices: list, sma_20: Optional[float], sma_50: Optional[float]) -> str:
        """Determine market trend"""
        if len(prices) < 10:
            return "neutral"
        
        current_price = prices[-1]
        
        # Check moving averages
        if sma_20 and sma_50:
            if current_price > sma_20 > sma_50:
                return "uptrend"
            elif current_price < sma_20 < sma_50:
                return "downtrend"
        
        # Check price momentum
        recent_prices = prices[-10:]
        if recent_prices[-1] > recent_prices[0]:
            return "uptrend"
        elif recent_prices[-1] < recent_prices[0]:
            return "downtrend"
        
        return "neutral"

