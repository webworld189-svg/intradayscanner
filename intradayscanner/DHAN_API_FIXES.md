# Dhan API v2 Integration - Real Live Data Fixes

## ✅ All Fixes Applied Based on Official Documentation

### 1. Base URL Updated
- **Before:** `https://api.dhan.co`
- **After:** `https://api.dhan.co/v2` ✅
- **Source:** [Dhan API v2 Documentation](https://dhanhq.co/docs/v2/)

### 2. Market Quote API (REAL DATA)
- **Endpoint:** `POST /v2/market-quote`
- **Format:** 
  ```json
  {
    "securities": {
      "NSE_EQ": [1333],
      "NSE_FNO": [52175],
      "IDX_I": [13]
    }
  }
  ```
- **Response:** Returns `ticker_data`, `ohlc_data`, `quote_data`
- **Status:** ✅ Fixed - Now uses security_id mapping

### 3. Instrument List API (REAL DATA)
- **Endpoint:** `GET /v2/instruments?segment=EQ|FNO|IDX_I`
- **Status:** ✅ Fixed - Fetches real instrument lists

### 4. Historical Data API (REAL DATA)
- **Intraday:** `POST /v2/historical/intraday`
- **Daily:** `POST /v2/historical/daily`
- **Status:** ✅ Fixed - Uses security_id and exchange_segment

### 5. WebSocket Connection (REAL LIVE DATA)
- **URL:** `wss://api-feed.dhan.co?version=2&token=ACCESS_TOKEN&clientId=CLIENT_ID&authType=2`
- **Subscription Format:** `[exchange_segment, security_id, subscription_type]`
  - `[1, "13", 1]` = NIFTY, Ticker mode
  - `[1, "13", 3]` = NIFTY, Full packet
- **Status:** ✅ Fixed - Correct v2 format

### 6. Removed All Mock Data
- ❌ **Removed:** `getMockData()` function
- ❌ **Removed:** `getMockFOList()` function
- ❌ **Removed:** `getMockCashList()` function
- ❌ **Removed:** All fallback mock data returns
- ✅ **Now:** All errors throw exceptions - forces real data

### 7. Security ID Mapping
- **NIFTY:** `13`
- **BANKNIFTY:** `23`
- **FINNIFTY:** `26000`
- **Status:** ✅ Added - Maps symbols to security_ids

### 8. Exchange Segments
- **Equity:** `NSE_EQ`
- **F&O:** `NSE_FNO`
- **Index:** `IDX_I`
- **Status:** ✅ Fixed - Correct segment mapping

### 9. Request Headers
- **Header:** `access-token: JWT_TOKEN`
- **Content-Type:** `application/json`
- **Status:** ✅ Correct

### 10. Error Handling
- **Before:** Returned mock data on error
- **After:** Throws errors - forces real API calls
- **Status:** ✅ Fixed - No mock data fallbacks

## API Endpoints Summary

### Market Data
- ✅ `POST /v2/market-quote` - Live quotes
- ✅ `GET /v2/instruments?segment=EQ` - Equity list
- ✅ `GET /v2/instruments?segment=FNO` - F&O list
- ✅ `POST /v2/historical/intraday` - Intraday candles
- ✅ `POST /v2/historical/daily` - Daily candles

### WebSocket
- ✅ `wss://api-feed.dhan.co?version=2&token=...&clientId=...&authType=2`

## Testing

To test real data:
1. Restart server: `npm start`
2. Check logs for API calls
3. Verify no mock data in responses
4. Test endpoints:
   - `GET /api/health` - Should show Dhan connection status
   - `GET /api/indices/all` - Should return real Nifty/BankNifty data
   - `GET /api/market/quote/RELIANCE` - Should return real quote

## Important Notes

1. **Security IDs Required:** Dhan v2 uses security_id, not symbols
2. **Instrument List:** Must fetch first to map symbols to security_ids
3. **Rate Limits:** 
   - Data APIs: 5 per second
   - Quote APIs: 1 per second
4. **WebSocket:** Requires valid access token and client_id
5. **No Mock Data:** All errors will throw - ensures real data only

## References

- [Dhan API v2 Documentation](https://dhanhq.co/docs/v2/)
- [DhanHQ Python Client](https://github.com/dhan-oss/DhanHQ-py)
- [Dhan API Operations](https://api.dhan.co/v2/#/operations/getOrderByOrderId)

