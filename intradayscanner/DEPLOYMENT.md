# Deployment Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment**
   - Create `.env` file (copy from `.env.example`)
   - Add your Dhan API credentials:
     - `DHAN_API_KEY`
     - `DHAN_SECRET_KEY`
     - `DHAN_CLIENT_ID`
     - `DHAN_ACCESS_TOKEN`

3. **Start Server**
   ```bash
   npm start
   # or for development
   npm run dev
   ```

4. **Access Application**
   - Open browser: `http://localhost:3000`

## Production Deployment

### Requirements
- Node.js 16+ 
- SSL certificate (for HTTPS/WSS)
- Process manager (PM2 recommended)

### Steps

1. **Environment Setup**
   ```bash
   NODE_ENV=production
   PORT=3000
   JWT_SECRET=<strong-random-secret>
   ```

2. **Install PM2**
   ```bash
   npm install -g pm2
   ```

3. **Start with PM2**
   ```bash
   pm2 start server/index.js --name intradayscanner
   pm2 save
   pm2 startup
   ```

4. **Nginx Configuration** (if using reverse proxy)
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
       
       location /ws {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection "upgrade";
       }
   }
   ```

5. **SSL Setup** (Let's Encrypt)
   ```bash
   sudo certbot --nginx -d yourdomain.com
   ```

## Dhan API Configuration

### Important Notes:
- Access tokens expire - implement refresh logic
- Rate limits apply - use caching
- WebSocket connection requires valid token
- Some endpoints may vary - check Dhan documentation

### Token Refresh
The service automatically refreshes tokens every 30 minutes. Ensure:
- Valid `DHAN_ACCESS_TOKEN` in `.env`
- Token refresh endpoint is accessible
- Error handling for expired tokens

## Database

SQLite database is created automatically at `./data/scanner.db`

For production, consider:
- Regular backups
- Migration to PostgreSQL/MySQL for scalability
- Connection pooling

## Monitoring

### Health Check
- Endpoint: `GET /api/health`
- Returns: Server status, Dhan API connection status

### Logs
- Application logs: Check console output
- PM2 logs: `pm2 logs intradayscanner`
- Error logs: Monitor for API errors

## Security

1. **Environment Variables**
   - Never commit `.env` to git
   - Use secure secret management in production

2. **CORS**
   - Configure allowed origins in production
   - Update `cors()` settings in `server/index.js`

3. **Rate Limiting**
   - Consider adding rate limiting middleware
   - Protect against API abuse

4. **Input Validation**
   - Validate all user inputs
   - Sanitize database queries

## Troubleshooting

### API Connection Issues
- Verify credentials in `.env`
- Check token expiration
- Review Dhan API status
- Check network/firewall

### WebSocket Issues
- Ensure WebSocket URL is correct
- Check SSL certificate for WSS
- Verify token is valid
- Review firewall settings

### Database Issues
- Check file permissions on `./data/`
- Ensure directory is writable
- Verify SQLite is installed

### Performance
- Enable caching (already implemented)
- Monitor API rate limits
- Optimize database queries
- Use CDN for static assets

## Updates

To update the application:
1. Pull latest code
2. `npm install` (if dependencies changed)
3. Restart server: `pm2 restart intradayscanner`

## Support

For Dhan API issues:
- Check Dhan API documentation
- Contact Dhan support
- Review API rate limits

For application issues:
- Check server logs
- Review error messages
- Verify environment configuration

