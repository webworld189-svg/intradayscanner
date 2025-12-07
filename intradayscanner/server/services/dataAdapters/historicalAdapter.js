const dhanService = require('../dhanService');

/**
 * Historical Candles Adapter
 * Fetches historical and intraday candles
 */
class HistoricalAdapter {
  /**
   * Get intraday candles
   * @param {string} symbol - Stock symbol
   * @param {string} interval - e.g., "5m", "15m"
   * @param {number} lookback - Number of candles to fetch
   */
  async getIntradayCandles(symbol, interval = '5m', lookback = 20) {
    try {
      // Use strategyService to get intraday candles
      const strategyService = require('../strategyService');
      const candles = await strategyService.getIntradayCandles(symbol);
      
      if (!candles || candles.length === 0) {
        return [];
      }

      // Normalize candle format
      return candles.slice(0, lookback).map(candle => ({
        time: candle.time || candle.timestamp || new Date().toISOString(),
        open: candle.open || candle[1] || null,
        high: candle.high || candle[2] || null,
        low: candle.low || candle[3] || null,
        close: candle.close || candle[4] || null,
        volume: candle.volume || candle[5] || null
      }));

    } catch (error) {
      console.error(`[HistoricalAdapter] Error fetching intraday candles for ${symbol}:`, error.message);
      return [];
    }
  }

  /**
   * Get daily candles for historical analysis
   */
  async getDailyCandles(symbol, days = 7) {
    try {
      const strategyService = require('../strategyService');
      const candles = await strategyService.getHistoricalData(symbol, days);
      
      if (!candles || candles.length === 0) {
        return [];
      }

      return candles.map(candle => ({
        time: candle.time || candle.timestamp || new Date().toISOString(),
        open: candle.open || candle[1] || null,
        high: candle.high || candle[2] || null,
        low: candle.low || candle[3] || null,
        close: candle.close || candle[4] || null,
        volume: candle.volume || candle[5] || null
      }));

    } catch (error) {
      console.error(`[HistoricalAdapter] Error fetching daily candles for ${symbol}:`, error.message);
      return [];
    }
  }
}

module.exports = new HistoricalAdapter();

