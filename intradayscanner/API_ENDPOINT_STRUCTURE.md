# Dhan API Endpoint Structure

## Confirmed from Documentation

### Base URL
- **Confirmed:** `https://api.dhan.co/v2`
- Source: DhanHQ API Documentation page

### Endpoint Categories (from Documentation)
- IP Setup
- Orders
- Super Order
- Alert Order
- Forever Order
- Portfolio
- EDIS
- Trader's Control
- Funds
- Statements
- **Data API's** ← This is what we need!

## Market Quote API

### Python SDK Method
```python
dhan.ohlc_data(securities = {"NSE_EQ":[1333]})
```

### Expected Endpoint
Based on Python SDK, the endpoint should be:
- `POST /v2/market-quote` or
- `POST /v2/ohlc` or
- `POST /v2/data/market-quote`

### Request Format
```json
{
  "securities": {
    "NSE_EQ": [1333],
    "IDX_I": [13]
  }
}
```

### Response Format
```json
{
  "NSE_EQ": {
    "1333": {
      "ticker_data": {...},
      "ohlc_data": {...},
      "quote_data": {...}
    }
  }
}
```

## Current Implementation

### Auto-Retry System
- Tries multiple endpoint formats automatically
- Logs each attempt
- Uses first successful endpoint

### Endpoint Variants Tried
1. `/market-quote`
2. `/data/market-quote`
3. `/api/market-quote`
4. `/v2/market-quote`
5. `/market_quote` (snake_case)
6. And more combinations

## Debugging

Check server logs for:
- "Trying: POST https://api.dhan.co/v2/..."
- "✅ Success: ..." when endpoint works
- Error messages with status codes

## Next Steps

1. Check server console for working endpoint
2. Once found, optimize to use only that endpoint
3. Update code with correct endpoint path

