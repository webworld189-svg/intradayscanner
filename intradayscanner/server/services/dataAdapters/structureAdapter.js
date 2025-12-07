const historicalAdapter = require('./historicalAdapter');

/**
 * Structure Adapter
 * Analyzes last week structure from historical candles
 */
class StructureAdapter {
  /**
   * Get last week structure
   */
  async getLastWeekStructure(symbol) {
    try {
      const dailyCandles = await historicalAdapter.getDailyCandles(symbol, 7);
      
      if (dailyCandles.length < 5) {
        return {
          lastWeekStructure: null
        };
      }

      const prices = dailyCandles.map(c => c.close || 0).filter(p => p > 0);
      if (prices.length < 5) {
        return {
          lastWeekStructure: null
        };
      }

      const firstPrice = prices[0];
      const lastPrice = prices[prices.length - 1];
      const changePercent = ((lastPrice - firstPrice) / firstPrice) * 100;

      // Get highs and lows
      const highs = dailyCandles.map(c => c.high || c.close || 0);
      const lows = dailyCandles.map(c => c.low || c.close || 0);
      const maxHigh = Math.max(...highs);
      const minLow = Math.min(...lows);
      const range = maxHigh - minLow;
      const avgPrice = prices.reduce((a, b) => a + b, 0) / prices.length;

      // Check for breakout
      if (lastPrice > maxHigh * 0.98 && changePercent > 2) {
        return {
          lastWeekStructure: 'breakout'
        };
      }

      // Check for breakdown
      if (lastPrice < minLow * 1.02 && changePercent < -2) {
        return {
          lastWeekStructure: 'breakdown'
        };
      }

      // Check for trends
      if (changePercent > 3) {
        return {
          lastWeekStructure: 'uptrend'
        };
      }

      if (changePercent < -3) {
        return {
          lastWeekStructure: 'downtrend'
        };
      }

      // Sideways: small range relative to price
      if (range / avgPrice < 0.05) {
        return {
          lastWeekStructure: 'sideways'
        };
      }

      // Default to sideways
      return {
        lastWeekStructure: 'sideways'
      };

    } catch (error) {
      console.error(`[StructureAdapter] Error getting structure for ${symbol}:`, error.message);
      return {
        lastWeekStructure: null
      };
    }
  }
}

module.exports = new StructureAdapter();

