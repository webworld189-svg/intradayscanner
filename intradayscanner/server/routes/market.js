const express = require('express');
const router = express.Router();
const dhanService = require('../services/dhanService');

// Get market quote for a symbol
router.get('/quote/:symbol', async (req, res) => {
  try {
    const { symbol } = req.params;
    const data = await dhanService.getMarketQuote(symbol);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get multiple quotes
router.post('/quotes', async (req, res) => {
  try {
    const { symbols } = req.body;
    if (!symbols || !Array.isArray(symbols)) {
      return res.status(400).json({ success: false, error: 'Symbols array required' });
    }
    const data = await dhanService.getMarketQuotes(symbols);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get categorized stocks (Cash vs Future)
router.get('/categorized', async (req, res) => {
  try {
    const data = await dhanService.getCategorizedStocks();
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;

