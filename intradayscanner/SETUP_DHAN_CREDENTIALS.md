# Dhan API Credentials Setup Guide

## Step 1: Get Your Dhan API Credentials

1. **Login to Dhan Account**: Go to https://dhan.co
2. **Navigate to API Section**: 
   - Go to Settings → API Access
   - Or visit: https://dhan.co/api-docs
3. **Get Your Credentials**:
   - **API Key**: Your unique API key
   - **Secret Key**: Your secret key (keep this secure!)
   - **Client ID**: Your client ID (required for WebSocket)

## Step 2: Get Access Token

The access token is obtained via OAuth2. You can get it using one of these methods:

### Method 1: Using Dhan API (Recommended)
```bash
curl -X POST https://api.dhan.co/oauth2/token \
  -H "Content-Type: application/json" \
  -d '{
    "api_key": "YOUR_API_KEY",
    "secret_key": "YOUR_SECRET_KEY"
  }'
```

### Method 2: Using Node.js Script
Create a file `get-token.js`:
```javascript
const axios = require('axios');

async function getAccessToken() {
  try {
    const response = await axios.post('https://api.dhan.co/oauth2/token', {
      api_key: 'YOUR_API_KEY',
      secret_key: 'YOUR_SECRET_KEY'
    });
    console.log('Access Token:', response.data.access_token);
    return response.data.access_token;
  } catch (error) {
    console.error('Error getting token:', error.response?.data || error.message);
  }
}

getAccessToken();
```

Run: `node get-token.js`

## Step 3: Create .env File

1. Copy `.env.example` to `.env`:
   ```bash
   copy .env.example .env
   ```

2. Edit `.env` file and add your credentials:
   ```
   DHAN_API_KEY=your_actual_api_key
   DHAN_SECRET_KEY=your_actual_secret_key
   DHAN_CLIENT_ID=your_actual_client_id
   DHAN_ACCESS_TOKEN=your_actual_access_token
   PORT=3000
   ```

## Step 4: Restart Server

After adding credentials, restart the server:
```bash
# Stop current server (Ctrl+C)
# Then start again
npm start
```

## Step 5: Verify Connection

Check if WebSocket is connected:
```bash
curl http://localhost:3000/api/health
```

You should see:
```json
{
  "status": "ok",
  "dhanStatus": {
    "connected": true,
    "hasToken": true
  }
}
```

## Troubleshooting

### Access Token Expired
- Access tokens expire after 30 minutes
- The server auto-refreshes tokens every 30 minutes
- If you see "Token expired" errors, restart the server

### WebSocket Not Connecting
- Verify `DHAN_CLIENT_ID` is correct
- Check that `DHAN_ACCESS_TOKEN` is valid
- Ensure firewall allows WebSocket connections (wss://api-feed.dhan.co)

### API Errors
- Verify all credentials are correct
- Check Dhan API documentation for any changes
- Ensure your Dhan account has API access enabled

## Security Notes

⚠️ **IMPORTANT**: 
- Never commit `.env` file to git
- Keep your secret key and access token secure
- The `.env` file is already in `.gitignore`

