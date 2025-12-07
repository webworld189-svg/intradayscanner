# 🌍 Real-Time Stock Market APIs - Complete Guide

## 📊 Essential APIs for Worldwide Stock Data

### 1. **Real-Time Stock Data APIs**

#### A. **Alpha Vantage** ⭐ (Recommended - Free Tier Available)
- **URL**: https://www.alphavantage.co/
- **Free Tier**: 5 calls/min, 500 calls/day
- **Paid Plans**: $49.99/month (unlimited)
- **Features**:
  - Real-time & historical stock data
  - Global markets (US, Europe, Asia)
  - Technical indicators (RSI, MACD, etc.)
  - News sentiment
  - Forex, Crypto, Commodities
- **API Key**: https://www.alphavantage.co/support/#api-key
- **Best For**: Technical indicators, global coverage

#### B. **Yahoo Finance (yfinance)** ✅ (Free, No Key Needed)
- **Python Library**: `yfinance`
- **Free**: Yes, unlimited
- **Features**:
  - Real-time prices
  - Historical data
  - US, Indian, Global stocks
  - Crypto support
- **Limitation**: Rate limits (unofficial API)
- **Best For**: Quick data, no API key needed

#### C. **IEX Cloud** ⭐ (Recommended for Production)
- **URL**: https://iexcloud.io/
- **Free Tier**: 50,000 messages/month
- **Paid**: $9/month (1M messages)
- **Features**:
  - Real-time US stock data
  - Historical data
  - News, financials
  - Very reliable
- **API Key**: https://iexcloud.io/console/
- **Best For**: Production apps, US markets

#### D. **Polygon.io** ⭐ (Best for Real-Time)
- **URL**: https://polygon.io/
- **Free Tier**: Limited
- **Paid**: $29/month (starter)
- **Features**:
  - Real-time streaming data
  - Historical data
  - Options, forex, crypto
  - WebSocket support
- **API Key**: https://polygon.io/dashboard/signup
- **Best For**: Real-time streaming, professional trading

#### E. **Twelve Data** ⭐ (Good Free Tier)
- **URL**: https://twelvedata.com/
- **Free Tier**: 800 calls/day
- **Paid**: $7.99/month (unlimited)
- **Features**:
  - Real-time & historical
  - Global markets
  - Technical indicators
  - WebSocket streaming
- **API Key**: https://twelvedata.com/apikey
- **Best For**: Global markets, good free tier

### 2. **Indian Stock Market APIs**

#### A. **NSE India (nsepy)** ✅ (Free)
- **Python Library**: `nsepy`
- **Free**: Yes
- **Features**:
  - NSE/BSE data
  - Historical prices
  - Options data
- **Limitation**: Unofficial, may break
- **Best For**: Indian stocks, free option

#### B. **BSE India API** (Official)
- **URL**: https://www.bseindia.com/
- **Free**: Limited
- **Features**: BSE official data
- **Best For**: Official BSE data

#### C. **Moneycontrol API** (Unofficial)
- **Free**: Yes
- **Features**: Indian market data
- **Best For**: Indian market news

#### D. **Zerodha Kite Connect** ⭐ (Best for Indian Markets)
- **URL**: https://kite.trade/
- **Free**: Yes (with Zerodha account)
- **Features**:
  - Real-time NSE/BSE data
  - Live prices
  - Historical data
  - Options, futures
- **API Key**: https://kite.trade/apps/
- **Best For**: Indian markets, if you have Zerodha account

### 3. **Cryptocurrency APIs**

#### A. **CoinGecko** ✅ (Free, No Key)
- **URL**: https://www.coingecko.com/en/api
- **Free**: Yes, 10-50 calls/min
- **Features**:
  - All cryptocurrencies
  - Historical data
  - Market cap, volume
- **Best For**: Crypto data, free

#### B. **Binance API** ✅ (Free)
- **URL**: https://binance-docs.github.io/apidocs/
- **Free**: Yes
- **Features**:
  - Real-time crypto prices
  - Trading data
  - WebSocket streaming
- **Best For**: Crypto trading data

#### C. **CoinMarketCap API** ⭐
- **URL**: https://coinmarketcap.com/api/
- **Free Tier**: 333 calls/day
- **Paid**: $79/month
- **Features**: Comprehensive crypto data
- **Best For**: Professional crypto data

### 4. **News & Sentiment APIs**

#### A. **NewsAPI** ⭐
- **URL**: https://newsapi.org/
- **Free Tier**: 100 requests/day
- **Paid**: $449/month
- **Features**: Financial news from multiple sources
- **API Key**: https://newsapi.org/register
- **Best For**: News aggregation

#### B. **Alpha Vantage News Sentiment**
- **Included with Alpha Vantage**
- **Features**: News sentiment analysis
- **Best For**: Sentiment scores

#### C. **Finnhub** ⭐
- **URL**: https://finnhub.io/
- **Free Tier**: 60 calls/min
- **Features**:
  - News
  - Earnings calendar
  - Economic indicators
- **API Key**: https://finnhub.io/register
- **Best For**: News + economic data

### 5. **Economic Data APIs**

#### A. **FRED (Federal Reserve)** ✅ (Free)
- **URL**: https://fred.stlouisfed.org/docs/api/
- **Free**: Yes
- **Features**: US economic data
- **Best For**: Economic indicators

#### B. **Trading Economics API**
- **URL**: https://tradingeconomics.com/api
- **Paid**: $50/month
- **Features**: Global economic data
- **Best For**: Comprehensive economic data

### 6. **Options & Derivatives APIs**

#### A. **CBOE (Chicago Board Options Exchange)**
- **Free**: Limited
- **Features**: Options data
- **Best For**: US options

#### B. **Polygon.io** (Also has options)
- **Features**: Options chain data
- **Best For**: Options analysis

---

## 🎯 Recommended API Stack for Your Bot

### **Free Tier Setup** (For Development/Testing):
1. **Alpha Vantage** - Technical indicators, global stocks
2. **yfinance** - Quick stock data (no key)
3. **CoinGecko** - Crypto data (no key)
4. **NewsAPI** - News (100/day free)
5. **nsepy** - Indian stocks (free)

### **Production Setup** (Paid - Best Accuracy):
1. **Polygon.io** - Real-time US stocks ($29/month)
2. **Twelve Data** - Global markets ($7.99/month)
3. **Zerodha Kite** - Indian markets (free with account)
4. **CoinGecko Pro** - Crypto ($129/month) OR Binance API (free)
5. **Finnhub** - News + Economic data (free tier good)
6. **Alpha Vantage** - Technical indicators ($49.99/month)

### **Budget Setup** (Balanced):
1. **IEX Cloud** - US stocks ($9/month)
2. **Twelve Data** - Global markets ($7.99/month)
3. **Alpha Vantage** - Indicators ($49.99/month)
4. **NewsAPI** - News (free tier)
5. **CoinGecko** - Crypto (free)

**Total: ~$67/month**

---

## 📝 API Keys Setup

### Step 1: Get API Keys
1. Visit each API website
2. Sign up for account
3. Generate API key
4. Note rate limits

### Step 2: Add to .env file
```env
# Stock Data APIs
ALPHA_VANTAGE_API_KEY=your_key_here
IEX_CLOUD_API_KEY=your_key_here
POLYGON_API_KEY=your_key_here
TWELVE_DATA_API_KEY=your_key_here

# Indian Markets
ZERODHA_API_KEY=your_key_here
ZERODHA_API_SECRET=your_secret_here

# News
NEWSAPI_KEY=your_key_here
FINNHUB_API_KEY=your_key_here

# Crypto
COINMARKETCAP_API_KEY=your_key_here
```

---

## 🔧 Backend Integration Priority

### Priority 1 (Must Have):
- ✅ **yfinance** - Already integrated (free)
- ✅ **CoinGecko** - Already integrated (free)
- ⭐ **Alpha Vantage** - Add for technical indicators
- ⭐ **NewsAPI** - Already integrated

### Priority 2 (Should Have):
- ⭐ **IEX Cloud** or **Polygon.io** - For US real-time data
- ⭐ **Twelve Data** - For global markets
- ⭐ **Zerodha Kite** - For Indian markets (if possible)

### Priority 3 (Nice to Have):
- **Finnhub** - News + economic data
- **FRED** - Economic indicators
- **Binance API** - Better crypto data

---

## 💰 Cost Estimation

### Free Tier (Development):
- **Cost**: $0/month
- **Limitations**: Rate limits, may not be real-time

### Basic Production:
- **Cost**: ~$20-30/month
- **APIs**: IEX Cloud + Twelve Data + NewsAPI

### Professional:
- **Cost**: ~$100-150/month
- **APIs**: Polygon.io + Alpha Vantage + Finnhub + CoinGecko Pro

---

## 🚀 Next Steps

1. **Start with Free APIs**: yfinance, CoinGecko, NewsAPI
2. **Add Alpha Vantage**: For better indicators
3. **Upgrade to Paid**: When you need real-time data
4. **Monitor Usage**: Track API calls to avoid overages

---

**Note**: Always check API documentation for latest rate limits and pricing!

