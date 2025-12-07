const express = require('express');
const router = express.Router();
const dhanService = require('../services/dhanService');
const indexConfig = require('../config/indices');
const dhanQuoteAdapter = require('../services/dataAdapters/dhanQuoteAdapter');

/**
 * Find correct BankNifty security ID by testing multiple IDs
 */
router.get('/find-security-id', async (req, res) => {
  try {
    const axios = require('axios');
    const accessToken = process.env.DHAN_ACCESS_TOKEN;
    const clientId = process.env.DHAN_CLIENT_ID;
    const baseURL = process.env.DHAN_API_BASE_URL || 'https://api.dhan.co/v2';
    
    // Common BankNifty security IDs to test
    const testIds = [26009, 23, 26000, 26008, 26010, 26011, 26012];
    
    console.log(`[BankNifty] Testing security IDs: ${testIds.join(', ')}`);
    
    const results = [];
    
    for (const testId of testIds) {
      try {
        const requestData = { 'IDX_I': [testId] };
        const response = await axios.post(
          `${baseURL}/marketfeed/ohlc`,
          requestData,
          {
            headers: {
              'access-token': accessToken.trim(),
              'client-id': String(clientId).trim(),
              'Content-Type': 'application/json'
            },
            timeout: 5000
          }
        );
        
        if (response.data && response.data.data && response.data.data.IDX_I) {
          const quoteData = response.data.data.IDX_I[testId] || 
                           response.data.data.IDX_I[String(testId)] ||
                           Object.values(response.data.data.IDX_I)[0];
          
          if (quoteData) {
            const price = quoteData.last_price || quoteData.close || 0;
            const symbol = quoteData.symbol || quoteData.tradingSymbol || 'UNKNOWN';
            
            results.push({
              securityId: testId,
              symbol: symbol,
              price: price,
              isValid: price > 30000 && price < 60000, // BankNifty range
              data: quoteData
            });
            
            console.log(`[BankNifty] ID ${testId}: Symbol=${symbol}, Price=${price}, Valid=${price > 30000 && price < 60000}`);
          }
        }
      } catch (error) {
        // Skip errors for individual IDs
      }
    }
    
    // Find the best match
    const validResults = results.filter(r => r.isValid);
    const bestMatch = validResults.length > 0 
      ? validResults[0] 
      : results.find(r => r.price > 0);
    
    res.json({
      success: true,
      testedIds: testIds,
      results: results,
      bestMatch: bestMatch,
      recommendation: bestMatch ? `Use security ID: ${bestMatch.securityId}` : 'No valid BankNifty ID found'
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * Get BankNifty Live Data
 * Fetches and displays complete BankNifty quote
 * FORCES REAL API CALL - NO FALLBACK
 */
router.get('/live', async (req, res) => {
  try {
    const securityId = indexConfig.BANKNIFTY_SECURITY_ID;
    const axios = require('axios');
    
    // Force real API call - bypass fallback
    const accessToken = process.env.DHAN_ACCESS_TOKEN;
    const clientId = process.env.DHAN_CLIENT_ID;
    const baseURL = process.env.DHAN_API_BASE_URL || 'https://api.dhan.co/v2';
    
    if (!accessToken || !clientId) {
      return res.status(500).json({
        success: false,
        error: 'Dhan API credentials not configured',
        isFallback: true
      });
    }
    
    console.log(`[BankNifty] Making DIRECT API call with security ID: ${securityId}`);
    
    // Direct API call to Dhan - Try multiple security IDs for BankNifty
    // Common BankNifty security IDs: 26009, 23, 26000
    const bankNiftySecurityIds = [
      parseInt(securityId), // 26009 (configured)
      26009, // Explicit
      23,    // Alternative
      26000  // Another alternative
    ].filter((id, index, self) => self.indexOf(id) === index); // Remove duplicates
    
    const requestData = {
      'IDX_I': bankNiftySecurityIds
    };
    
    console.log(`[BankNifty] Requesting with security IDs: ${bankNiftySecurityIds.join(', ')}`);
    
    const response = await axios.post(
      `${baseURL}/marketfeed/ohlc`,
      requestData,
      {
        headers: {
          'access-token': accessToken.trim(),
          'client-id': String(clientId).trim(),
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        timeout: 10000
      }
    );
    
    // Extract quote data
    const quoteData = response.data.data.IDX_I[securityId] || 
                      response.data.data.IDX_I[parseInt(securityId)] ||
                      Object.values(response.data.data.IDX_I)[0];
    
    if (!quoteData) {
      throw new Error('No quote data found in API response');
    }
    
    const lastPrice = quoteData.last_price || quoteData.close || 0;
    const previousClose = quoteData.previous_close || quoteData.ohlc?.close || lastPrice;
    const change = lastPrice - previousClose;
    const changePercent = previousClose > 0 ? (change / previousClose) * 100 : 0;
    
    // Format response
    const responseData = {
      success: true,
      securityId: securityId,
      timestamp: new Date().toISOString(),
      marketStatus: dhanService.getMarketStatus(),
      isRealData: true,
      data: {
        // Complete quote data
        indexData: {
          symbol: quoteData.symbol || quoteData.tradingSymbol || 'BANKNIFTY',
          security_id: securityId,
          last_price: lastPrice,
          previous_close: previousClose,
          open: quoteData.open || quoteData.ohlc?.open || lastPrice,
          high: quoteData.high || quoteData.ohlc?.high || lastPrice,
          low: quoteData.low || quoteData.ohlc?.low || lastPrice,
          close: previousClose,
          volume: quoteData.volume || 0,
          change: change,
          changePercent: changePercent,
          ohlc: quoteData.ohlc
        },
        
        // Summary
        summary: {
          symbol: quoteData.symbol || quoteData.tradingSymbol || 'BANKNIFTY',
          lastPrice: parseFloat(lastPrice.toFixed(2)),
          previousClose: parseFloat(previousClose.toFixed(2)),
          change: parseFloat(change.toFixed(2)),
          changePercent: parseFloat(changePercent.toFixed(2)),
          open: parseFloat((quoteData.open || quoteData.ohlc?.open || lastPrice).toFixed(2)),
          high: parseFloat((quoteData.high || quoteData.ohlc?.high || lastPrice).toFixed(2)),
          low: parseFloat((quoteData.low || quoteData.ohlc?.low || lastPrice).toFixed(2)),
          volume: quoteData.volume || 0
        },
        
        // Raw response for debugging
        rawResponse: quoteData
      }
    };
    
    console.log(`[BankNifty] ✅ Real Data Fetched Successfully`);
    console.log(`[BankNifty] Price: ${lastPrice}, Change: ${change.toFixed(2)} (${changePercent.toFixed(2)}%)`);
    
    res.json(responseData);
    
  } catch (error) {
    console.error('[BankNifty] Error fetching live data:', error.message);
    console.error('[BankNifty] Error Details:', error.response?.data || error.message);
    
    res.status(500).json({
      success: false,
      error: error.message,
      errorDetails: error.response?.data || null,
      securityId: indexConfig.BANKNIFTY_SECURITY_ID,
      timestamp: new Date().toISOString(),
      isRealData: false
    });
  }
});

/**
 * Get BankNifty Live Data (Simple Format)
 * Returns only essential fields for display
 * FORCES REAL API CALL - NO FALLBACK
 */
router.get('/simple', async (req, res) => {
  try {
    const securityId = indexConfig.BANKNIFTY_SECURITY_ID;
    const axios = require('axios');
    
    // Force real API call - bypass fallback
    const accessToken = process.env.DHAN_ACCESS_TOKEN;
    const clientId = process.env.DHAN_CLIENT_ID;
    const baseURL = process.env.DHAN_API_BASE_URL || 'https://api.dhan.co/v2';
    
    if (!accessToken || !clientId) {
      return res.status(500).json({
        success: false,
        error: 'Dhan API credentials not configured. Please set DHAN_ACCESS_TOKEN and DHAN_CLIENT_ID in .env',
        isFallback: true
      });
    }
    
    console.log(`[BankNifty] Making DIRECT API call with security ID: ${securityId}`);
    console.log(`[BankNifty] Access Token: ${accessToken ? 'Present' : 'Missing'}`);
    console.log(`[BankNifty] Client ID: ${clientId} (type: ${typeof clientId})`);
    
    // Direct API call to Dhan - Try multiple security IDs for BankNifty
    // Common BankNifty security IDs: 26009, 23, 26000
    const bankNiftySecurityIds = [
      parseInt(securityId), // 26009 (configured)
      26009, // Explicit
      23,    // Alternative
      26000  // Another alternative
    ].filter((id, index, self) => self.indexOf(id) === index); // Remove duplicates
    
    const requestData = {
      'IDX_I': bankNiftySecurityIds
    };
    
    console.log(`[BankNifty] Requesting with security IDs: ${bankNiftySecurityIds.join(', ')}`);
    
    const response = await axios.post(
      `${baseURL}/marketfeed/ohlc`,
      requestData,
      {
        headers: {
          'access-token': accessToken.trim(),
          'client-id': String(clientId).trim(),
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        timeout: 10000
      }
    );
    
    console.log(`[BankNifty] API Response Status: ${response.status}`);
    console.log(`[BankNifty] API Response Data:`, JSON.stringify(response.data, null, 2));
    
    if (!response.data || !response.data.data || !response.data.data.IDX_I) {
      throw new Error('Invalid API response format');
    }
    
    // Extract quote data - try multiple security IDs
    const idxData = response.data.data.IDX_I;
    const availableIds = Object.keys(idxData);
    
    console.log(`[BankNifty] Available Security IDs in response: ${availableIds.join(', ')}`);
    
    // Try to find the correct BankNifty data
    // BankNifty price should be around 40000-50000, not 1883
    let quoteData = null;
    let foundSecurityId = null;
    
    // First try the configured security ID
    quoteData = idxData[securityId] || idxData[parseInt(securityId)];
    if (quoteData) {
      foundSecurityId = securityId;
    }
    
    // If not found or price is invalid, try all available IDs
    if (!quoteData || (quoteData.last_price && quoteData.last_price < 30000)) {
      console.log(`[BankNifty] Searching for valid BankNifty data in all available IDs...`);
      for (const id of availableIds) {
        const data = idxData[id];
        const price = data?.last_price || data?.close || 0;
        // BankNifty should be around 40000-50000
        if (price > 30000 && price < 60000) {
          quoteData = data;
          foundSecurityId = id;
          console.log(`[BankNifty] ✅ Found valid data with security ID: ${id}, price: ${price}`);
          break;
        }
      }
    }
    
    // If still not found, use first available
    if (!quoteData && availableIds.length > 0) {
      quoteData = idxData[availableIds[0]];
      foundSecurityId = availableIds[0];
      console.log(`[BankNifty] ⚠️ Using first available ID: ${foundSecurityId}`);
    }
    
    if (!quoteData) {
      throw new Error(`No quote data found in API response. Available IDs: ${availableIds.join(', ')}`);
    }
    
    const lastPrice = quoteData.last_price || quoteData.close || 0;
    const previousClose = quoteData.previous_close || quoteData.ohlc?.close || lastPrice;
    const change = lastPrice - previousClose;
    const changePercent = previousClose > 0 ? (change / previousClose) * 100 : 0;
    
    // Validate price
    if (lastPrice < 30000 || lastPrice > 60000) {
      console.warn(`[BankNifty] ⚠️ WARNING: Price ${lastPrice} seems incorrect for BankNifty (expected ~47000)`);
      console.warn(`[BankNifty] Using security ID: ${foundSecurityId} (configured: ${securityId})`);
    }
    
    console.log(`[BankNifty] ✅ Real Data Fetched:`);
    console.log(`  Security ID Used: ${foundSecurityId} (configured: ${securityId})`);
    console.log(`  Last Price: ${lastPrice}`);
    console.log(`  Previous Close: ${previousClose}`);
    console.log(`  Change: ${change} (${changePercent.toFixed(2)}%)`);
    
    res.json({
      success: true,
      symbol: quoteData.symbol || quoteData.tradingSymbol || 'BANKNIFTY',
      securityId: foundSecurityId || securityId,
      configuredSecurityId: securityId,
      lastPrice: parseFloat(lastPrice.toFixed(2)),
      previousClose: parseFloat(previousClose.toFixed(2)),
      change: parseFloat(change.toFixed(2)),
      changePercent: parseFloat(changePercent.toFixed(2)),
      open: parseFloat((quoteData.open || quoteData.ohlc?.open || lastPrice).toFixed(2)),
      high: parseFloat((quoteData.high || quoteData.ohlc?.high || lastPrice).toFixed(2)),
      low: parseFloat((quoteData.low || quoteData.ohlc?.low || lastPrice).toFixed(2)),
      volume: quoteData.volume || 0,
      timestamp: new Date().toISOString(),
      marketStatus: dhanService.getMarketStatus(),
      isRealData: true,
      availableSecurityIds: availableIds,
      rawResponse: quoteData,
      priceWarning: (lastPrice < 30000 || lastPrice > 60000) ? `Price ${lastPrice} may be incorrect for BankNifty` : null
    });
    
  } catch (error) {
    console.error('[BankNifty] Direct API Error:', error.message);
    console.error('[BankNifty] Error Details:', error.response?.data || error.message);
    
    res.status(500).json({
      success: false,
      error: error.message,
      errorDetails: error.response?.data || null,
      securityId: indexConfig.BANKNIFTY_SECURITY_ID,
      isRealData: false
    });
  }
});

module.exports = router;
