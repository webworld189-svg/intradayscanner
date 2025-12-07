# Troubleshooting Guide - 500 Errors

## Current Issue
Getting 500 Internal Server Error from API endpoints, specifically `/api/indices/all`.

## Possible Causes

### 1. Dhan API Endpoint Structure
The actual Dhan API endpoints might be different from what we're using. Check:
- Base URL format
- Endpoint paths
- Request/response structure

### 2. Access Token Issues
- Token might be expired
- Token format might be incorrect
- Token might not have required permissions

### 3. Security ID Format
- Security IDs must be integers in request
- Response returns them as string keys
- Need proper conversion

## Fixes Applied

### ✅ 1. Auto-Retry with Multiple Endpoints
- Tries 16 different endpoint combinations
- Logs each attempt
- Uses first successful endpoint

### ✅ 2. Security ID Format
- Converts to integer for requests
- Handles both string and integer in responses

### ✅ 3. Better Error Handling
- Catches individual errors
- Returns partial data instead of 500
- Logs detailed error information

## Debugging Steps

### 1. Check Server Logs
Look for:
- "Trying: POST https://api.dhan.co/..."
- "✅ Success: ..." messages
- Error messages with status codes

### 2. Test Direct API Call
```bash
curl -X POST https://api.dhan.co/v2/market-quote \
  -H "access-token: YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"securities": {"IDX_I": [13]}}'
```

### 3. Verify Token
Check if token is valid:
```bash
curl -X GET https://api.dhan.co/v2/health \
  -H "access-token: YOUR_TOKEN"
```

## Next Steps

1. Check server console logs for actual error messages
2. Verify Dhan API credentials are correct
3. Test with Dhan API documentation examples
4. Check if token needs refresh

## Common Solutions

### If all endpoints return 404:
- Check base URL format
- Verify API version (v2 vs v1)
- Check endpoint naming

### If endpoints return 401/403:
- Token expired - need refresh
- Invalid credentials
- Missing permissions

### If endpoints return 500:
- Server-side error
- Invalid request format
- Rate limit exceeded

