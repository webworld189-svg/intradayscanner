/**
 * Metric Utilities
 * Pure calculation functions (no API calls)
 */

/**
 * Calculate EMA (Exponential Moving Average)
 */
function calculateEMA(period, closesArray) {
  if (!closesArray || closesArray.length < period) {
    return null;
  }

  const multiplier = 2 / (period + 1);
  let ema = closesArray.slice(0, period).reduce((a, b) => a + b, 0) / period;

  for (let i = period; i < closesArray.length; i++) {
    ema = (closesArray[i] - ema) * multiplier + ema;
  }

  return ema;
}

/**
 * Calculate VWAP (Volume Weighted Average Price)
 */
function calculateVWAP(candlesArray) {
  if (!candlesArray || candlesArray.length === 0) {
    return null;
  }

  let totalVolume = 0;
  let totalValue = 0;

  candlesArray.forEach(candle => {
    const typicalPrice = ((candle.high || 0) + (candle.low || 0) + (candle.close || 0)) / 3;
    const volume = candle.volume || 0;
    totalValue += typicalPrice * volume;
    totalVolume += volume;
  });

  return totalVolume > 0 ? totalValue / totalVolume : null;
}

/**
 * Calculate Pivot Levels
 */
function calculatePivotLevels(high, low, close) {
  if (!high || !low || !close) {
    return {
      pivot: null,
      r1: null, r2: null, r3: null, r4: null,
      s1: null, s2: null, s3: null, s4: null
    };
  }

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

/**
 * Calculate Gap Percent
 */
function calculateGapPercent(open, previousClose) {
  if (!open || !previousClose || previousClose === 0) {
    return null;
  }

  return ((open - previousClose) / previousClose) * 100;
}

/**
 * Calculate Volume Spike
 */
function calculateVolumeSpike(currentVolume, averageVolume) {
  if (!currentVolume || !averageVolume || averageVolume === 0) {
    return null;
  }

  return currentVolume / averageVolume;
}

/**
 * Get first two candle colors
 */
function getFirstTwoCandleColors(candlesArray) {
  if (!candlesArray || candlesArray.length < 2) {
    return {
      c1: null,
      c2: null
    };
  }

  const getCandleColor = (candle) => {
    if (!candle || candle.open === null || candle.close === null) {
      return null;
    }
    if (candle.close > candle.open) return 'green';
    if (candle.close < candle.open) return 'red';
    return 'doji';
  };

  return {
    c1: getCandleColor(candlesArray[0]),
    c2: getCandleColor(candlesArray[1])
  };
}

module.exports = {
  calculateEMA,
  calculateVWAP,
  calculatePivotLevels,
  calculateGapPercent,
  calculateVolumeSpike,
  getFirstTwoCandleColors
};

