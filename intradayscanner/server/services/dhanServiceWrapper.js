/**
 * Dhan Service Security Wrapper
 * Wraps around dhanService.makeRequest without modifying it
 * Applies security validation before calling original function
 */

const securityWrapper = require('./securityWrapper');
const dhanService = require('./dhanService');

class DhanServiceWrapper {
  /**
   * Wrapped makeRequest with security validation
   * Does NOT modify original makeRequest function
   */
  async secureMakeRequest(endpoint, method = 'GET', data = null) {
    // Get base URL from dhanService
    const baseURL = dhanService.baseURL || 'https://api.dhan.co/v2';
    const url = `${baseURL}${endpoint}`;

    // Wrap original makeRequest with security
    const originalFunction = async (config) => {
      // Call original makeRequest (we can't modify it, so we proxy through)
      // Since we can't directly call the private method, we'll use a different approach
      // We'll validate and then let the original service handle the request
      return await dhanService.makeRequest(endpoint, method, data);
    };

    // Apply security wrapper
    return await securityWrapper.secureApiCall(originalFunction, {
      url: url,
      method: method,
      data: data,
      requireAuth: true,
      cacheKey: `dhan_${endpoint}_${method}`,
      skipCORS: false // Check CORS
    });
  }

  /**
   * Proxy all dhanService methods without modification
   */
  getMarketQuote(symbol) {
    return dhanService.getMarketQuote(symbol);
  }

  getMarketQuotes(symbols) {
    return dhanService.getMarketQuotes(symbols);
  }

  getIndexData(indexSymbol) {
    return dhanService.getIndexData(indexSymbol);
  }

  getCategorizedStocks() {
    return dhanService.getCategorizedStocks();
  }

  getHistoricalCandles(symbol, from, to, interval) {
    return dhanService.getHistoricalCandles(symbol, from, to, interval);
  }

  getStatus() {
    return dhanService.getStatus();
  }

  getMarketStatus() {
    return dhanService.getMarketStatus();
  }

  initialize() {
    return dhanService.initialize();
  }

  startRealTimeStream(callback) {
    return dhanService.startRealTimeStream(callback);
  }

  // Proxy all other methods
  useFallback() {
    return dhanService.useFallback();
  }
}

module.exports = new DhanServiceWrapper();

