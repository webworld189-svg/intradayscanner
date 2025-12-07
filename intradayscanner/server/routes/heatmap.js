const express = require('express');
const router = express.Router();
const dhanService = require('../services/dhanService');

// Get market heatmap data
router.get('/', async (req, res) => {
  try {
    // Get top stocks from different sectors with error handling
    let categorized;
    try {
      categorized = await dhanService.getCategorizedStocks();
    } catch (error) {
      console.error('Error getting categorized stocks for heatmap:', error);
      return res.json({
        success: true,
        data: {
          all: [],
          sectors: {},
          timestamp: new Date().toISOString()
        }
      });
    }
    
    const allStocks = [...(categorized?.cash || []).slice(0, 20), ...(categorized?.futures || []).slice(0, 20)];
    
    if (allStocks.length === 0) {
      return res.json({
        success: true,
        data: {
          all: [],
          sectors: {},
          timestamp: new Date().toISOString()
        }
      });
    }
    
    // Get quotes for heatmap (limit to 40 for performance)
    const symbols = allStocks.map(s => s.symbol || s.instrument_key).slice(0, 40);
    let quotes;
    try {
      quotes = await dhanService.getMarketQuotes(symbols);
    } catch (error) {
      console.error('Error getting market quotes for heatmap:', error);
      return res.json({
        success: true,
        data: {
          all: [],
          sectors: {},
          timestamp: new Date().toISOString()
        }
      });
    }
    
    // Process heatmap data
    const heatmapData = (quotes?.data || []).map(quote => {
      const stock = allStocks.find(s => 
        (s.symbol || s.instrument_key) === (quote.symbol || quote.instrument_key)
      );
      
      const currentPrice = quote.last_price || quote.close || 0;
      const prevClose = quote.previous_close || currentPrice || currentPrice;
      const changePercent = prevClose > 0 ? ((currentPrice - prevClose) / prevClose) * 100 : 0;
      
      // Determine color intensity
      let intensity = Math.min(Math.abs(changePercent) / 5, 1); // Max at 5%
      let color = changePercent >= 0 ? 'green' : 'red';
      
      return {
        symbol: quote.symbol || quote.instrument_key || 'UNKNOWN',
        name: stock?.name || quote.symbol || 'Unknown',
        price: currentPrice,
        change: changePercent,
        changePercent: changePercent.toFixed(2),
        volume: quote.volume || 0,
        color,
        intensity
      };
    }).filter(item => item.symbol !== 'UNKNOWN'); // Filter out invalid entries
    
    // Group by sectors (simplified)
    const sectors = {
      'IT': heatmapData.filter(s => ['TCS', 'INFY', 'WIPRO', 'HCLTECH'].some(t => s.symbol.includes(t))),
      'Banking': heatmapData.filter(s => ['HDFCBANK', 'ICICIBANK', 'SBIN', 'KOTAKBANK'].some(t => s.symbol.includes(t))),
      'Energy': heatmapData.filter(s => ['RELIANCE', 'ONGC', 'IOC'].some(t => s.symbol.includes(t))),
      'Others': heatmapData.filter(s => !['TCS', 'INFY', 'WIPRO', 'HCLTECH', 'HDFCBANK', 'ICICIBANK', 'SBIN', 'KOTAKBANK', 'RELIANCE', 'ONGC', 'IOC'].some(t => s.symbol.includes(t)))
    };
    
    res.json({
      success: true,
      data: {
        all: heatmapData,
        sectors,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Heatmap error:', error);
    // Return empty data instead of 500 error
    res.json({
      success: true,
      data: {
        all: [],
        sectors: {},
        timestamp: new Date().toISOString()
      }
    });
  }
});

module.exports = router;

