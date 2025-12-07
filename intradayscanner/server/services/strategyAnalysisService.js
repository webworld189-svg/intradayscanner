/**
 * Strategy Analysis Service
 * Analyzes which conditions are most likely to fail
 */
class StrategyAnalysisService {
  /**
   * Analyze condition failure rates
   */
  analyzeConditionFailures(snapshot) {
    if (!snapshot) {
      return {
        likelyFailures: [],
        reasons: {}
      };
    }

    const likelyFailures = [];
    const reasons = {};

    // Condition 2: News Sentiment
    if (snapshot.newsSentiment !== 'positive' && snapshot.newsSentiment !== 'negative') {
      likelyFailures.push('positiveNews/negativeNews');
      reasons['positiveNews/negativeNews'] = `News sentiment is "${snapshot.newsSentiment}" (not positive/negative)`;
    }

    // Condition 3: Sector Strength
    if (snapshot.sectorStrength !== 'strong' && snapshot.sectorStrength !== 'weak') {
      likelyFailures.push('sectorStrong/sectorWeak');
      reasons['sectorStrong/sectorWeak'] = `Sector strength is "${snapshot.sectorStrength}" (not strong/weak)`;
    }
    if (snapshot.sectorStrength === 'strong' && !snapshot.sectorOutperforming) {
      likelyFailures.push('sectorStrong');
      reasons['sectorStrong'] = 'Sector is strong but not outperforming Nifty';
    }
    if (snapshot.sectorStrength === 'weak' && !snapshot.sectorUnderperforming) {
      likelyFailures.push('sectorWeak');
      reasons['sectorWeak'] = 'Sector is weak but not underperforming Nifty';
    }

    // Condition 4: OI BuildUp (for non-FNO stocks)
    if (snapshot.oiChangePercent === null) {
      likelyFailures.push('oiLongBuildUp/oiShortBuildUp');
      reasons['oiLongBuildUp/oiShortBuildUp'] = 'OI data is null (non-FNO stock or API error)';
    } else if (snapshot.oiChangePercent < 3) {
      likelyFailures.push('oiLongBuildUp/oiShortBuildUp');
      reasons['oiLongBuildUp/oiShortBuildUp'] = `OI change is ${snapshot.oiChangePercent}% (needs >= 3%)`;
    }

    // Condition 5: EMA200
    if (snapshot.aboveEMA200 === false) {
      likelyFailures.push('aboveEMA200');
      reasons['aboveEMA200'] = 'Price is below EMA200';
    }
    if (snapshot.belowEMA200 === false) {
      likelyFailures.push('belowEMA200');
      reasons['belowEMA200'] = 'Price is above EMA200';
    }

    // Condition 6: VWAP
    if (snapshot.aboveVWAP === false) {
      likelyFailures.push('aboveVWAP');
      reasons['aboveVWAP'] = 'Price is below VWAP';
    }
    if (snapshot.belowVWAP === false) {
      likelyFailures.push('belowVWAP');
      reasons['belowVWAP'] = 'Price is above VWAP';
    }

    // Condition 7: Pivot
    if (snapshot.open && snapshot.pivotR4 && snapshot.gapPercent !== null) {
      if (!(snapshot.open > snapshot.pivotR4 && snapshot.gapPercent >= 2)) {
        likelyFailures.push('pivotAboveR4');
        reasons['pivotAboveR4'] = `Open (${snapshot.open}) not above R4 (${snapshot.pivotR4}) or gap < 2%`;
      }
    }
    if (snapshot.open && snapshot.pivotS4 && snapshot.gapPercent !== null) {
      if (!(snapshot.open < snapshot.pivotS4 && snapshot.gapPercent <= -2)) {
        likelyFailures.push('pivotBelowS4');
        reasons['pivotBelowS4'] = `Open (${snapshot.open}) not below S4 (${snapshot.pivotS4}) or gap > -2%`;
      }
    }

    // Condition 8: Gap
    if (snapshot.gapPercent !== null && snapshot.gapPercent < 2) {
      likelyFailures.push('gapUp');
      reasons['gapUp'] = `Gap is ${snapshot.gapPercent}% (needs >= 2%)`;
    }
    if (snapshot.gapPercent !== null && snapshot.gapPercent > -2) {
      likelyFailures.push('gapDown');
      reasons['gapDown'] = `Gap is ${snapshot.gapPercent}% (needs <= -2%)`;
    }

    // Condition 9: First Two Candles
    if (snapshot.firstCandle1Color !== 'green' || snapshot.firstCandle2Color !== 'green') {
      likelyFailures.push('firstTwoGreenCandles');
      reasons['firstTwoGreenCandles'] = `Candles: ${snapshot.firstCandle1Color}, ${snapshot.firstCandle2Color} (need both green)`;
    }
    if (snapshot.firstCandle1Color !== 'red' || snapshot.firstCandle2Color !== 'red') {
      likelyFailures.push('firstTwoRedCandles');
      reasons['firstTwoRedCandles'] = `Candles: ${snapshot.firstCandle1Color}, ${snapshot.firstCandle2Color} (need both red)`;
    }

    // Condition 10: Volume Spike
    if (snapshot.volumeSpikeMultiple === null || snapshot.volumeSpikeMultiple < 3) {
      likelyFailures.push('volumeSpike');
      reasons['volumeSpike'] = `Volume spike is ${snapshot.volumeSpikeMultiple}x (needs >= 3x)`;
    }

    // Condition 11: Delivery
    if (snapshot.deliveryTrend !== 'increasing') {
      likelyFailures.push('deliveryAccumulation');
      reasons['deliveryAccumulation'] = `Delivery trend is "${snapshot.deliveryTrend}" (needs "increasing")`;
    }
    if (snapshot.deliveryTrend !== 'decreasing') {
      likelyFailures.push('deliveryDistribution');
      reasons['deliveryDistribution'] = `Delivery trend is "${snapshot.deliveryTrend}" (needs "decreasing")`;
    }

    // Condition 12: Week Structure
    if (snapshot.lastWeekStructure !== 'breakout' && 
        !(snapshot.lastWeekStructure === 'sideways' && snapshot.gapPercent !== null && snapshot.gapPercent >= 2)) {
      likelyFailures.push('lastWeekSidewaysThenBreakout');
      reasons['lastWeekSidewaysThenBreakout'] = `Structure is "${snapshot.lastWeekStructure}" (needs "breakout" or "sideways" with gap >= 2%)`;
    }
    if (snapshot.lastWeekStructure !== 'breakdown' && 
        !(snapshot.lastWeekStructure === 'sideways' && snapshot.gapPercent !== null && snapshot.gapPercent <= -2)) {
      likelyFailures.push('lastWeekSidewaysThenBreakdown');
      reasons['lastWeekSidewaysThenBreakdown'] = `Structure is "${snapshot.lastWeekStructure}" (needs "breakdown" or "sideways" with gap <= -2%)`;
    }

    return {
      likelyFailures,
      reasons,
      totalConditions: 13,
      estimatedMatch: 13 - likelyFailures.length
    };
  }
}

module.exports = new StrategyAnalysisService();

