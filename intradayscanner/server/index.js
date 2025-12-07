const express = require('express');
const cors = require('cors');
const http = require('http');
const WebSocket = require('ws');
const path = require('path');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Import routes
const marketRoutes = require('./routes/market');
const scannerRoutes = require('./routes/scanner');
const indicesRoutes = require('./routes/indices');
const userRoutes = require('./routes/user');
const heatmapRoutes = require('./routes/heatmap');
const stocksRoutes = require('./routes/stocks');
const dhanQuotesRoutes = require('./routes/dhanQuotes');
const bankniftyRoutes = require('./routes/banknifty');
const privateStrategyRoutes = require('./routes/privateStrategy');
const securityRoutes = require('./routes/security');
const dhanService = require('./services/dhanService');
const stockService = require('./services/stockService');

// Middleware
app.use(cors());
app.use(express.json());

// API Routes (must be before static files)
app.use('/api/market', marketRoutes);
app.use('/api/scanner', scannerRoutes);
app.use('/api/indices', indicesRoutes);
app.use('/api/user', userRoutes);
app.use('/api/heatmap', heatmapRoutes);
app.use('/api/stocks', stocksRoutes);
app.use('/api/dhan', dhanQuotesRoutes);
app.use('/api/banknifty', bankniftyRoutes);
app.use('/api/private-strategy', privateStrategyRoutes);
app.use('/api/security', securityRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    dhanStatus: dhanService.getStatus()
  });
});

// Serve frontend static files (CSS, JS, etc.) - after API routes
app.use(express.static(path.join(__dirname, '../client')));

// WebSocket connection for real-time updates
wss.on('connection', (ws) => {
  console.log('New WebSocket connection');
  
  ws.on('message', (message) => {
    try {
      const data = JSON.parse(message);
      if (data.type === 'subscribe') {
        ws.subscribed = data.symbols || [];
      }
    } catch (e) {
      console.error('WebSocket message error:', e);
    }
  });

  ws.on('close', () => {
    console.log('WebSocket disconnected');
  });
});

// Broadcast real-time data to all connected clients
function broadcast(data) {
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      if (!client.subscribed || client.subscribed.length === 0 || 
          client.subscribed.some(s => data.symbol === s)) {
        client.send(JSON.stringify(data));
      }
    }
  });
}

// Start real-time data streaming
dhanService.startRealTimeStream(broadcast);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`WebSocket server ready`);
  
  // Initialize Dhan service
  dhanService.initialize();
  
  // Load stocks from CSV
  stockService.loadStocks().then(() => {
    console.log(`[StockService] Loaded ${stockService.getAllStocks().length} stocks`);
  }).catch(err => {
    console.error('[StockService] Error loading stocks:', err);
  });
  
  // Initialize universe service
  const universeService = require('./services/universeService');
  universeService.loadUniverses().then(() => {
    console.log(`[UniverseService] FNO Universe: ${universeService.getFnoUniverse().length} stocks`);
    console.log(`[UniverseService] CASH Universe: ${universeService.getCashUniverse().length} stocks`);
  }).catch(err => {
    console.error('[UniverseService] Error loading universes:', err);
  });

  // Initialize private strategy service and scheduler
  const privateStrategyService = require('./services/privateStrategyService');
  privateStrategyService.loadStocks().then(() => {
    console.log(`[PrivateStrategy] Loaded ${privateStrategyService.getStocks().length} private strategy stocks`);
  }).catch(err => {
    console.error('[PrivateStrategy] Error loading stocks:', err);
  });

  // Daily history auto-save scheduler (runs at market close: 3:30 PM IST)
  setInterval(async () => {
    const now = new Date();
    const ist = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
    const hour = ist.getHours();
    const minute = ist.getMinutes();
    const day = ist.getDay();

    // Check if market just closed (3:30 PM IST, Monday-Friday)
    if (day >= 1 && day <= 5 && hour === 15 && minute === 30) {
      try {
        console.log('[PrivateStrategy] Market closed - Auto-saving daily history...');
        await privateStrategyService.saveDailyHistory();
      } catch (error) {
        console.error('[PrivateStrategy] Error auto-saving history:', error);
      }
    }
  }, 60000); // Check every minute
});

// Serve frontend (catch-all route - must be last)
app.get('*', (req, res) => {
  // Don't serve HTML for API routes
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'API endpoint not found' });
  }
  res.sendFile(path.join(__dirname, '../client/index.html'));
});

module.exports = { app, server, broadcast };

