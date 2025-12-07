"""
Domain Checker
Checks if user query is related to financial markets, stocks, crypto, etc.
"""

from typing import Tuple


class DomainChecker:
    def __init__(self):
        # Financial market related keywords
        self.financial_keywords = [
            # Stocks & Markets
            'stock', 'share', 'equity', 'nse', 'bse', 'nyse', 'nasdaq',
            'dow', 's&p', 'sp500', 'nifty', 'sensex', 'index', 'indices',
            'trading', 'invest', 'investment', 'portfolio', 'dividend',
            'ipo', 'market', 'bull', 'bear', 'bullish', 'bearish',
            
            # Cryptocurrency
            'crypto', 'bitcoin', 'btc', 'ethereum', 'eth', 'coin',
            'blockchain', 'altcoin', 'defi', 'nft', 'token',
            
            # Financial Terms
            'price', 'volume', 'rsi', 'macd', 'moving average', 'sma', 'ema',
            'support', 'resistance', 'breakout', 'breakdown', 'trend',
            'chart', 'technical', 'fundamental', 'analysis', 'forecast',
            'prediction', 'probability', 'sentiment', 'news',
            
            # Companies & Symbols
            'apple', 'aapl', 'tesla', 'tsla', 'google', 'googl', 'microsoft',
            'msft', 'amazon', 'amzn', 'meta', 'fb', 'reliance', 'tcs', 'infy',
            
            # Economic Terms
            'inflation', 'gdp', 'interest rate', 'fed', 'rbi', 'economy',
            'recession', 'growth', 'earnings', 'revenue', 'profit', 'loss',
            
            # Trading Terms
            'buy', 'sell', 'long', 'short', 'call', 'put', 'option',
            'futures', 'derivative', 'forex', 'fx', 'commodity', 'gold',
            'silver', 'oil', 'crude',
            
            # Indian Market Specific
            'nifty', 'sensex', 'bank nifty', 'midcap', 'smallcap', 'largecap'
        ]
        
        # Non-financial keywords (to detect off-topic queries)
        self.non_financial_keywords = [
            'weather', 'recipe', 'cooking', 'movie', 'music', 'sports',
            'game', 'travel', 'hotel', 'restaurant', 'shopping', 'fashion',
            'health', 'medicine', 'doctor', 'hospital', 'education', 'school',
            'college', 'university', 'science', 'math', 'history', 'geography',
            'politics', 'election', 'government', 'religion', 'philosophy'
        ]
    
    def is_financial_query(self, query: str) -> Tuple[bool, str]:
        """
        Check if query is related to financial markets
        Returns: (is_financial, reason)
        """
        query_lower = query.lower()
        
        # Check for non-financial keywords first
        for keyword in self.non_financial_keywords:
            if keyword in query_lower:
                return False, f"Sorry, I only provide insights on global financial markets, stocks, cryptocurrencies, and related topics. Your query about '{keyword}' is not in my domain."
        
        # Check for financial keywords
        for keyword in self.financial_keywords:
            if keyword in query_lower:
                return True, "Financial query detected"
        
        # If no clear keywords, check query length and context
        # Very short queries might be ambiguous
        if len(query.split()) <= 2:
            # Check if it's a stock symbol
            if query.isupper() and len(query) <= 5:
                return True, "Possible stock symbol"
            return False, "Sorry, I only provide insights on global financial markets, stocks, cryptocurrencies, and related topics. Please ask me about stocks, crypto, market analysis, or trading."
        
        # Default: if unclear, let AI decide but with strict guidelines
        return True, "Unclear query - will be validated by AI"
    
    def get_rejection_message(self, query: str) -> str:
        """Get polite rejection message for non-financial queries"""
        messages = [
            "Sorry, I only provide insights on global financial markets, stocks, cryptocurrencies, and related topics. This question is not in my domain.",
            "I specialize in financial markets, stocks, crypto, and trading analysis. Your question is outside my expertise.",
            "This is not in my domain. I can only help with questions related to stock markets, cryptocurrencies, trading, and financial analysis.",
            "I'm designed to assist with financial markets only. Please ask me about stocks, crypto, market trends, or trading strategies.",
            "Sorry, I only answer questions about financial markets, stocks, indices, cryptocurrencies, and related topics. Your question is outside my scope."
        ]
        
        # Use a simple hash to pick a message (for variety)
        import hashlib
        hash_val = int(hashlib.md5(query.encode()).hexdigest(), 16)
        return messages[hash_val % len(messages)]

