const express = require('express');
const router = express.Router();
const privateStrategyService = require('../services/privateStrategyService');

/**
 * GET /api/private-strategy/stocks
 * Get list of private strategy stocks
 */
router.get('/stocks', async (req, res) => {
  try {
    const stocks = await privateStrategyService.loadStocks();
    res.json({
      success: true,
      stocks: stocks
    });
  } catch (error) {
    console.error('[PrivateStrategy] Error getting stocks:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/private-strategy/live-prices
 * Get live prices for all private strategy stocks
 */
router.get('/live-prices', async (req, res) => {
  try {
    const prices = await privateStrategyService.getLivePrices();
    res.json({
      success: true,
      prices: prices,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('[PrivateStrategy] Error getting live prices:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/private-strategy/history
 * Get daily history
 */
router.get('/history', async (req, res) => {
  try {
    const history = await privateStrategyService.loadHistory();
    res.json({
      success: true,
      history: history
    });
  } catch (error) {
    console.error('[PrivateStrategy] Error getting history:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * POST /api/private-strategy/save-history
 * Manually trigger history save (for testing or manual backup)
 */
router.post('/save-history', async (req, res) => {
  try {
    const historyEntry = await privateStrategyService.saveDailyHistory();
    res.json({
      success: true,
      message: 'History saved successfully',
      entry: historyEntry
    });
  } catch (error) {
    console.error('[PrivateStrategy] Error saving history:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;

