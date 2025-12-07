const dhanService = require('./dhanService');
const stockService = require('./stockService');

class StrategyService {
  constructor() {
    this.ema200Cache = new Map();
    this.vwapCache = new Map();
    this.pivotCache = new Map();
  }

  // Calculate EMA
  calculateEMA(prices, period = 200) {
    if (prices.length < period) return null;
    
    const multiplier = 2 / (period + 1);
    let ema = prices.slice(0, period).reduce((a, b) => a + b, 0) / period;
    
    for (let i = period; i < prices.length; i++) {
      ema = (prices[i] - ema) * multiplier + ema;
    }
    
    return ema;
  }

  // Calculate VWAP
  calculateVWAP(candles) {
    if (!candles || candles.length === 0) return null;
    
    let totalVolume = 0;
    let totalValue = 0;
    
    candles.forEach(candle => {
      const typicalPrice = (candle.high + candle.low + candle.close) / 3;
      totalValue += typicalPrice * candle.volume;
      totalVolume += candle.volume;
    });
    
    return totalVolume > 0 ? totalValue / totalVolume : null;
  }

  // Calculate Pivot Levels (R4, S4)
  calculatePivotLevels(high, low, close) {
    const pivot = (high + low + close) / 3;
    const range = high - low;
    
    const r1 = pivot + range * 0.382;
    const r2 = pivot + range * 0.618;
    const r3 = pivot + range;
    const r4 = pivot + range * 1.382;
    
    const s1 = pivot - range * 0.382;
    const s2 = pivot - range * 0.618;
    const s3 = pivot - range;
    const s4 = pivot - range * 1.382;
    
    return { pivot, r1, r2, r3, r4, s1, s2, s3, s4 };
  }

  // Get historical data for calculations
  async getHistoricalData(symbol, days = 7) {
    try {
      const to = new Date();
      const from = new Date(to);
      from.setDate(from.getDate() - days);
      
      const candles = await dhanService.getHistoricalCandles(
        symbol,
        from.toISOString().split('T')[0],
        to.toISOString().split('T')[0],
        '1DAY'
      );
      
      return candles?.data || [];
    } catch (error) {
      console.error(`Error fetching historical data for ${symbol}:`, error);
      return [];
    }
  }

  // Get intraday 5-min candles
  async getIntradayCandles(symbol) {
    try {
      const today = new Date();
      const from = new Date(today);
      from.setHours(9, 15, 0, 0);
      
      const candles = await dhanService.getHistoricalCandles(
        symbol,
        from.toISOString(),
        today.toISOString(),
        '5MIN'
      );
      
      return candles?.data || [];
    } catch (error) {
      console.error(`Error fetching intraday candles for ${symbol}:`, error);
      return [];
    }
  }

  // Check if stock meets Possible Top Gainer criteria
  async checkPossibleTopGainer(stock) {
    try {
      const symbol = stock.symbol || stock.instrument_key;
      const [quote, dayCandles, intradayCandles, vwapData, oiData] = await Promise.all([
        dhanService.getMarketQuote(symbol),
        this.getHistoricalData(symbol, 7),
        this.getIntradayCandles(symbol),
        dhanService.getVWAP(symbol),
        dhanService.getFuturesOI(symbol)
      ]);

      if (!quote || !quote.data) return null;

      const currentPrice = quote.data.last_price || quote.data.close || 0;
      const openPrice = quote.data.open || currentPrice;
      const prevClose = quote.data.previous_close || openPrice;
      
      // Gap calculation
      const gapPercent = ((openPrice - prevClose) / prevClose) * 100;
      
      // EMA 200 check
      const closePrices = dayCandles.map(c => c.close || c[4]).filter(Boolean);
      const ema200 = this.calculateEMA(closePrices, 200);
      const aboveEMA200 = ema200 ? currentPrice > ema200 : false;
      
      // VWAP check
      const vwap = vwapData?.data?.vwap || this.calculateVWAP(intradayCandles);
      const aboveVWAP = vwap ? currentPrice > vwap : false;
      
      // Pivot levels
      const yesterday = dayCandles[dayCandles.length - 1] || {};
      const pivotLevels = this.calculatePivotLevels(
        yesterday.high || prevClose * 1.02,
        yesterday.low || prevClose * 0.98,
        prevClose
      );
      const aboveR4 = openPrice > pivotLevels.r4;
      
      // First 5-min candles check
      const firstTwoCandles = intradayCandles.slice(0, 2);
      const firstTwoGreen = firstTwoCandles.length >= 2 && 
        firstTwoCandles.every(c => (c.close || c[4]) > (c.open || c[1]));
      
      // Volume spike
      const avgVolume = dayCandles.length > 0 
        ? dayCandles.reduce((sum, c) => sum + (c.volume || 0), 0) / dayCandles.length 
        : 0;
      const currentVolume = quote.data.volume || 0;
      const volumeSpike = avgVolume > 0 ? currentVolume / avgVolume : 0;
      
      // OI change
      const oiChange = oiData?.data?.oi_change_percent || 0;
      const oiIncrease = oiChange >= 3;
      
      // Sideways to breakout (simplified)
      const lastWeekPrices = dayCandles.slice(-5).map(c => c.close || c[4]);
      const priceRange = Math.max(...lastWeekPrices) - Math.min(...lastWeekPrices);
      const avgPrice = lastWeekPrices.reduce((a, b) => a + b, 0) / lastWeekPrices.length;
      const sidewaysBreakout = priceRange / avgPrice < 0.05 && currentPrice > avgPrice * 1.02;
      
      // Score calculation
      let score = 0;
      if (gapPercent >= 2) score += 20;
      if (aboveEMA200) score += 15;
      if (aboveVWAP) score += 15;
      if (aboveR4) score += 15;
      if (firstTwoGreen) score += 15;
      if (volumeSpike >= 3) score += 10;
      if (oiIncrease) score += 10;
      if (sidewaysBreakout) score += 10;
      
      return {
        symbol,
        name: stock.name || symbol,
        category: stock.category,
        currentPrice,
        openPrice,
        prevClose,
        gapPercent: gapPercent.toFixed(2),
        changePercent: ((currentPrice - prevClose) / prevClose * 100).toFixed(2),
        volume: currentVolume,
        volumeSpike: volumeSpike.toFixed(2),
        oiChange: oiChange.toFixed(2),
        score,
        criteria: {
          gapUp: gapPercent >= 2,
          aboveEMA200,
          aboveVWAP,
          aboveR4,
          firstTwoGreen,
          volumeSpike: volumeSpike >= 3,
          oiIncrease,
          sidewaysBreakout
        }
      };
    } catch (error) {
      console.error(`Error checking possible top gainer for ${stock.symbol}:`, error);
      return null;
    }
  }

  // Check if stock meets Possible Top Loser criteria
  async checkPossibleTopLoser(stock) {
    try {
      const symbol = stock.symbol || stock.instrument_key;
      const [quote, dayCandles, intradayCandles, vwapData, oiData] = await Promise.all([
        dhanService.getMarketQuote(symbol),
        this.getHistoricalData(symbol, 7),
        this.getIntradayCandles(symbol),
        dhanService.getVWAP(symbol),
        dhanService.getFuturesOI(symbol)
      ]);

      if (!quote || !quote.data) return null;

      const currentPrice = quote.data.last_price || quote.data.close || 0;
      const openPrice = quote.data.open || currentPrice;
      const prevClose = quote.data.previous_close || openPrice;
      
      // Gap calculation
      const gapPercent = ((openPrice - prevClose) / prevClose) * 100;
      
      // EMA 200 check
      const closePrices = dayCandles.map(c => c.close || c[4]).filter(Boolean);
      const ema200 = this.calculateEMA(closePrices, 200);
      const belowEMA200 = ema200 ? currentPrice < ema200 : false;
      
      // VWAP check
      const vwap = vwapData?.data?.vwap || this.calculateVWAP(intradayCandles);
      const belowVWAP = vwap ? currentPrice < vwap : false;
      
      // Pivot levels
      const yesterday = dayCandles[dayCandles.length - 1] || {};
      const pivotLevels = this.calculatePivotLevels(
        yesterday.high || prevClose * 1.02,
        yesterday.low || prevClose * 0.98,
        prevClose
      );
      const belowS4 = openPrice < pivotLevels.s4;
      
      // First 5-min candles check
      const firstTwoCandles = intradayCandles.slice(0, 2);
      const firstTwoRed = firstTwoCandles.length >= 2 && 
        firstTwoCandles.every(c => (c.close || c[4]) < (c.open || c[1]));
      
      // Volume spike
      const avgVolume = dayCandles.length > 0 
        ? dayCandles.reduce((sum, c) => sum + (c.volume || 0), 0) / dayCandles.length 
        : 0;
      const currentVolume = quote.data.volume || 0;
      const volumeSpike = avgVolume > 0 ? currentVolume / avgVolume : 0;
      
      // OI change (short buildup)
      const oiChange = oiData?.data?.oi_change_percent || 0;
      const oiIncrease = oiChange >= 3; // Short buildup
      
      // Sideways to breakdown
      const lastWeekPrices = dayCandles.slice(-5).map(c => c.close || c[4]);
      const priceRange = Math.max(...lastWeekPrices) - Math.min(...lastWeekPrices);
      const avgPrice = lastWeekPrices.reduce((a, b) => a + b, 0) / lastWeekPrices.length;
      const sidewaysBreakdown = priceRange / avgPrice < 0.05 && currentPrice < avgPrice * 0.98;
      
      // Score calculation
      let score = 0;
      if (gapPercent <= -2) score += 20;
      if (belowEMA200) score += 15;
      if (belowVWAP) score += 15;
      if (belowS4) score += 15;
      if (firstTwoRed) score += 15;
      if (volumeSpike >= 3) score += 10;
      if (oiIncrease) score += 10;
      if (sidewaysBreakdown) score += 10;
      
      return {
        symbol,
        name: stock.name || symbol,
        category: stock.category,
        currentPrice,
        openPrice,
        prevClose,
        gapPercent: gapPercent.toFixed(2),
        changePercent: ((currentPrice - prevClose) / prevClose * 100).toFixed(2),
        volume: currentVolume,
        volumeSpike: volumeSpike.toFixed(2),
        oiChange: oiChange.toFixed(2),
        score,
        criteria: {
          gapDown: gapPercent <= -2,
          belowEMA200,
          belowVWAP,
          belowS4,
          firstTwoRed,
          volumeSpike: volumeSpike >= 3,
          oiIncrease,
          sidewaysBreakdown
        }
      };
    } catch (error) {
      console.error(`Error checking possible top loser for ${stock.symbol}:`, error);
      return null;
    }
  }

  // Get possible top gainers
  async getPossibleTopGainers(stocks, limit = 20) {
    const results = await Promise.all(
      stocks.map(stock => this.checkPossibleTopGainer(stock))
    );
    
    return results
      .filter(r => r !== null && r.score >= 50)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  }

  // Get possible top losers
  async getPossibleTopLosers(stocks, limit = 20) {
    const results = await Promise.all(
      stocks.map(stock => this.checkPossibleTopLoser(stock))
    );
    
    return results
      .filter(r => r !== null && r.score >= 50)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  }
}

module.exports = new StrategyService();

