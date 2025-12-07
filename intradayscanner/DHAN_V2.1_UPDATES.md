# Dhan API v2.1.0 Updates Applied

## Changes Based on v2.1.0 Documentation

### ✅ 1. Market Quote API (Updated)
- **Method:** `dhan.ohlc_data(securities = {"NSE_EQ":[1333]})`
- **Endpoint:** `POST /v2/market-quote`
- **Format:** `{"securities": {"NSE_EQ": [1333], "IDX_I": [13]}}`
- **Response:** Returns `ticker_data`, `ohlc_data`, `quote_data`
- **Status:** ✅ Updated to handle up to 1000 instruments

### ✅ 2. WebSocket MarketFeed (Updated)
- **Format:** `(exchange_segment, "security_id", subscription_type)`
- **Exchange Segments:**
  - `1` = NSE
  - `2` = BSE
- **Subscription Types:**
  - `1` = Ticker (LTP data)
  - `2` = Quote (OHLC + OI)
  - `3` = Full (Complete packet)
- **Example:** `[1, "13", 1]` = NIFTY, Ticker mode
- **Status:** ✅ Updated subscription format

### ✅ 3. WebSocket Connection
- **URL:** `wss://api-feed.dhan.co?version=2&token=...&clientId=...&authType=2`
- **Version:** Must specify `version=2` for v2.1.0
- **Status:** ✅ Correct format

### ✅ 4. Response Data Structure
- **ticker_data:** Last price, volume, change
- **ohlc_data:** Open, High, Low, Close, Previous Close
- **quote_data:** VWAP, OI, Market Depth (20 levels in v2.1.0)
- **Status:** ✅ Parsing all data types

### ✅ 5. Security ID Handling
- Security IDs are sent as integers in request
- Security IDs are returned as string keys in response
- **Status:** ✅ Fixed conversion

### ✅ 6. Exchange Segments
- **NSE_EQ:** Equity
- **NSE_FNO:** Futures & Options
- **IDX_I:** Indices
- **Status:** ✅ Correct mapping

## Key Features from v2.1.0

1. **20 Level Market Depth** - Now available in quote_data
2. **Up to 1000 Instruments** - Market Quote API supports batch requests
3. **Modular Structure** - Better organization
4. **Secure Context** - DhanContext pattern (for Python, we use direct credentials in Node.js)

## Updated Code Sections

### Market Quote
```javascript
// Request
{
  securities: {
    "NSE_EQ": [1333, 1334],
    "IDX_I": [13, 23]
  }
}

// Response
{
  "NSE_EQ": {
    "1333": {
      ticker_data: {...},
      ohlc_data: {...},
      quote_data: {...}
    }
  }
}
```

### WebSocket Subscription
```javascript
// Format: [exchange_segment, "security_id", subscription_type]
[1, "13", 1]  // NIFTY, Ticker
[1, "13", 3]  // NIFTY, Full packet
```

## Testing

After restart, test:
1. Market Quote: `GET /api/market/quote/NIFTY`
2. Multiple Quotes: `POST /api/market/quotes` with symbols array
3. WebSocket: Check connection and subscription logs
4. Indices: `GET /api/indices/all`

## References

- [Dhan v2.1.0 Release Notes](https://github.com/dhan-oss/DhanHQ-py)
- [Dhan API v2 Documentation](https://dhanhq.co/docs/v2/)

