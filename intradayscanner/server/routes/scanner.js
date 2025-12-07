const express = require('express');
const router = express.Router();
const dhanService = require('../services/dhanService');
const strategyService = require('../services/strategyService');
const userService = require('../services/userService');

// Middleware to check demo/subscription
const checkAccess = async (req, res, next) => {
  const userId = req.headers['user-id'] || 'demo';
  const hasAccess = await userService.hasRealTimeAccess(userId);
  
  if (!hasAccess) {
    // Return demo data (previous day or delayed)
    req.isDemo = true;
  }
  next();
};

const scannerService = require('../services/scannerService');
const stockSnapshotService = require('../services/stockSnapshotService');
const dataHealthService = require('../services/dataHealthService');
const strategyEvaluationService = require('../services/strategyEvaluationService');
const strategyAnalysisService = require('../services/strategyAnalysisService');
const stockMasterService = require('../services/stockMasterService');

// Get possible top gainers (NEW STRATEGY-BASED)
router.get('/possible-gainers', checkAccess, async (req, res) => {
  try {
    const results = await scannerService.scanPossibleTopGainers();
    
    res.json({
      success: true,
      data: {
        fno: results.fno || [],
        cash: results.cash || [],
        isDemo: req.isDemo
      }
    });
  } catch (error) {
    console.error('Error in possible-gainers:', error);
    res.json({
      success: true,
      data: {
        fno: [],
        cash: [],
        isDemo: req.isDemo
      }
    });
  }
});

// Get possible top losers (NEW STRATEGY-BASED)
router.get('/possible-losers', checkAccess, async (req, res) => {
  try {
    const results = await scannerService.scanPossibleTopLosers();
    
    res.json({
      success: true,
      data: {
        fno: results.fno || [],
        cash: results.cash || [],
        isDemo: req.isDemo
      }
    });
  } catch (error) {
    console.error('Error in possible-losers:', error);
    res.json({
      success: true,
      data: {
        fno: [],
        cash: [],
        isDemo: req.isDemo
      }
    });
  }
});

// Get real top gainers (live from API)
router.get('/real-gainers', checkAccess, async (req, res) => {
  try {
    const { category, limit = 20 } = req.query;
    
    // Get categorized stocks with error handling
    let categorized;
    try {
      categorized = await dhanService.getCategorizedStocks();
    } catch (error) {
      console.error('Error getting categorized stocks:', error);
      // Return empty data instead of failing
      return res.json({
        success: true,
        data: {
          cash: [],
          futures: [],
          all: [],
          isDemo: req.isDemo
        }
      });
    }
    
    let stocks = [];
    if (category === 'cash') {
      stocks = categorized?.cash || [];
    } else if (category === 'future') {
      stocks = categorized?.futures || [];
    } else {
      stocks = [...(categorized?.cash || []), ...(categorized?.futures || [])];
    }
    
    if (stocks.length === 0) {
      return res.json({
        success: true,
        data: {
          cash: [],
          futures: [],
          all: [],
          isDemo: req.isDemo
        }
      });
    }
    
    // Get quotes for all stocks (limit to 50 for performance)
    const symbols = stocks.map(s => s.symbol || s.instrument_key).slice(0, 50);
    let quotes;
    try {
      quotes = await dhanService.getMarketQuotes(symbols);
    } catch (error) {
      console.error('Error getting market quotes:', error);
      return res.json({
        success: true,
        data: {
          cash: [],
          futures: [],
          all: [],
          isDemo: req.isDemo
        }
      });
    }
    
    // Process and sort by change percent
    const results = (quotes?.data || []).map(quote => {
      const stock = stocks.find(s => 
        (s.symbol || s.instrument_key) === (quote.symbol || quote.instrument_key)
      );
      
      const currentPrice = quote.last_price || quote.close || 0;
      const prevClose = quote.previous_close || currentPrice;
      const changePercent = ((currentPrice - prevClose) / prevClose) * 100;
      
      return {
        symbol: quote.symbol || quote.instrument_key,
        name: stock?.name || quote.symbol,
        category: stock?.category || 'UNKNOWN',
        currentPrice,
        prevClose,
        changePercent: changePercent.toFixed(2),
        volume: quote.volume || 0,
        oi: quote.oi || 0,
        timestamp: new Date().toISOString()
      };
    }).filter(r => r.changePercent > 0)
      .sort((a, b) => b.changePercent - a.changePercent)
      .slice(0, parseInt(limit));
    
    // Split by category
    const cash = results.filter(r => r.category === 'CASH');
    const futures = results.filter(r => r.category === 'FUTURE');
    
    res.json({
      success: true,
      data: {
        cash,
        futures,
        all: results,
        isDemo: req.isDemo
      }
    });
  } catch (error) {
    console.error('Unexpected error in real-gainers:', error);
    res.json({
      success: true,
      data: {
        cash: [],
        futures: [],
        all: [],
        isDemo: req.isDemo
      }
    });
  }
});

// Get real top losers (live from API)
router.get('/real-losers', checkAccess, async (req, res) => {
  try {
    const { category, limit = 20 } = req.query;
    
    // Get categorized stocks with error handling
    let categorized;
    try {
      categorized = await dhanService.getCategorizedStocks();
    } catch (error) {
      console.error('Error getting categorized stocks:', error);
      return res.json({
        success: true,
        data: {
          cash: [],
          futures: [],
          all: [],
          isDemo: req.isDemo
        }
      });
    }
    
    let stocks = [];
    if (category === 'cash') {
      stocks = categorized?.cash || [];
    } else if (category === 'future') {
      stocks = categorized?.futures || [];
    } else {
      stocks = [...(categorized?.cash || []), ...(categorized?.futures || [])];
    }
    
    if (stocks.length === 0) {
      return res.json({
        success: true,
        data: {
          cash: [],
          futures: [],
          all: [],
          isDemo: req.isDemo
        }
      });
    }
    
    // Get quotes for all stocks (limit to 50 for performance)
    const symbols = stocks.map(s => s.symbol || s.instrument_key).slice(0, 50);
    let quotes;
    try {
      quotes = await dhanService.getMarketQuotes(symbols);
    } catch (error) {
      console.error('Error getting market quotes:', error);
      return res.json({
        success: true,
        data: {
          cash: [],
          futures: [],
          all: [],
          isDemo: req.isDemo
        }
      });
    }
    
    // Process and sort by change percent
    const results = (quotes?.data || []).map(quote => {
      const stock = stocks.find(s => 
        (s.symbol || s.instrument_key) === (quote.symbol || quote.instrument_key)
      );
      
      const currentPrice = quote.last_price || quote.close || 0;
      const prevClose = quote.previous_close || currentPrice;
      const changePercent = ((currentPrice - prevClose) / prevClose) * 100;
      
      return {
        symbol: quote.symbol || quote.instrument_key,
        name: stock?.name || quote.symbol,
        category: stock?.category || 'UNKNOWN',
        currentPrice,
        prevClose,
        changePercent: changePercent.toFixed(2),
        volume: quote.volume || 0,
        oi: quote.oi || 0,
        timestamp: new Date().toISOString()
      };
    }).filter(r => r.changePercent < 0)
      .sort((a, b) => a.changePercent - b.changePercent)
      .slice(0, parseInt(limit));
    
    // Split by category
    const cash = results.filter(r => r.category === 'CASH');
    const futures = results.filter(r => r.category === 'FUTURE');
    
    res.json({
      success: true,
      data: {
        cash,
        futures,
        all: results,
        isDemo: req.isDemo
      }
    });
  } catch (error) {
    console.error('Unexpected error in real-losers:', error);
    res.json({
      success: true,
      data: {
        cash: [],
        futures: [],
        all: [],
        isDemo: req.isDemo
      }
    });
  }
});

/**
 * Debug endpoint: Get snapshot for a specific symbol
 */
router.get('/debug-snapshot/:symbol', async (req, res) => {
  try {
    const { symbol } = req.params;

    if (!symbol) {
      return res.status(400).json({
        success: false,
        error: 'Symbol is required'
      });
    }

    // Get stock from master
    await stockMasterService.loadStocks();
    const stock = stockMasterService.getStockBySymbol(symbol);

    if (!stock) {
      return res.status(404).json({
        success: false,
        error: `Stock ${symbol} not found in master`
      });
    }

    // Build snapshot
    const snapshot = await stockSnapshotService.buildStockSnapshot({
      symbol: stock.symbol,
      securityId: stock.security_id,
      segment: stock.segment
    });

    if (!snapshot) {
      return res.status(500).json({
        success: false,
        error: 'Could not build snapshot'
      });
    }

    // Health check
    const healthCheck = dataHealthService.validateSnapshot(snapshot);

    // Strategy evaluations
    const bullishEval = strategyEvaluationService.evaluateBullish(snapshot);
    const bearishEval = strategyEvaluationService.evaluateBearish(snapshot);

    // Condition failure analysis
    const failureAnalysis = strategyAnalysisService.analyzeConditionFailures(snapshot);

    res.json({
      success: true,
      stock: {
        symbol: stock.symbol,
        name: stock.name,
        securityId: stock.security_id,
        segment: stock.segment,
        isFno: stock.fnoFlag || false
      },
      snapshot,
      healthCheck,
      evaluations: {
        bullish: bullishEval,
        bearish: bearishEval
      },
      failureAnalysis: {
        likelyFailures: failureAnalysis.likelyFailures,
        reasons: failureAnalysis.reasons,
        estimatedMatch: failureAnalysis.estimatedMatch,
        totalConditions: failureAnalysis.totalConditions
      }
    });

  } catch (error) {
    console.error('Error in debug-snapshot:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;

