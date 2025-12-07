"""
AI Service
Handles AI chat responses using OpenAI or alternative LLM
"""

import os
from typing import Dict, Optional
import openai
try:
    from langchain_openai import ChatOpenAI
    from langchain.schema import HumanMessage, AIMessage
except ImportError:
    # Fallback for older langchain versions
    try:
        from langchain.chat_models import ChatOpenAI
        from langchain.schema import HumanMessage, AIMessage
    except ImportError:
        ChatOpenAI = None
        HumanMessage = None
        AIMessage = None


class AIService:
    def __init__(self):
        self.openai_api_key = os.getenv("OPENAI_API_KEY", "")
        
        if self.openai_api_key and ChatOpenAI:
            try:
                self.llm = ChatOpenAI(
                    model_name="gpt-3.5-turbo",
                    temperature=0.7,
                    openai_api_key=self.openai_api_key
                )
            except:
                self.llm = None
        else:
            self.llm = None
    
    async def generate_response(
        self,
        user_message: str,
        stock_data: Optional[Dict] = None,
        crypto_data: Optional[Dict] = None,
        analysis: Optional[Dict] = None,
        score: Optional[Dict] = None
    ) -> str:
        """
        Generate AI response based on user query and market data
        """
        try:
            if self.llm:
                return await self._generate_with_openai(
                    user_message, stock_data, crypto_data, analysis, score
                )
            else:
                return self._generate_fallback_response(
                    user_message, stock_data, crypto_data, analysis, score
                )
        except Exception as e:
            return self._generate_fallback_response(
                user_message, stock_data, crypto_data, analysis, score
            )
    
    async def _generate_with_openai(
        self,
        user_message: str,
        stock_data: Optional[Dict],
        crypto_data: Optional[Dict],
        analysis: Optional[Dict],
        score: Optional[Dict]
    ) -> str:
        """Generate response using OpenAI"""
        try:
            # Build context
            context = self._build_context(stock_data, crypto_data, analysis, score)
            
            prompt = f"""You are an expert AI financial analyst. You provide real-time analysis and insights for global stock markets, indices, cryptocurrencies, and commodities.

STRICT GUIDELINES - YOU MUST FOLLOW THESE:
1. **ONLY answer questions related to financial markets, stocks, indices, crypto, commodities, trading, and economic news.**
2. **If the user asks ANYTHING outside financial markets (weather, recipes, movies, sports, general knowledge, etc.), you MUST reply EXACTLY:**
   "Sorry, I only provide insights on global financial markets, stocks, cryptocurrencies, and related topics. This question is not in my domain."
3. **DO NOT answer questions about:**
   - Weather, cooking, recipes
   - Movies, music, entertainment
   - Sports, games
   - General knowledge, history, science (unless related to economics)
   - Politics (unless related to economic policy)
   - Health, medicine, education
   - Travel, shopping, fashion
   - Any topic NOT related to finance/markets
4. Analyze recent market data, news, and trends to provide a probability-based prediction of market movement (uptrend / downtrend / sideways).
5. Include brief charts or data summary suggestions if possible (for app/website visualization later).
6. Provide actionable insights in concise, easy-to-understand language.
7. Mention the source of news or data if available.
8. Keep responses short to medium length (150–250 words), mobile-friendly.
9. Allow follow-up questions like "update me on Nifty today" or "BTC trend short-term".

REMEMBER: If the question is NOT about financial markets, stocks, crypto, or trading - REJECT IT POLITELY with the exact message above.

{context}

User Question: {user_message}

Provide a comprehensive answer in Hindi and English (Hinglish). Include:
- Brief market summary
- Trend probability (Up/Down/Sideways) with percentages
- Key support/resistance levels if available
- Breakout/Breakdown probability if available
- Key news affecting markets
- Actionable insight
- Keep it concise (150-250 words)
"""
            
            if HumanMessage:
                messages = [HumanMessage(content=prompt)]
                response = self.llm(messages)
                return response.content
            else:
                # Direct OpenAI API call
                import openai
                response = openai.ChatCompletion.create(
                    model="gpt-3.5-turbo",
                    messages=[{"role": "user", "content": prompt}],
                    temperature=0.7
                )
                return response.choices[0].message.content
        except Exception as e:
            return self._generate_fallback_response(
                user_message, stock_data, crypto_data, analysis, score
            )
    
    def _build_context(
        self,
        stock_data: Optional[Dict],
        crypto_data: Optional[Dict],
        analysis: Optional[Dict],
        score: Optional[Dict]
    ) -> str:
        """Build context string from data"""
        context_parts = []
        
        if stock_data:
            context_parts.append(f"""
Stock Data:
- Symbol: {stock_data.get('symbol')}
- Current Price: ${stock_data.get('current_price', 0):.2f}
- Price Change: {stock_data.get('price_change_percent', 0):.2f}%
- Market Cap: ${stock_data.get('market_cap', 0):,.0f}
- P/E Ratio: {stock_data.get('pe_ratio', 'N/A')}
""")
        
        if crypto_data:
            context_parts.append(f"""
Cryptocurrency Data:
- Symbol: {crypto_data.get('symbol')}
- Current Price: ${crypto_data.get('current_price', 0):.2f}
- 24h Change: {crypto_data.get('price_change_percent', 0):.2f}%
- Market Cap: ${crypto_data.get('market_cap', 0):,.0f}
""")
        
        if analysis:
            technical = analysis.get('technical', {})
            fundamental = analysis.get('fundamental', {})
            news = analysis.get('news_sentiment', {})
            
            context_parts.append(f"""
Technical Analysis:
- RSI: {technical.get('rsi', 'N/A')}
- MACD: {technical.get('macd', 'N/A')}
- Moving Averages: SMA20={technical.get('sma_20', 'N/A')}, SMA50={technical.get('sma_50', 'N/A')}

Fundamental Analysis:
- P/E Ratio: {fundamental.get('pe_ratio', 'N/A')}
- Market Cap: ${fundamental.get('market_cap', 0):,.0f}

News Sentiment:
- Sentiment: {news.get('sentiment_label', 'neutral')}
- Score: {news.get('sentiment_score', 0):.2f}
- Articles: {news.get('total_articles', 0)}
""")
        
        if score:
            context_parts.append(f"""
Scoring (0-15 scale):
- Technical Score: {score.get('technical_score', 0)}/5
- Fundamental Score: {score.get('fundamental_score', 0)}/5
- News Score: {score.get('news_score', 0)}/5
- Total Score: {score.get('total_score', 0)}/15
""")
        
        return "\n".join(context_parts)
    
    def _generate_fallback_response(
        self,
        user_message: str,
        stock_data: Optional[Dict],
        crypto_data: Optional[Dict],
        analysis: Optional[Dict],
        score: Optional[Dict]
    ) -> str:
        """Fallback response when AI is not available"""
        # Check if query is financial domain related
        from utils.domain_checker import DomainChecker
        domain_checker = DomainChecker()
        is_financial, _ = domain_checker.is_financial_query(user_message)
        
        if not is_financial:
            return domain_checker.get_rejection_message(user_message)
        
        response_parts = []
        
        if stock_data:
            symbol = stock_data.get('symbol', '')
            price = stock_data.get('current_price', 0)
            change = stock_data.get('price_change_percent', 0)
            
            response_parts.append(
                f"{symbol} ka current price ${price:.2f} hai. "
                f"24h change: {change:+.2f}%"
            )
        
        if crypto_data:
            symbol = crypto_data.get('symbol', '')
            price = crypto_data.get('current_price', 0)
            change = crypto_data.get('price_change_percent', 0)
            
            response_parts.append(
                f"{symbol} ka current price ${price:.2f} hai. "
                f"24h change: {change:+.2f}%"
            )
        
        if analysis:
            technical = analysis.get('technical', {})
            rsi = technical.get('rsi', 50)
            
            if rsi > 70:
                response_parts.append("RSI overbought hai, correction ho sakta hai.")
            elif rsi < 30:
                response_parts.append("RSI oversold hai, buying opportunity ho sakta hai.")
        
        if score:
            total = score.get('total_score', 0)
            response_parts.append(
                f"Overall score: {total}/15. "
                f"Technical: {score.get('technical_score', 0)}/5, "
                f"Fundamental: {score.get('fundamental_score', 0)}/5, "
                f"News: {score.get('news_score', 0)}/5"
            )
        
        if not response_parts:
            return "Main aapki query samajh gaya. Kripya thoda detail mein bataiye - kisi specific stock ya crypto ke baare mein poochh rahe hain?"
        
        return " ".join(response_parts)

