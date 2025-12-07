# Setup Instructions

## 1. Environment Configuration

Create a `.env` file in the root directory with the following content:

```env
# Dhan API Configuration
DHAN_API_KEY=cfea80c4
DHAN_SECRET_KEY=af0d26c6-43d8-4ade-912e-169a8631d757
DHAN_CLIENT_ID=1102600612
DHAN_ACCESS_TOKEN=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiJ9.eyJpc3MiOiJkaGFuIiwicGFydG5lcklkIjoiIiwiZXhwIjoxNzY1MTI5ODgyLCJpYXQiOjE3NjUwNDM0ODIsInRva2VuQ29uc3VtZXJUeXBlIjoiU0VMRiIsIndlYmhvb2tVcmwiOiIiLCJkaGFuQ2xpZW50SWQiOiIxMTAyNjAwNjEyIn0.0gF5YikOsLWZXGcGI6Q_0caXQX7EowgNZErDx4J51vdwW9ccUP9yGJSKhsQdbqdizHQIdYefb_1qVe2W0AUj9w

# Server Configuration
PORT=3000
NODE_ENV=development

# JWT Secret
JWT_SECRET=your_jwt_secret_here_change_in_production

# Database
DB_PATH=./data/scanner.db
```

## 2. Install Dependencies

```bash
# Install backend dependencies
npm install

# The frontend is served as static files, no separate install needed
```

## 3. Start the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:3000`

## 4. Access the Application

Open your browser and navigate to:
- Frontend: `http://localhost:3000`
- API Health: `http://localhost:3000/api/health`

## 5. Features

### Available Endpoints:

- `GET /api/health` - Health check and API status
- `GET /api/market/quote/:symbol` - Get market quote for a symbol
- `POST /api/market/quotes` - Get multiple quotes
- `GET /api/market/categorized` - Get categorized stocks (Cash/Future)
- `GET /api/scanner/possible-gainers` - Possible top gainers
- `GET /api/scanner/possible-losers` - Possible top losers
- `GET /api/scanner/real-gainers` - Real-time top gainers
- `GET /api/scanner/real-losers` - Real-time top losers
- `GET /api/indices/all` - Nifty/BankNifty data
- `GET /api/indices/futures-oi` - Futures OI data
- `GET /api/heatmap` - Market heatmap
- `GET /api/user/demo-status` - Check demo status
- `POST /api/user/activate-demo` - Activate 1-day demo
- `POST /api/user/payment` - Record payment

### WebSocket:

- Connect to: `ws://localhost:3000`
- Subscribe to symbols for real-time updates

## 6. Database

The application uses SQLite for user management. The database file will be created automatically at `./data/scanner.db`

## 7. Production Deployment

1. Set `NODE_ENV=production` in `.env`
2. Update `JWT_SECRET` to a secure random string
3. Ensure SSL is enabled for production
4. Configure proper CORS settings
5. Set up process manager (PM2, systemd, etc.)

## 8. Troubleshooting

### API Connection Issues:
- Verify Dhan API credentials in `.env`
- Check if access token is valid and not expired
- Review server logs for API errors

### WebSocket Issues:
- Ensure WebSocket URL is correct in Dhan service
- Check firewall settings
- Verify access token is valid

### Database Issues:
- Ensure `./data` directory is writable
- Check database file permissions

## 9. Notes

- The application includes mock data fallbacks for development
- Real-time data requires valid Dhan API credentials
- Demo system allows 1-day free access
- Payment verification is manual (15-minute activation)

