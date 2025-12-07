const dhanQuoteAdapter = require('./dataAdapters/dhanQuoteAdapter');
const historicalAdapter = require('./dataAdapters/historicalAdapter');
const newsAdapter = require('./dataAdapters/newsAdapter');
const sectorAdapter = require('./dataAdapters/sectorAdapter');
const deliveryAdapter = require('./dataAdapters/deliveryAdapter');
const structureAdapter = require('./dataAdapters/structureAdapter');
const metricUtils = require('./metricUtils');

/**
 * Stock Snapshot Service
 * Builds complete intraday snapshot for a stock
 * 
 * StockIntradaySnapshot = {
 *   symbol: string;
 *   securityId: string;
 *   segment: string;
 *   ltp: number | null;
 *   previousClose: number | null;
 *   open: number | null;
 *   gapPercent: number | null;
 *   oiChangePercent: number | null;
 *   ema200: number | null;
 *   vwap: number | null;
 *   aboveEMA200: boolean | null;
 *   belowEMA200: boolean | null;
 *   aboveVWAP: boolean | null;
 *   belowVWAP: boolean | null;
 *   pivotR4: number | null;
 *   pivotS4: number | null;
 *   firstCandle1Color: "green"|"red"|"doji"|null;
 *   firstCandle2Color: "green"|"red"|"doji"|null;
 *   volumeSpikeMultiple: number | null;
 *   deliveryPercentToday: number | null;
 *   deliveryPercentAvg: number | null;
 *   deliveryTrend: "increasing"|"decreasing"|"flat"|null;
 *   lastWeekStructure: "sideways"|"uptrend"|"downtrend"|"breakout"|"breakdown"|null;
 *   sectorStrength: "strong"|"weak"|"neutral"|null;
 *   sectorOutperforming: boolean;
 *   sectorUnderperforming: boolean;
 *   newsSentiment: "positive"|"negative"|"neutral"|null;
 * }
 */
class StockSnapshotService {
  constructor() {
    this.cache = new Map();
    this.cacheTTL = 60000; // 1 minute
  }

  /**
   * Build complete stock snapshot
   */
  async buildStockSnapshot(stock) {
    try {
      const { symbol, securityId, segment } = stock;

      // Check cache
      const cacheKey = `${symbol}_${securityId}`;
      const cached = this.cache.get(cacheKey);
      if (cached && (Date.now() - cached.timestamp) < this.cacheTTL) {
        return cached.data;
      }

      // 1. Get live quote
      const quote = await dhanQuoteAdapter.getLiveQuoteBySecurityId(securityId, segment);
      if (!quote || !quote.ltp || !quote.previousClose) {
        console.warn(`[StockSnapshotService] Missing quote data for ${symbol}`);
        return null;
      }

      // 2. Get intraday candles
      const intradayCandles = await historicalAdapter.getIntradayCandles(symbol, '5m', 20);
      
      // 3. Get daily candles for EMA200
      const dailyCandles = await historicalAdapter.getDailyCandles(symbol, 200);

      // 4. Calculate metrics
      const closes = dailyCandles.map(c => c.close || 0).filter(c => c > 0);
      const ema200 = closes.length >= 200 ? metricUtils.calculateEMA(200, closes) : null;
      const vwap = intradayCandles.length > 0 ? metricUtils.calculateVWAP(intradayCandles) : null;

      // 5. Pivot levels (from previous day)
      const prevDay = dailyCandles.length > 0 ? dailyCandles[dailyCandles.length - 1] : null;
      const pivotLevels = prevDay 
        ? metricUtils.calculatePivotLevels(prevDay.high || quote.previousClose, prevDay.low || quote.previousClose, quote.previousClose)
        : metricUtils.calculatePivotLevels(quote.high || quote.previousClose, quote.low || quote.previousClose, quote.previousClose);

      // 6. Gap calculation
      const gapPercent = metricUtils.calculateGapPercent(quote.open, quote.previousClose);

      // 7. First two candles
      const candleColors = metricUtils.getFirstTwoCandleColors(intradayCandles);

      // 8. Volume spike
      const avgVolume = dailyCandles.length > 0
        ? dailyCandles.reduce((sum, c) => sum + (c.volume || 0), 0) / dailyCandles.length
        : quote.volume || 0;
      const volumeSpikeMultiple = metricUtils.calculateVolumeSpike(quote.volume, avgVolume);

      // 9. OI change (from quote)
      const oiChangePercent = quote.oiChangePercent;

      // 10. Delivery trend
      const deliveryData = await deliveryAdapter.getDeliveryTrend(symbol, securityId, segment);

      // 11. Last week structure
      const structureData = await structureAdapter.getLastWeekStructure(symbol);

      // 12. Sector strength
      const sectorData = await sectorAdapter.getSectorStrengthForSymbol(symbol);

      // 13. News sentiment
      const newsData = await newsAdapter.getNewsSentiment(symbol);

      // Build snapshot
      const snapshot = {
        symbol: symbol.toUpperCase(),
        securityId: String(securityId),
        segment: segment,
        ltp: quote.ltp,
        previousClose: quote.previousClose,
        open: quote.open,
        gapPercent: gapPercent,
        oiChangePercent: oiChangePercent,
        ema200: ema200,
        vwap: vwap,
        aboveEMA200: ema200 ? quote.ltp > ema200 : null,
        belowEMA200: ema200 ? quote.ltp < ema200 : null,
        aboveVWAP: vwap ? quote.ltp > vwap : null,
        belowVWAP: vwap ? quote.ltp < vwap : null,
        pivotR4: pivotLevels.r4,
        pivotS4: pivotLevels.s4,
        firstCandle1Color: candleColors.c1,
        firstCandle2Color: candleColors.c2,
        volumeSpikeMultiple: volumeSpikeMultiple,
        deliveryPercentToday: deliveryData.deliveryPercentToday,
        deliveryPercentAvg: deliveryData.deliveryPercentAvg,
        deliveryTrend: deliveryData.deliveryTrend,
        lastWeekStructure: structureData.lastWeekStructure,
        sectorStrength: sectorData.sectorStrength,
        sectorOutperforming: sectorData.sectorOutperforming,
        sectorUnderperforming: sectorData.sectorUnderperforming,
        newsSentiment: newsData.sentiment
      };

      // Cache it
      this.cache.set(cacheKey, {
        data: snapshot,
        timestamp: Date.now()
      });

      return snapshot;

    } catch (error) {
      console.error(`[StockSnapshotService] Error building snapshot for ${stock.symbol}:`, error);
      return null;
    }
  }
}

module.exports = new StockSnapshotService();

