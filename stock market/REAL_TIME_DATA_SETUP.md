# 🌍 Real-Time Stock Data Setup - Complete Guide

## 🎯 Goal
Bot ko worldwide stocks ka **accurate real-time data** milna chahiye with **real probability** calculations.

---

## 📋 Required APIs (Priority Order)

### **Tier 1: Must Have (Free/Cheap)**
1. ✅ **Alpha Vantage** - Free (500 calls/day)
   - Technical indicators
   - Global stocks
   - **Setup**: https://www.alphavantage.co/support/#api-key

2. ✅ **IEX Cloud** - $9/month (50K messages free)
   - Real-time US stocks
   - Very reliable
   - **Setup**: https://iexcloud.io/console/

3. ✅ **Twelve Data** - $7.99/month (800 calls/day free)
   - Global markets
   - Good free tier
   - **Setup**: https://twelvedata.com/apikey

### **Tier 2: Should Have**
4. ⭐ **Polygon.io** - $29/month
   - Best for real-time streaming
   - Professional grade
   - **Setup**: https://polygon.io/dashboard/signup

5. ⭐ **Finnhub** - Free (60 calls/min)
   - News + Economic data
   - **Setup**: https://finnhub.io/register

### **Tier 3: Nice to Have**
6. ⭐⭐ **Zerodha Kite** - Free (with account)
   - Indian markets (NSE/BSE)
   - **Setup**: https://kite.trade/apps/

---

## 🚀 Quick Setup (5 Minutes)

### Step 1: Get Free API Keys
```bash
# 1. Alpha Vantage (Free)
Visit: https://www.alphavantage.co/support/#api-key
Get key → Add to .env

# 2. IEX Cloud (Free tier)
Visit: https://iexcloud.io/console/
Sign up → Get key → Add to .env

# 3. Twelve Data (Free tier)
Visit: https://twelvedata.com/apikey
Sign up → Get key → Add to .env
```

### Step 2: Update .env File
```env
# Stock Data APIs
ALPHA_VANTAGE_API_KEY=your_key_here
IEX_CLOUD_API_KEY=your_key_here
TWELVE_DATA_API_KEY=your_key_here

# News
NEWSAPI_KEY=your_key_here
FINNHUB_API_KEY=your_key_here

# AI
OPENAI_API_KEY=your_key_here
```

### Step 3: Backend Already Updated!
- ✅ `EnhancedStockService` ready
- ✅ Multi-source data fetching
- ✅ Automatic fallback
- ✅ Real-time priority

---

## 💰 Cost Breakdown

### **Free Setup** (Development)
- Alpha Vantage: Free
- yfinance: Free
- CoinGecko: Free
- NewsAPI: Free (100/day)
- **Total: $0/month**

### **Basic Production** ($17/month)
- IEX Cloud: $9/month
- Twelve Data: $7.99/month
- Alpha Vantage: Free tier
- NewsAPI: Free tier
- **Total: ~$17/month**

### **Professional** ($100+/month)
- Polygon.io: $29/month
- Alpha Vantage Pro: $49.99/month
- Finnhub Pro: $20/month
- **Total: ~$100/month**

---

## 🔧 How It Works

### Multi-Source Data Fetching:
1. **Try Real-Time APIs First** (Polygon, IEX, Twelve Data)
2. **Fallback to Free APIs** (Alpha Vantage, yfinance)
3. **Merge Best Data** from all sources
4. **Return Most Accurate** result

### Example Flow:
```
User: "AAPL ka price batao"
↓
1. Try Polygon.io (real-time) ✅
2. Try IEX Cloud (real-time) ✅
3. Try Twelve Data (real-time) ✅
4. Fallback to yfinance (delayed)
↓
Merge all data → Return best result
```

---

## 📊 Data Accuracy Levels

| Source | Accuracy | Speed | Cost |
|--------|----------|-------|------|
| Polygon.io | ⭐⭐⭐⭐⭐ | Real-time | $29/mo |
| IEX Cloud | ⭐⭐⭐⭐⭐ | Real-time | $9/mo |
| Twelve Data | ⭐⭐⭐⭐ | Real-time | $7.99/mo |
| Alpha Vantage | ⭐⭐⭐ | 15-min delay | Free |
| yfinance | ⭐⭐ | 15-min delay | Free |

---

## ✅ What's Already Done

1. ✅ **EnhancedStockService** created
2. ✅ Multi-source fetching implemented
3. ✅ Automatic fallback system
4. ✅ Real-time priority logic
5. ✅ Data merging algorithm
6. ✅ Backend integration ready

---

## 🎯 Next Steps

1. **Get API Keys** (Start with free ones)
2. **Add to .env** file
3. **Restart Backend**
4. **Test with**: "AAPL ka real-time price batao"

---

## 📝 API Keys Checklist

- [ ] Alpha Vantage API Key
- [ ] IEX Cloud API Key (optional, but recommended)
- [ ] Twelve Data API Key (optional)
- [ ] Polygon.io API Key (for production)
- [ ] NewsAPI Key (already have?)
- [ ] Finnhub API Key (optional)
- [ ] OpenAI API Key (already have?)

---

## 🧪 Testing

After adding keys, test:

```bash
# Start backend
cd backend/app
python main.py

# Test in chat:
"AAPL ka real-time price batao"
"TSLA ka analysis do"
"Nifty ka trend kya hai"
```

---

## 📚 Documentation

- **Full API Guide**: See `API_INTEGRATION_GUIDE.md`
- **Setup Steps**: See `API_SETUP_STEPS.md`
- **Code**: `backend/app/services/stock_service_enhanced.py`

---

**Start with free APIs, then upgrade as you scale!** 🚀

