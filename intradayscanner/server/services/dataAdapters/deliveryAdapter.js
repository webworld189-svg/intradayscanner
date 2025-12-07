const historicalAdapter = require('./historicalAdapter');
const dhanQuoteAdapter = require('./dhanQuoteAdapter');

/**
 * Delivery Adapter
 * Calculates delivery trend from volume and price correlation
 */
class DeliveryAdapter {
  /**
   * Get delivery trend for a symbol
   * Note: Dhan API doesn't provide direct delivery data
   * We use volume-price correlation as proxy
   */
  async getDeliveryTrend(symbol, securityId, segment) {
    try {
      // Get recent daily candles
      const dailyCandles = await historicalAdapter.getDailyCandles(symbol, 10);
      
      if (dailyCandles.length < 5) {
        return {
          deliveryPercentToday: null,
          deliveryPercentAvg: null,
          deliveryTrend: null
        };
      }

      // Get current quote
      const quote = await dhanQuoteAdapter.getLiveQuoteBySecurityId(securityId, segment);
      if (!quote || !quote.ltp || !quote.previousClose) {
        return {
          deliveryPercentToday: null,
          deliveryPercentAvg: null,
          deliveryTrend: null
        };
      }

      // Calculate volume trends
      const recentVolumes = dailyCandles.slice(-5).map(c => c.volume || 0);
      const olderVolumes = dailyCandles.slice(-10, -5).map(c => c.volume || 0);
      
      const avgRecentVolume = recentVolumes.reduce((a, b) => a + b, 0) / recentVolumes.length;
      const avgOlderVolume = olderVolumes.length > 0 
        ? olderVolumes.reduce((a, b) => a + b, 0) / olderVolumes.length 
        : avgRecentVolume;

      // Calculate price trends
      const recentPrices = dailyCandles.slice(-5).map(c => c.close || 0);
      const olderPrices = dailyCandles.slice(-10, -5).map(c => c.close || 0);
      
      const avgRecentPrice = recentPrices.reduce((a, b) => a + b, 0) / recentPrices.length;
      const avgOlderPrice = olderPrices.length > 0
        ? olderPrices.reduce((a, b) => a + b, 0) / olderPrices.length
        : avgRecentPrice;

      // Determine trend
      const volumeIncreasing = avgRecentVolume > avgOlderVolume * 1.2;
      const priceIncreasing = avgRecentPrice > avgOlderPrice;

      let deliveryTrend = 'flat';
      if (volumeIncreasing && priceIncreasing) {
        deliveryTrend = 'increasing'; // Accumulation
      } else if (volumeIncreasing && !priceIncreasing) {
        deliveryTrend = 'decreasing'; // Distribution
      }

      // Estimate delivery % (volume-based proxy)
      // In real scenario, this would come from NSE/BSE delivery data
      const deliveryPercentToday = volumeIncreasing ? 45 : 35;
      const deliveryPercentAvg = 40;

      return {
        deliveryPercentToday,
        deliveryPercentAvg,
        deliveryTrend
      };

    } catch (error) {
      console.error(`[DeliveryAdapter] Error getting delivery trend for ${symbol}:`, error.message);
      return {
        deliveryPercentToday: null,
        deliveryPercentAvg: null,
        deliveryTrend: null
      };
    }
  }
}

module.exports = new DeliveryAdapter();

