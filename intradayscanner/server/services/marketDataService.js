const dhanQuoteService = require('./dhanQuoteService');
const dhanService = require('./dhanService');
const strategyService = require('./strategyService');
const stockMasterService = require('./stockMasterService');
const sectorService = require('./sectorService');
const newsService = require('./newsService');

/**
 * Market Data Service
 * Provides intraday snapshot data for strategy evaluation
 * 
 * StockIntradaySnapshot = {
 *   symbol: string;
 *   securityId: string;
 *   segment: string;
 *   lastPrice: number;
 *   previousClose: number;
 *   gapPercent: number;
 *   openInterestChangePercent: number;
 *   aboveEMA200: boolean;
 *   aboveVWAP: boolean;
 *   belowEMA200: boolean;
 *   belowVWAP: boolean;
 *   pivotR4: number;
 *   pivotS4: number;
 *   openPrice: number;
 *   firstCandle1Color: "green" | "red" | "doji" | null;
 *   firstCandle2Color: "green" | "red" | "doji" | null;
 *   volumeSpikeMultiple: number;
 *   deliveryPercentToday: number;
 *   deliveryPercentAvg: number;
 *   deliveryTrend: "increasing" | "decreasing" | "flat" | null;
 *   lastWeekStructure: "sideways" | "uptrend" | "downtrend" | "breakout" | "breakdown" | null;
 *   sectorStrength: "strong" | "weak" | "neutral" | null;
 *   sectorOutperforming: boolean;
 *   sectorUnderperforming: boolean;
 *   newsSentiment: "positive" | "negative" | "neutral" | null;
 * }
 */
class MarketDataService {
  constructor() {
    this.cache = new Map();
    this.cacheTTL = 60000; // 1 minute cache
  }

  /**
   * Get intraday snapshot for a stock
   */
  async getIntradaySnapshot(symbol, securityId, segment) {
    try {
      // Check cache
      const cacheKey = `${symbol}_${securityId}`;
      const cached = this.cache.get(cacheKey);
      if (cached && (Date.now() - cached.timestamp) < this.cacheTTL) {
        return cached.data;
      }

      // Get quote
      const quote = await dhanQuoteService.getQuoteBySecurityId(securityId, segment);
      if (!quote) {
        return null;
      }

      // Get historical data for calculations
      const historicalData = await strategyService.getHistoricalData(symbol, 7);
      const intradayCandles = await strategyService.getIntradayCandles(symbol);

      // Calculate indicators
      const prices = historicalData.map(d => d.close || d.last_price || 0).filter(p => p > 0);
      const ema200 = strategyService.calculateEMA(prices, 200);
      const vwap = strategyService.calculateVWAP(intradayCandles);

      // Pivot levels (from previous day)
      const prevDay = historicalData[historicalData.length - 1] || {};
      const pivotLevels = strategyService.calculatePivotLevels(
        prevDay.high || quote.high || quote.last_price,
        prevDay.low || quote.low || quote.last_price,
        prevDay.close || quote.previous_close || quote.last_price
      );

      // Gap calculation
      const openPrice = quote.open || quote.last_price;
      const previousClose = quote.previous_close || quote.close || quote.last_price;
      const gapPercent = previousClose > 0 
        ? ((openPrice - previousClose) / previousClose) * 100 
        : 0;

      // First two 5-min candles
      const firstCandle1 = intradayCandles[0] || {};
      const firstCandle2 = intradayCandles[1] || {};
      
      const getCandleColor = (candle) => {
        if (!candle || !candle.open || !candle.close) return null;
        if (candle.close > candle.open) return 'green';
        if (candle.close < candle.open) return 'red';
        return 'doji';
      };

      const firstCandle1Color = getCandleColor(firstCandle1);
      const firstCandle2Color = getCandleColor(firstCandle2);

      // Volume spike (current vs average)
      const currentVolume = quote.volume || 0;
      const avgVolume = historicalData.length > 0
        ? historicalData.reduce((sum, d) => sum + (d.volume || 0), 0) / historicalData.length
        : currentVolume;
      const volumeSpikeMultiple = avgVolume > 0 ? currentVolume / avgVolume : 1;

      // OI change - Fetch from Dhan API for FNO stocks
      let openInterestChangePercent = 0;
      try {
        // Check if stock is FNO eligible
        const isFno = stockMasterService.isFnoEligible(symbol);
        if (isFno) {
          const oiData = await dhanService.getFuturesOI(symbol);
          if (oiData && oiData.data) {
            openInterestChangePercent = oiData.data.oi_change_percent || 0;
          }
        }
      } catch (error) {
        console.warn(`[MarketDataService] Could not fetch OI for ${symbol}:`, error.message);
      }

      // Delivery data - Calculate from volume and price movement
      // Note: Dhan API doesn't provide delivery data directly
      // Using volume trend as proxy for delivery trend
      let deliveryPercentToday = 0;
      let deliveryPercentAvg = 0;
      let deliveryTrend = 'flat';
      
      try {
        // Calculate delivery trend from volume and price correlation
        if (historicalData.length >= 5) {
          const recentVolumes = historicalData.slice(-5).map(d => d.volume || 0);
          const avgRecentVolume = recentVolumes.reduce((a, b) => a + b, 0) / recentVolumes.length;
          const olderVolumes = historicalData.slice(-10, -5).map(d => d.volume || 0);
          const avgOlderVolume = olderVolumes.length > 0 
            ? olderVolumes.reduce((a, b) => a + b, 0) / olderVolumes.length 
            : avgRecentVolume;

          // If volume increasing with price increase = accumulation
          // If volume increasing with price decrease = distribution
          const priceTrend = quote.last_price > previousClose;
          const volumeTrend = avgRecentVolume > avgOlderVolume * 1.2;

          if (volumeTrend && priceTrend) {
            deliveryTrend = 'increasing'; // Accumulation
          } else if (volumeTrend && !priceTrend) {
            deliveryTrend = 'decreasing'; // Distribution
          } else {
            deliveryTrend = 'flat';
          }

          // Estimate delivery % (volume-based proxy)
          deliveryPercentToday = volumeTrend ? 45 : 35; // Placeholder estimate
          deliveryPercentAvg = 40; // Placeholder average
        }
      } catch (error) {
        console.warn(`[MarketDataService] Could not calculate delivery trend for ${symbol}:`, error.message);
      }

      // Last week structure
      const lastWeekStructure = this.analyzeWeekStructure(historicalData);

      // Sector data - Fetch from sector service
      let sectorStrength = 'neutral';
      let sectorOutperforming = false;
      let sectorUnderperforming = false;
      
      try {
        const sectorData = await sectorService.getSectorStrength(symbol);
        sectorStrength = sectorData.sectorStrength || 'neutral';
        sectorOutperforming = sectorData.sectorOutperforming || false;
        sectorUnderperforming = sectorData.sectorUnderperforming || false;
      } catch (error) {
        console.warn(`[MarketDataService] Could not fetch sector data for ${symbol}:`, error.message);
      }

      // News sentiment - Fetch from news service
      let newsSentiment = 'neutral';
      try {
        newsSentiment = await newsService.getNewsSentiment(symbol);
      } catch (error) {
        console.warn(`[MarketDataService] Could not fetch news sentiment for ${symbol}:`, error.message);
      }

      // Build snapshot
      const snapshot = {
        symbol: symbol.toUpperCase(),
        securityId: String(securityId),
        segment: segment,
        lastPrice: quote.last_price,
        previousClose: previousClose,
        gapPercent: parseFloat(gapPercent.toFixed(2)),
        openInterestChangePercent: openInterestChangePercent,
        aboveEMA200: ema200 ? quote.last_price > ema200 : false,
        aboveVWAP: vwap ? quote.last_price > vwap : false,
        belowEMA200: ema200 ? quote.last_price < ema200 : false,
        belowVWAP: vwap ? quote.last_price < vwap : false,
        pivotR4: pivotLevels.r4,
        pivotS4: pivotLevels.s4,
        openPrice: openPrice,
        firstCandle1Color: firstCandle1Color,
        firstCandle2Color: firstCandle2Color,
        volumeSpikeMultiple: parseFloat(volumeSpikeMultiple.toFixed(2)),
        deliveryPercentToday: deliveryPercentToday,
        deliveryPercentAvg: deliveryPercentAvg,
        deliveryTrend: deliveryTrend,
        lastWeekStructure: lastWeekStructure,
        sectorStrength: sectorStrength,
        sectorOutperforming: sectorOutperforming,
        sectorUnderperforming: sectorUnderperforming,
        newsSentiment: newsSentiment
      };

      // Cache it
      this.cache.set(cacheKey, {
        data: snapshot,
        timestamp: Date.now()
      });

      return snapshot;

    } catch (error) {
      console.error(`[MarketDataService] Error getting snapshot for ${symbol}:`, error);
      return null;
    }
  }

  /**
   * Analyze last week structure
   */
  analyzeWeekStructure(historicalData) {
    if (!historicalData || historicalData.length < 5) {
      return 'sideways';
    }

    const prices = historicalData.map(d => d.close || d.last_price || 0).filter(p => p > 0);
    if (prices.length < 5) return 'sideways';

    const firstPrice = prices[0];
    const lastPrice = prices[prices.length - 1];
    const changePercent = ((lastPrice - firstPrice) / firstPrice) * 100;

    // Check for breakout/breakdown
    const highs = historicalData.map(d => d.high || d.close || 0);
    const lows = historicalData.map(d => d.low || d.close || 0);
    const maxHigh = Math.max(...highs);
    const minLow = Math.min(...lows);
    const range = maxHigh - minLow;
    const avgPrice = prices.reduce((a, b) => a + b, 0) / prices.length;

    // Breakout: price breaks above recent high
    if (lastPrice > maxHigh * 0.98 && changePercent > 2) {
      return 'breakout';
    }

    // Breakdown: price breaks below recent low
    if (lastPrice < minLow * 1.02 && changePercent < -2) {
      return 'breakdown';
    }

    // Trend detection
    if (changePercent > 3) return 'uptrend';
    if (changePercent < -3) return 'downtrend';

    // Sideways: small range
    if (range / avgPrice < 0.05) return 'sideways';

    return 'sideways';
  }

  /**
   * Clear cache
   */
  clearCache() {
    this.cache.clear();
  }
}

module.exports = new MarketDataService();

