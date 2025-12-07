# Dhan API v2 Endpoints - Correct Implementation

## ✅ Fixed Endpoints Based on Official Documentation

### Market Quote Endpoints

1. **POST /marketfeed/ltp** - Get ticker data (LTP only)
   - Request: `{"NSE_EQ": [11536], "NSE_FNO": [49081]}`
   - Response: `{"data": {"NSE_EQ": {"11536": {"last_price": 4520}}}, "status": "success"}`

2. **POST /marketfeed/ohlc** - Get OHLC data with LTP
   - Request: `{"NSE_EQ": [11536], "NSE_FNO": [49081]}`
   - Response: `{"data": {"NSE_EQ": {"11536": {"last_price": 4525.55, "ohlc": {...}}}}, "status": "success"}`

3. **POST /marketfeed/quote** - Get full market depth with OI
   - Request: `{"NSE_FNO": [49081]}`
   - Response: `{"data": {"NSE_FNO": {"49081": {"last_price": 368.15, "oi": 0, "depth": {...}}}}, "status": "success"}`

## Key Changes Applied

### 1. Request Format
- ❌ **Before:** `{"securities": {"NSE_EQ": [11536]}}`
- ✅ **After:** `{"NSE_EQ": [11536]}` (Direct format, NO "securities" wrapper)

### 2. Response Format
- ❌ **Before:** `{"NSE_EQ": {"11536": {...}}}`
- ✅ **After:** `{"data": {"NSE_EQ": {"11536": {...}}}, "status": "success"}`

### 3. Headers
- ✅ **Required:** `access-token: JWT`
- ✅ **Required:** `client-id: CLIENT_ID` (Added)
- ✅ **Required:** `Content-Type: application/json`
- ✅ **Required:** `Accept: application/json`

### 4. Endpoint Paths
- ✅ `/marketfeed/ohlc` - For OHLC data
- ✅ `/marketfeed/quote` - For OI and market depth
- ✅ `/marketfeed/ltp` - For LTP only

## Updated Functions

### `getMarketQuote(symbol)`
- Uses: `POST /marketfeed/ohlc`
- Returns: OHLC data with LTP

### `getMarketQuotes(symbols[])`
- Uses: `POST /marketfeed/ohlc`
- Returns: Multiple OHLC data

### `getIndexData(indexSymbol)`
- Uses: `POST /marketfeed/ohlc`
- Returns: Index OHLC data

### `getFuturesOI(symbol)`
- Uses: `POST /marketfeed/quote`
- Returns: OI, market depth, OHLC

## Response Field Mappings

### OHLC Response (`/marketfeed/ohlc`)
```json
{
  "last_price": 4525.55,
  "ohlc": {
    "open": 4521.45,
    "close": 4507.85,
    "high": 4530,
    "low": 4500
  },
  "volume": 1234567,
  "net_change": 17.7
}
```

### Quote Response (`/marketfeed/quote`)
```json
{
  "last_price": 368.15,
  "ohlc": {...},
  "oi": 12345,
  "oi_day_high": 15000,
  "oi_day_low": 10000,
  "volume": 5678,
  "average_price": 365.50,
  "buy_quantity": 1825,
  "sell_quantity": 0,
  "net_change": 0,
  "depth": {
    "buy": [...],
    "sell": [...]
  }
}
```

## Testing

Test endpoints:
1. `GET /api/health` - Server status
2. `GET /api/indices/nifty` - Nifty data
3. `GET /api/indices/banknifty` - BankNifty data
4. `GET /api/market/quote/RELIANCE` - Stock quote
5. `GET /api/indices/futures-oi?symbol=NIFTY` - Futures OI

## Rate Limits

- **Market Quote APIs:** 1 request per second
- **Max Instruments:** Up to 1000 instruments per request

## References

- [Dhan API v2 Documentation](https://dhanhq.co/docs/v2/)
- Market Quote API: `/marketfeed/ltp`, `/marketfeed/ohlc`, `/marketfeed/quote`

