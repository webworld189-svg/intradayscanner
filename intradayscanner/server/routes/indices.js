const express = require('express');
const router = express.Router();
const dhanService = require('../services/dhanService');
const indexConfig = require('../config/indices');

// Get Nifty data
router.get('/nifty', async (req, res) => {
  try {
    const data = await dhanService.getIndexData('NIFTY');
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get BankNifty data
router.get('/banknifty', async (req, res) => {
  try {
    const data = await dhanService.getIndexData('BANKNIFTY');
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get all indices
router.get('/all', async (req, res) => {
  try {
    const marketStatus = dhanService.getMarketStatus();
    const [nifty, banknifty] = await Promise.all([
      dhanService.getIndexData('NIFTY').catch(e => {
        console.error('NIFTY error:', e.message);
        return { data: { symbol: 'NIFTY', last_price: 0, error: e.message } };
      }),
      dhanService.getIndexData('BANKNIFTY').catch(e => {
        console.error('BANKNIFTY error:', e.message);
        return { data: { symbol: 'BANKNIFTY', last_price: 0, error: e.message } };
      })
    ]);
    
    res.json({
      success: true,
      data: {
        nifty,
        banknifty,
        marketStatus,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Indices route error:', error);
    // Return partial data instead of 500
    res.json({
      success: false,
      error: error.message,
      data: {
        nifty: { data: { symbol: 'NIFTY', last_price: 0, error: 'API Error' } },
        banknifty: { data: { symbol: 'BANKNIFTY', last_price: 0, error: 'API Error' } },
        marketStatus: dhanService.getMarketStatus(),
        timestamp: new Date().toISOString()
      }
    });
  }
});

// Get futures OI data
router.get('/futures-oi', async (req, res) => {
  try {
    const { symbol } = req.query;
    if (symbol) {
      const data = await dhanService.getFuturesOI(symbol);
      res.json({ success: true, data });
    } else {
      // Get OI for major indices
      const [niftyOI, bankniftyOI] = await Promise.all([
        dhanService.getFuturesOI('NIFTY'),
        dhanService.getFuturesOI('BANKNIFTY')
      ]);
      
      res.json({
        success: true,
        data: {
          nifty: niftyOI,
          banknifty: bankniftyOI,
          timestamp: new Date().toISOString()
        }
      });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Debug route for BankNifty
router.get('/debug/banknifty', async (req, res) => {
  try {
    console.log(`[DEBUG] BankNifty debug request - Using security ID: ${indexConfig.BANKNIFTY_SECURITY_ID}`);
    const quote = await dhanService.getIndexData('BANKNIFTY');
    
    res.json({
      success: true,
      securityId: indexConfig.BANKNIFTY_SECURITY_ID,
      configSource: process.env.DHAN_BANKNIFTY_SECURITY_ID ? 'env' : 'default',
      quote: quote.data || quote,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error('[DEBUG] BankNifty debug error:', err);
    res.status(500).json({ 
      success: false,
      error: err.message,
      securityId: indexConfig.BANKNIFTY_SECURITY_ID,
      configSource: process.env.DHAN_BANKNIFTY_SECURITY_ID ? 'env' : 'default'
    });
  }
});

module.exports = router;

