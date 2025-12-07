# 🚀 Quick Start Guide

## Installation Steps

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment (recommended)
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
copy .env.example .env
# Edit .env and add your API keys
```

### 2. Get API Keys

#### Required (for AI chat):
- **OpenAI API Key**: https://platform.openai.com/api-keys
  - Cost: ~$0.002 per 1K tokens
  - Required for AI responses

#### Optional (for enhanced features):
- **Alpha Vantage**: https://www.alphavantage.co/support/#api-key
  - Free tier: 5 calls/min, 500 calls/day
  - For technical indicators
  
- **NewsAPI**: https://newsapi.org/register
  - Free tier: 100 requests/day
  - For financial news

#### Not Required:
- **yfinance**: No key needed (free)
- **CoinGecko**: No key needed for basic usage

### 3. Run Backend

```bash
cd backend/app
python main.py
```

Or with uvicorn:
```bash
cd backend
uvicorn app.main:app --reload --port 8000
```

Backend will run on: `http://localhost:8000`

### 4. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

Frontend will run on: `http://localhost:3000`

## 🎯 First Query

Open `http://localhost:3000` and try:
- "AAPL ka analysis do"
- "Bitcoin ka price aur trend batao"
- "Nifty ka support resistance kya hai?"

## 📊 Features Available

1. **Stock Analysis**: US stocks (AAPL, TSLA, etc.), Indian stocks (RELIANCE.NS, TCS.NS)
2. **Crypto Analysis**: BTC, ETH, and all major cryptocurrencies
3. **Support/Resistance**: Automatic calculation of key levels
4. **Breakout Probability**: % chance of price movement
5. **0-15 Scoring**: Technical + Fundamental + News sentiment
6. **News Analysis**: Real-time financial news with sentiment

## 🔧 Troubleshooting

### Backend not starting?
- Check if port 8000 is available
- Verify all dependencies installed: `pip list`
- Check .env file exists and has API keys

### Frontend not connecting?
- Verify backend is running on port 8000
- Check browser console for errors
- Update API_BASE_URL in frontend/src/App.js if needed

### No AI responses?
- Check OpenAI API key in .env
- Verify API key has credits
- Check backend logs for errors

## 📝 Notes

- Without OpenAI API key, basic responses will be shown (no AI chat)
- Free APIs have rate limits - for production, use paid plans
- Indian stocks need .NS (NSE) or .BO (BSE) suffix

---

**Happy Trading! 📈**

