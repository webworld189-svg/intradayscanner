# 🚀 API Setup Steps - Quick Guide

## Step-by-Step API Integration

### 1. **Alpha Vantage** (Recommended First)

1. Visit: https://www.alphavantage.co/support/#api-key
2. Enter email, get free API key
3. Add to `.env`:
   ```env
   ALPHA_VANTAGE_API_KEY=your_key_here
   ```
4. **Rate Limit**: 5 calls/min, 500/day (free)
5. **Use For**: Technical indicators, global stocks

### 2. **IEX Cloud** (Best for US Stocks)

1. Visit: https://iexcloud.io/console/
2. Sign up, get API key
3. Add to `.env`:
   ```env
   IEX_CLOUD_API_KEY=your_key_here
   ```
4. **Rate Limit**: 50,000 messages/month (free)
5. **Use For**: Real-time US stock data

### 3. **Polygon.io** (Best for Real-Time)

1. Visit: https://polygon.io/dashboard/signup
2. Sign up, get API key
3. Add to `.env`:
   ```env
   POLYGON_API_KEY=your_key_here
   ```
4. **Rate Limit**: Varies by plan
5. **Use For**: Real-time streaming, professional

### 4. **Twelve Data** (Global Markets)

1. Visit: https://twelvedata.com/apikey
2. Sign up, get API key
3. Add to `.env`:
   ```env
   TWELVE_DATA_API_KEY=your_key_here
   ```
4. **Rate Limit**: 800 calls/day (free)
5. **Use For**: Global markets, good free tier

### 5. **NewsAPI** (Already Setup)

1. Visit: https://newsapi.org/register
2. Get API key
3. Add to `.env`:
   ```env
   NEWSAPI_KEY=your_key_here
   ```
4. **Rate Limit**: 100 requests/day (free)

### 6. **Finnhub** (News + Economic Data)

1. Visit: https://finnhub.io/register
2. Get API key
3. Add to `.env`:
   ```env
   FINNHUB_API_KEY=your_key_here
   ```
4. **Rate Limit**: 60 calls/min (free)

### 7. **Zerodha Kite** (Indian Markets - Optional)

1. Visit: https://kite.trade/
2. Create Zerodha account
3. Generate API key: https://kite.trade/apps/
4. Add to `.env`:
   ```env
   ZERODHA_API_KEY=your_key_here
   ZERODHA_API_SECRET=your_secret_here
   ```
5. **Note**: Requires OAuth setup

---

## 📝 Complete .env File Example

```env
# Stock Market APIs
ALPHA_VANTAGE_API_KEY=your_alpha_vantage_key
IEX_CLOUD_API_KEY=your_iex_key
POLYGON_API_KEY=your_polygon_key
TWELVE_DATA_API_KEY=your_twelve_data_key

# Indian Markets
ZERODHA_API_KEY=your_zerodha_key
ZERODHA_API_SECRET=your_zerodha_secret

# News & Economic Data
NEWSAPI_KEY=your_newsapi_key
FINNHUB_API_KEY=your_finnhub_key

# AI
OPENAI_API_KEY=your_openai_key

# Crypto (No key needed for basic)
# CoinGecko and Binance work without keys
```

---

## ✅ Priority Order for Setup

### **Phase 1: Free APIs (Start Here)**
1. ✅ Alpha Vantage (Free)
2. ✅ NewsAPI (Free)
3. ✅ yfinance (Already working, no key)
4. ✅ CoinGecko (Already working, no key)

### **Phase 2: Essential Paid APIs**
1. ⭐ IEX Cloud ($9/month) - US stocks
2. ⭐ Twelve Data ($7.99/month) - Global markets

### **Phase 3: Professional APIs**
1. ⭐⭐ Polygon.io ($29/month) - Real-time streaming
2. ⭐⭐ Alpha Vantage Pro ($49.99/month) - Unlimited calls

---

## 🧪 Testing APIs

After adding keys, test with:

```python
# Test Alpha Vantage
import requests
url = "https://www.alphavantage.co/query"
params = {
    "function": "GLOBAL_QUOTE",
    "symbol": "AAPL",
    "apikey": "YOUR_KEY"
}
response = requests.get(url, params=params)
print(response.json())
```

---

## 📊 API Comparison

| API | Free Tier | Paid | Best For |
|-----|-----------|------|----------|
| Alpha Vantage | 500/day | $49.99/mo | Indicators |
| IEX Cloud | 50K/mo | $9/mo | US Stocks |
| Polygon.io | Limited | $29/mo | Real-time |
| Twelve Data | 800/day | $7.99/mo | Global |
| yfinance | Unlimited | Free | Quick data |
| CoinGecko | Unlimited | Free | Crypto |

---

## 🎯 Recommended Setup for Your Bot

### **Minimum (Free):**
- Alpha Vantage
- NewsAPI
- yfinance
- CoinGecko

### **Recommended ($17/month):**
- IEX Cloud ($9)
- Twelve Data ($7.99)
- Alpha Vantage (free tier)
- NewsAPI (free tier)

### **Professional ($100+/month):**
- Polygon.io ($29)
- Alpha Vantage Pro ($49.99)
- Finnhub Pro ($20)
- CoinGecko Pro ($129)

---

**Start with free APIs, then upgrade as needed!** 🚀

