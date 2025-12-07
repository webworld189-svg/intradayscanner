const axios = require('axios');
const stockService = require('./stockService');

// Dhan Quote Service
// Fetches live prices using security_id from Dhan API

class DhanQuoteService {
  constructor() {
    // Get API configuration from environment variables
    this.baseURL = process.env.DHAN_API_BASE_URL || 'https://api.dhan.co/v2';
    this.accessToken = process.env.DHAN_ACCESS_TOKEN || '';
    this.clientId = process.env.DHAN_CLIENT_ID || '';
  }

  /**
   * Get quote by security ID and segment
   * @param {string|number} securityId - Dhan security ID
   * @param {string} segment - Segment (e.g., 'NSE_EQ', 'BSE_EQ')
   * @returns {Promise<Object|null>} Normalized quote object or null on error
   */
  async getQuoteBySecurityId(securityId, segment = 'NSE_EQ') {
    try {
      // Validate configuration
      if (!this.accessToken) {
        console.warn('[DhanQuoteService] DHAN_ACCESS_TOKEN not set in server/.env');
        console.warn('[DhanQuoteService] Please set DHAN_ACCESS_TOKEN in server/.env file');
        return null;
      }

      if (!this.clientId) {
        console.warn('[DhanQuoteService] DHAN_CLIENT_ID not set in server/.env');
        console.warn('[DhanQuoteService] Please set DHAN_CLIENT_ID in server/.env file');
        return null;
      }

      // Determine segment code for API request
      // Dhan API uses format: NSE_EQ -> { segment: 'EQ', exchange: 'NSE' }
      const segmentParts = segment.split('_');
      const exchange = segmentParts[0] || 'NSE';
      const segmentCode = segmentParts[1] || 'EQ';

      // Build request payload for /marketfeed/ohlc endpoint
      // Dhan API format: { "NSE_EQ": [security_id] } or { "IDX_I": [security_id] } for indices
      // For equity stocks, use exchange_segment format
      let requestData;
      
      if (segmentCode === 'EQ') {
        // For equity: { "NSE_EQ": [security_id] } or { "BSE_EQ": [security_id] }
        requestData = {
          [`${exchange}_EQ`]: [parseInt(securityId)]
        };
      } else if (segmentCode === 'FUT' || segmentCode === 'OPT' || segmentCode === 'FO') {
        // For futures/options: { "NSE_FO": [security_id] }
        requestData = {
          [`${exchange}_FO`]: [parseInt(securityId)]
        };
      } else if (segment.includes('IDX')) {
        // For indices: { "IDX_I": [security_id] }
        requestData = {
          'IDX_I': [parseInt(securityId)]
        };
      } else {
        // Generic format - use segment as-is
        requestData = {
          [segment]: [parseInt(securityId)]
        };
      }

      // Make API request
      const url = `${this.baseURL}/marketfeed/ohlc`;
      const response = await axios.post(url, requestData, {
        headers: {
          'access-token': this.accessToken,
          'client-id': this.clientId,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        timeout: 10000
      });

      // Parse response
      if (!response.data || !response.data.data) {
        console.warn(`[DhanQuoteService] Invalid response for security_id ${securityId}`);
        return null;
      }

      // Extract quote data from response
      // Response format: { data: { "NSE_EQ": { "123456": { ... } } } }
      const data = response.data.data;
      let quoteData = null;

      // Try to find quote in response
      for (const key in data) {
        if (data[key] && typeof data[key] === 'object') {
          const securityIdStr = String(securityId);
          if (data[key][securityIdStr]) {
            quoteData = data[key][securityIdStr];
            break;
          }
          // Also try integer key
          if (data[key][parseInt(securityId)]) {
            quoteData = data[key][parseInt(securityId)];
            break;
          }
        }
      }

      if (!quoteData) {
        console.warn(`[DhanQuoteService] Quote not found for security_id ${securityId}`);
        return null;
      }

      // Normalize quote data
      const lastPrice = parseFloat(quoteData.last_price || quoteData.close || quoteData.ltp || 0);
      const previousClose = parseFloat(quoteData.previous_close || quoteData.prev_close || quoteData.close || lastPrice);
      const change = lastPrice - previousClose;
      const changePercent = previousClose > 0 ? (change / previousClose) * 100 : 0;

      return {
        security_id: String(securityId),
        segment: segment,
        last_price: lastPrice,
        previous_close: previousClose,
        change: parseFloat(change.toFixed(2)),
        change_percent: parseFloat(changePercent.toFixed(2)),
        volume: parseInt(quoteData.volume || quoteData.traded_quantity || 0),
        high: parseFloat(quoteData.high || 0),
        low: parseFloat(quoteData.low || 0),
        open: parseFloat(quoteData.open || 0),
        close: parseFloat(quoteData.close || lastPrice),
        raw: quoteData
      };

    } catch (error) {
      // Handle errors gracefully
      console.error(`[DhanQuoteService] Error fetching quote for security_id ${securityId}:`, error.message);
      
      if (error.response) {
        console.error(`[DhanQuoteService] Response status: ${error.response.status}`);
        console.error(`[DhanQuoteService] Response data:`, error.response.data);
      }
      
      return null;
    }
  }

  /**
   * Get Last Traded Price (LTP) by security ID
   * @param {string|number} securityId - Dhan security ID
   * @param {string} segment - Segment (e.g., 'NSE_EQ', 'BSE_EQ')
   * @returns {Promise<number|null>} LTP or null on error
   */
  async getLtpBySecurityId(securityId, segment = 'NSE_EQ') {
    const quote = await this.getQuoteBySecurityId(securityId, segment);
    return quote ? quote.last_price : null;
  }

  /**
   * Get quotes for multiple security IDs (bulk)
   * @param {Array} list - Array of { securityId, segment } objects
   * @returns {Promise<Array>} Array of normalized quote objects
   */
  async getQuotesBySecurityIds(list) {
    if (!Array.isArray(list) || list.length === 0) {
      return [];
    }

    // Group by segment for efficient API calls
    const groupedBySegment = {};
    list.forEach(item => {
      const segment = item.segment || 'NSE_EQ';
      if (!groupedBySegment[segment]) {
        groupedBySegment[segment] = [];
      }
      groupedBySegment[segment].push(item.securityId);
    });

    // Fetch quotes for each segment group
    const allQuotes = [];
    for (const segment in groupedBySegment) {
      const securityIds = groupedBySegment[segment];
      
      // Dhan API allows bulk requests, but we'll make individual calls for now
      // to ensure reliability (can be optimized later)
      const quotes = await Promise.all(
        securityIds.map(securityId => 
          this.getQuoteBySecurityId(securityId, segment)
        )
      );
      
      // Filter out null results
      allQuotes.push(...quotes.filter(q => q !== null));
    }

    return allQuotes;
  }

  /**
   * Get quote by stock symbol (uses stock master to find security_id)
   * @param {string} symbol - Stock symbol (e.g., 'RELIANCE')
   * @returns {Promise<Object|null>} Normalized quote object or null
   */
  async getQuoteBySymbol(symbol) {
    try {
      // Ensure stock service is loaded
      await stockService.loadStocks();
      
      // Find stock in stock master
      const stock = stockService.getStockBySymbol(symbol);
      
      if (!stock) {
        console.warn(`[DhanQuoteService] Stock not found for symbol: ${symbol}`);
        return null;
      }

      // Get quote using security_id and segment
      const segment = stock.segment || `${stock.exchange}_EQ`;
      return await this.getQuoteBySecurityId(stock.security_id, segment);
      
    } catch (error) {
      console.error(`[DhanQuoteService] Error fetching quote for symbol ${symbol}:`, error.message);
      return null;
    }
  }
}

// Create singleton instance
const dhanQuoteService = new DhanQuoteService();

// Export singleton instance and functions
module.exports = dhanQuoteService;
module.exports.getQuoteBySecurityId = (securityId, segment) => dhanQuoteService.getQuoteBySecurityId(securityId, segment);
module.exports.getLtpBySecurityId = (securityId, segment) => dhanQuoteService.getLtpBySecurityId(securityId, segment);
module.exports.getQuoteBySymbol = (symbol) => dhanQuoteService.getQuoteBySymbol(symbol);
module.exports.getQuotesBySecurityIds = (list) => dhanQuoteService.getQuotesBySecurityIds(list);

