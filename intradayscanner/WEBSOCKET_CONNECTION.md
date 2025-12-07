# Dhan WebSocket Connection - Access Token Implementation

## ✅ WebSocket Connection Updated

### Connection URL Format
```
wss://api-feed.dhan.co?version=2&token=ACCESS_TOKEN&clientId=CLIENT_ID&authType=2
```

### Parameters in URL
- **version=2** - Dhan API v2
- **token=ACCESS_TOKEN** - Your Dhan access token (from .env)
- **clientId=CLIENT_ID** - Your Dhan client ID (from .env)
- **authType=2** - Token-based authentication

## Implementation Details

### 1. WebSocket Connection
- **URL:** `wss://api-feed.dhan.co` with query parameters
- **Access Token:** Included in URL query params
- **Client ID:** Included in URL query params
- **Auto-reconnect:** Reconnects after 5 seconds if disconnected

### 2. Authorization
- **Binary Authorization Packet:** Sent after connection (RequestCode 11)
- **Token in URL:** Primary authentication method
- **Binary Auth:** Secondary authentication for market feed

### 3. Subscription
- **NIFTY:** Segment 0, Security ID "13"
- **BANKNIFTY:** Segment 0, Security ID "23"
- **Request Codes:**
  - 15 = Ticker (LTP data)
  - 17 = Quote (OHLC + OI data)
  - 19 = Depth (Market depth)

## Environment Variables Required

Make sure `.env` file has:
```env
DHAN_ACCESS_TOKEN=your_access_token_here
DHAN_CLIENT_ID=your_client_id_here
DHAN_API_KEY=your_api_key_here
DHAN_SECRET_KEY=your_secret_key_here
```

## Connection Flow

1. **Connect:** WebSocket connects with token in URL
2. **Authorize:** Binary authorization packet sent (RequestCode 11)
3. **Subscribe:** Subscribe to instruments (NIFTY, BANKNIFTY)
4. **Receive:** Real-time market data via binary packets
5. **Broadcast:** Data broadcasted to all connected frontend clients

## Real-Time Data Types

### Ticker Data (Code 2)
- Last Price (LTP)
- Last Trade Time (LTT)

### Quote Data (Code 4)
- LTP, LTQ, LTT
- Average Price
- Volume
- Total Buy/Sell Quantity
- OHLC (Open, High, Low, Close)

### OI Data (Code 5)
- Open Interest
- OI Day High/Low

### Market Depth (Code 3/8)
- 5 levels of bid/ask
- Quantity, Orders, Price

## Testing

1. **Check Server Console:**
   - Look for "Connecting to Dhan Live Market Feed WebSocket..."
   - Look for "Dhan WebSocket connected successfully"
   - Look for "Authorization packet sent"
   - Look for "Subscribed with code..."

2. **Check Health Endpoint:**
   ```bash
   GET http://localhost:3000/api/health
   ```
   Response should show:
   ```json
   {
     "status": "ok",
     "dhanStatus": {
       "connected": true,
       "hasToken": true
     }
   }
   ```

3. **Check Frontend:**
   - Open browser console
   - Look for WebSocket connection
   - Look for real-time market updates

## Troubleshooting

### WebSocket Not Connecting
- Check access token is valid
- Check client ID is correct
- Check token hasn't expired (24 hours validity)
- Check server console for error messages

### No Data Received
- Check subscription was successful
- Check instruments are correct (NIFTY: 13, BANKNIFTY: 23)
- Check market is open (data only during market hours)

### Authorization Failed
- Verify access token in URL
- Check binary authorization packet format
- Verify client ID matches token

## References

- [Dhan API v2 Documentation](https://dhanhq.co/docs/v2/)
- [Dhan Live Market Feed](https://dhanhq.co/docs/v2/#tag/Live-Market-Feed)

