# 📈 Stock Market AI Chatbot

Ek powerful AI chatbot jo worldwide stock market, crypto, aur finance se related har question ka answer deta hai. ChatGPT jaisa interface with specialized financial knowledge.

## ✨ Features

- 🤖 **AI Chat Interface** - Natural language conversations about stocks, crypto, markets
- 📊 **Real-time Market Data** - US stocks, Indian stocks (NSE/BSE), Global markets
- 💰 **Cryptocurrency Support** - BTC, ETH, aur sab major coins
- 📰 **News Analysis** - Real-time financial news with sentiment analysis
- 🎯 **0-15 Scoring System** - Technical, Fundamental, aur News sentiment based scoring
- 📈 **Technical Indicators** - RSI, MACD, Moving Averages, Bollinger Bands
- 🎯 **Support & Resistance Levels** - Automatic calculation of key price levels
- 📊 **Breakout/Breakdown Probability** - Probability-based predictions (Up/Down/Sideways)
- 📉 **Trend Analysis** - Uptrend, Downtrend, Sideways detection
- 🌍 **Global Market Coverage** - US, India, Europe, Asia markets
- 💡 **Actionable Insights** - Trading recommendations based on analysis

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+ (for frontend)
- API Keys (see below)

### Backend Setup

1. **Install dependencies:**
```bash
cd backend
pip install -r requirements.txt
```

2. **Setup environment variables:**
```bash
cp .env.example .env
# Edit .env and add your API keys
```

3. **Run backend server:**
```bash
cd backend/app
python main.py
# Or
uvicorn main:app --reload --port 8000
```

Backend will run on `http://localhost:8000`

### Frontend Setup

1. **Install dependencies:**
```bash
cd frontend
npm install
```

2. **Run frontend:**
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## 🔑 Required API Keys

### Free APIs (No key needed)
- **yfinance** - Stock data (no key)
- **CoinGecko** - Crypto data (no key for basic)

### APIs with Free Tier
1. **Alpha Vantage** (Free: 5 calls/min, 500 calls/day)
   - Get from: https://www.alphavantage.co/support/#api-key
   - Used for: Technical indicators, news sentiment

2. **NewsAPI** (Free: 100 requests/day)
   - Get from: https://newsapi.org/register
   - Used for: Financial news

### Paid APIs
3. **OpenAI API** (Required for AI chat)
   - Get from: https://platform.openai.com/api-keys
   - Used for: AI chat responses
   - Cost: ~$0.002 per 1K tokens (GPT-3.5-turbo)

## 📊 Scoring System (0-15)

### Technical Analysis (0-5 points)
- RSI Analysis
- MACD Signals
- Moving Averages
- Bollinger Bands
- Volume Analysis

### Fundamental Analysis (0-5 points)
- P/E Ratio
- Market Cap
- Price vs 52W High/Low
- Dividend Yield
- Overall Health

### News Sentiment (0-5 points)
- Sentiment Score
- Article Volume
- Positive/Negative Ratio

## 🎯 Usage Examples

### Chat Queries:
- "AAPL ka kya haal hai?"
- "Bitcoin ka price kya hai aur kya buy karna chahiye?"
- "Reliance ka analysis do"
- "Tesla stock ka score kya hai?"
- "Global market ka kya trend hai?"
- "Nifty ka support resistance batao"
- "BTC ka breakout probability kya hai?"
- "Dow Jones update and outlook"
- "What is Nifty likely to do today?"
- "BTC short-term trend analysis"

### Analysis Features:
- **Support/Resistance**: Automatic calculation of key price levels
- **Breakout Probability**: % chance of price breaking above resistance
- **Breakdown Probability**: % chance of price breaking below support
- **Sideways Probability**: % chance of range-bound movement
- **Trend Detection**: Uptrend/Downtrend/Sideways identification

### API Endpoints:
- `POST /chat` - Main chat endpoint
- `GET /stock/{symbol}` - Get stock data
- `GET /crypto/{symbol}` - Get crypto data
- `GET /analysis/{symbol}` - Get complete analysis with scoring
- `GET /news/{symbol}` - Get news for symbol

## 🏗️ Project Structure

```
stock-market-chatbot/
├── backend/
│   ├── app/
│   │   ├── main.py (FastAPI server)
│   │   └── services/
│   │       ├── stock_service.py
│   │       ├── crypto_service.py
│   │       ├── news_service.py
│   │       ├── analysis_service.py
│   │       └── ai_service.py
│   ├── requirements.txt
│   └── .env
├── frontend/
│   └── src/
│       ├── components/
│       └── App.js
└── README.md
```

## 🔧 Tech Stack

- **Backend**: FastAPI, Python
- **Frontend**: React.js
- **APIs**: Alpha Vantage, NewsAPI, OpenAI, CoinGecko, yfinance
- **AI**: OpenAI GPT-3.5-turbo / LangChain

## 📝 Notes

- Free APIs have rate limits - for production, consider paid plans
- OpenAI API is required for AI chat - without it, basic responses will be shown
- Indian stocks use `.NS` suffix (NSE) or `.BO` (BSE)
- Crypto symbols: BTC, ETH, BNB, etc.

## 🤝 Contributing

Contributions welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License

---

**Made with ❤️ for Stock Market Enthusiasts**

