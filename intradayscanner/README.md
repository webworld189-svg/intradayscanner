# Intraday Scanner - Premium Trading Scanner

A real-time trading scanner built with Dhan API integration.

## Features

- Real-time market data via Dhan API
- Possible Top Gainer/Loser scanner with advanced strategy
- Real Top Gainer/Loser with live updates
- Nifty/BankNifty live data
- Futures OI tracking
- Heatmap visualization
- 1-day free demo
- Premium subscription (₹1999/month)

## Setup

1. Install dependencies:
```bash
npm run install-all
```

2. Configure environment:
```bash
cp .env.example .env
# Edit .env with your Dhan API credentials
```

3. Start server:
```bash
npm start
# or for development
npm run dev
```

4. Frontend will be served on http://localhost:3000

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/market-data` - Get market data
- `GET /api/scanner/possible-gainers` - Possible top gainers
- `GET /api/scanner/possible-losers` - Possible top losers
- `GET /api/scanner/real-gainers` - Real top gainers
- `GET /api/scanner/real-losers` - Real top losers
- `GET /api/indices` - Nifty/BankNifty data
- `GET /api/futures-oi` - Futures OI data
- `GET /api/heatmap` - Market heatmap
- `WS /ws` - WebSocket for real-time updates

## Tech Stack

- Backend: Node.js, Express, WebSocket
- Frontend: React, Modern CSS
- Database: SQLite
- API: Dhan API

