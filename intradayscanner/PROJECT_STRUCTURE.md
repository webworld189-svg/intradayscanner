# Project Structure

```
intradayscanner/
├── client/                 # Frontend files
│   ├── index.html         # Main HTML file
│   ├── styles.css          # All CSS styles (glassmorphism, gradients, responsive)
│   └── app.js             # Frontend JavaScript (API calls, WebSocket, UI)
│
├── server/                 # Backend files
│   ├── index.js           # Main server file (Express, WebSocket)
│   ├── routes/            # API routes
│   │   ├── market.js      # Market data endpoints
│   │   ├── scanner.js     # Scanner endpoints (gainers/losers)
│   │   ├── indices.js     # Nifty/BankNifty endpoints
│   │   ├── user.js        # User management (demo, subscription)
│   │   └── heatmap.js     # Heatmap endpoint
│   └── services/          # Business logic services
│       ├── dhanService.js      # Dhan API integration
│       ├── strategyService.js  # Trading strategy implementation
│       └── userService.js      # User/demo/subscription management
│
├── data/                  # Database files (auto-created)
│   └── scanner.db         # SQLite database
│
├── package.json           # Node.js dependencies
├── .env                   # Environment variables (create from .env.example)
├── .env.example          # Environment template
├── .gitignore            # Git ignore rules
├── README.md             # Project documentation
├── SETUP.md              # Setup instructions
└── start.bat             # Windows start script
```

## Key Features Implemented

### ✅ Frontend
- Modern glassmorphism UI with gradients
- Responsive design (mobile, tablet, desktop)
- Dark/Light theme toggle
- Real-time data updates via WebSocket
- Search and sort functionality
- Smooth animations

### ✅ Backend
- Express.js REST API
- WebSocket server for real-time updates
- Dhan API integration
- SQLite database for user management
- Token auto-refresh
- Error handling and fallbacks

### ✅ Trading Scanner Features
1. **Possible Top Gainer** - Advanced strategy-based scanner
2. **Possible Top Loser** - Bearish strategy scanner
3. **Real Top Gainer** - Live market data
4. **Real Top Loser** - Live market data
5. **Nifty/BankNifty** - Live index data
6. **Futures OI** - Open Interest tracking
7. **Heatmap** - Visual market overview

### ✅ User Management
- 1-day free demo system
- Subscription management (₹1999/month, ₹7999/5 months)
- Payment recording (UPI)
- Access control

### ✅ Strategy Implementation
- EMA 200 calculation
- VWAP calculation
- Pivot levels (R4, S4)
- Gap analysis
- Volume spike detection
- OI change tracking
- Multi-criteria scoring system

## API Endpoints

### Market Data
- `GET /api/market/quote/:symbol` - Single quote
- `POST /api/market/quotes` - Multiple quotes
- `GET /api/market/categorized` - Cash/Future categories

### Scanner
- `GET /api/scanner/possible-gainers?category=all&limit=20`
- `GET /api/scanner/possible-losers?category=all&limit=20`
- `GET /api/scanner/real-gainers?category=all&limit=20`
- `GET /api/scanner/real-losers?category=all&limit=20`

### Indices
- `GET /api/indices/all` - Nifty & BankNifty
- `GET /api/indices/nifty` - Nifty only
- `GET /api/indices/banknifty` - BankNifty only
- `GET /api/indices/futures-oi` - Futures OI

### User
- `GET /api/user/demo-status` - Check demo
- `POST /api/user/activate-demo` - Activate demo
- `GET /api/user/subscription` - Subscription status
- `POST /api/user/payment` - Record payment

### Other
- `GET /api/heatmap` - Market heatmap
- `GET /api/health` - Health check

## WebSocket

Connect to: `ws://localhost:3000` (or `wss://` for HTTPS)

Subscribe to symbols:
```json
{
  "type": "subscribe",
  "symbols": ["NIFTY", "BANKNIFTY"]
}
```

Receive updates:
```json
{
  "type": "market_update",
  "data": { ... }
}
```

## Database Schema

### users
- id (TEXT PRIMARY KEY)
- created_at (DATETIME)

### demos
- id (INTEGER PRIMARY KEY)
- user_id (TEXT)
- activated_at (DATETIME)
- expires_at (DATETIME)

### subscriptions
- id (INTEGER PRIMARY KEY)
- user_id (TEXT)
- plan (TEXT)
- amount (REAL)
- start_date (DATETIME)
- end_date (DATETIME)
- status (TEXT)
- transaction_id (TEXT)
- upi_id (TEXT)

### payments
- id (INTEGER PRIMARY KEY)
- user_id (TEXT)
- amount (REAL)
- transaction_id (TEXT)
- upi_id (TEXT)
- status (TEXT)
- created_at (DATETIME)
- verified_at (DATETIME)

