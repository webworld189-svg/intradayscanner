const express = require('express');
const router = express.Router();
const dhanQuoteService = require('../services/dhanQuoteService');

/**
 * GET /api/dhan/quote/:securityId
 * Get quote for a specific security ID
 * Query params:
 *   - segment: Optional segment (default: NSE_EQ)
 */
router.get('/quote/:securityId', async (req, res) => {
  try {
    const { securityId } = req.params;
    const segment = req.query.segment || 'NSE_EQ';

    if (!securityId) {
      return res.status(400).json({
        success: false,
        error: 'securityId is required'
      });
    }

    const quote = await dhanQuoteService.getQuoteBySecurityId(securityId, segment);

    if (!quote) {
      return res.status(404).json({
        success: false,
        error: 'Quote not found or API error',
        securityId,
        segment
      });
    }

    res.json({
      success: true,
      data: quote
    });

  } catch (error) {
    console.error('Error in quote route:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/dhan/quote/symbol/:symbol
 * Get quote by stock symbol (uses stock master)
 */
router.get('/quote/symbol/:symbol', async (req, res) => {
  try {
    const { symbol } = req.params;

    if (!symbol) {
      return res.status(400).json({
        success: false,
        error: 'symbol is required'
      });
    }

    const quote = await dhanQuoteService.getQuoteBySymbol(symbol);

    if (!quote) {
      return res.status(404).json({
        success: false,
        error: 'Quote not found for symbol',
        symbol
      });
    }

    res.json({
      success: true,
      data: quote
    });

  } catch (error) {
    console.error('Error in quote by symbol route:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * POST /api/dhan/quote/bulk
 * Get quotes for multiple security IDs
 * Body: { quotes: [{ securityId, segment }, ...] }
 */
router.post('/quote/bulk', async (req, res) => {
  try {
    const { quotes } = req.body;

    if (!Array.isArray(quotes) || quotes.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'quotes array is required'
      });
    }

    const results = await dhanQuoteService.getQuotesBySecurityIds(quotes);

    res.json({
      success: true,
      count: results.length,
      data: results
    });

  } catch (error) {
    console.error('Error in bulk quote route:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;

