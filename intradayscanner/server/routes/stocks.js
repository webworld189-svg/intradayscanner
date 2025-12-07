const express = require('express');
const router = express.Router();
const stockService = require('../services/stockService');

// Get all stocks
router.get('/', async (req, res) => {
  try {
    await stockService.loadStocks();
    const stocks = stockService.getAllStocks();
    
    res.json({
      success: true,
      count: stocks.length,
      data: stocks
    });
  } catch (error) {
    console.error('Error fetching stocks:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get stock by symbol
router.get('/symbol/:symbol', async (req, res) => {
  try {
    await stockService.loadStocks();
    const stock = stockService.getStockBySymbol(req.params.symbol);
    
    if (stock) {
      res.json({ success: true, data: stock });
    } else {
      res.status(404).json({ success: false, error: 'Stock not found' });
    }
  } catch (error) {
    console.error('Error fetching stock by symbol:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get FNO stocks
router.get('/fno', async (req, res) => {
  try {
    await stockService.loadStocks();
    const fnoStocks = stockService.getFNOStocks();
    
    res.json({
      success: true,
      count: fnoStocks.length,
      data: fnoStocks
    });
  } catch (error) {
    console.error('Error fetching FNO stocks:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get top non-FNO stocks
router.get('/top', async (req, res) => {
  try {
    await stockService.loadStocks();
    const limit = parseInt(req.query.limit) || 100;
    const stocks = stockService.getTopNonFNO(limit);
    
    res.json({
      success: true,
      count: stocks.length,
      limit: limit,
      data: stocks
    });
  } catch (error) {
    console.error('Error fetching top stocks:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Refresh stocks from CSV
router.post('/refresh', async (req, res) => {
  try {
    await stockService.refresh();
    const stocks = stockService.getAllStocks();
    
    res.json({
      success: true,
      message: 'Stocks refreshed successfully',
      count: stocks.length
    });
  } catch (error) {
    console.error('Error refreshing stocks:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;

