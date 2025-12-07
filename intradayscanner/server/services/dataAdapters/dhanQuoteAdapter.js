const axios = require('axios');
const dhanQuoteService = require('../dhanQuoteService');
const dataSources = require('../../config/dataSources');

/**
 * Dhan Quote Adapter
 * Fetches live quotes from Dhan API
 */
class DhanQuoteAdapter {
  /**
   * Get live quote by security ID
   * Returns normalized quote object or null on error
   */
  async getLiveQuoteBySecurityId(securityId, segment) {
    try {
      const quote = await dhanQuoteService.getQuoteBySecurityId(securityId, segment);
      
      if (!quote) {
        return null;
      }

      // Extract OI data if available (for F&O stocks)
      let oi = null;
      let oiChangePercent = null;
      
      if (quote.raw) {
        oi = quote.raw.oi || quote.raw.openInterest || null;
        oiChangePercent = quote.raw.oi_change_percent || 
                         quote.raw.openInterestChangePercent || 
                         null;
      }

      return {
        securityId: String(securityId),
        segment: segment,
        ltp: quote.last_price || null,
        open: quote.open || null,
        high: quote.high || null,
        low: quote.low || null,
        close: quote.close || null,
        previousClose: quote.previous_close || null,
        volume: quote.volume || null,
        oi: oi,
        oiChangePercent: oiChangePercent
      };

    } catch (error) {
      console.error(`[DhanQuoteAdapter] Error fetching quote for ${securityId}:`, error.message);
      return null;
    }
  }
}

module.exports = new DhanQuoteAdapter();

