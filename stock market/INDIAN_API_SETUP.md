# 🇮🇳 Indian Market Paid API Setup

## Quick Setup Guide

### Step 1: Get Your Paid API Details

Aapko chahiye:
1. **API Key** (your paid API se)
2. **API URL/Endpoint** (API documentation se)
3. **Response Format** (kaise data return hota hai)

### Step 2: Add to .env File

```env
# Custom Indian Market Paid API
CUSTOM_INDIAN_API_KEY=your_paid_api_key_here
CUSTOM_INDIAN_API_URL=https://your-api-url.com/api/v1

# OR if using Zerodha Kite
ZERODHA_API_KEY=your_zerodha_key
ZERODHA_API_SECRET=your_zerodha_secret
ZERODHA_ACCESS_TOKEN=your_access_token

# OR if using MarketXLS
MARKETXLS_API_KEY=your_marketxls_key
```

### Step 3: API Response Format

Aapka API response aisa hona chahiye:

```json
{
  "price": 2500.50,
  "open": 2480.00,
  "high": 2510.00,
  "low": 2475.00,
  "volume": 1000000,
  "change": 20.50,
  "changePercent": 0.82
}
```

**OR koi bhi format chalega - main adjust kar dunga!**

### Step 4: Tell Me Your API Details

Mujhe batao:
1. API ka naam (e.g., "MyCustomAPI", "MarketDataPro", etc.)
2. API endpoint URL
3. Authentication method (Bearer token, API key in header, etc.)
4. Response format (JSON example)

Main automatically integrate kar dunga! 🚀

---

## Example API Integration

Agar aapka API aisa hai:

```
GET https://api.example.com/quote?symbol=RELIANCE
Headers: Authorization: Bearer YOUR_KEY
```

To main automatically:
- ✅ API call karunga
- ✅ Data parse karunga
- ✅ Real-time data return karunga
- ✅ Fallback system maintain karunga

---

## Current Support

Backend already supports:
- ✅ Custom paid API integration
- ✅ Zerodha Kite Connect
- ✅ MarketXLS
- ✅ Alpha Vantage (Indian stocks)
- ✅ yfinance (fallback)

**Bas aap API details de do, main integrate kar dunga!** 💪

