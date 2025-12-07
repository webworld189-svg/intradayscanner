/**
 * Strategy Evaluation Service
 * Evaluates 13 conditions for bullish (gainers) and bearish (losers) strategies
 * Uses smart scoring: N/A conditions don't count as failures
 */

class StrategyEvaluationService {
  /**
   * Evaluate bullish strategy (Possible Top Gainer)
   * Returns: { matchedConditions, totalConditions, conditions, isCandidate, outcome }
   * Conditions structure: { passed: boolean, applicable: boolean }
   */
  evaluateBullish(snapshot) {
    if (!snapshot) {
      return {
        matchedConditions: 0,
        totalConditions: 0,
        conditions: {},
        isCandidate: false,
        outcome: 'Invalid snapshot'
      };
    }

    // Check if stock is FNO (for OI condition applicability)
    const isFNO = snapshot.segment && (
      snapshot.segment.includes('FNO') || 
      snapshot.segment.includes('FUT') || 
      snapshot.segment.includes('OPT')
    );

    const conditions = {
      // 1. marketTypeCashFuture - Always applicable and true if stock is in universe
      marketTypeCashFuture: {
        applicable: true,
        passed: true
      },

      // 2. positiveNews - Only applicable if news is positive or negative (not neutral)
      positiveNews: (() => {
        if (snapshot.newsSentiment === 'positive') {
          return { applicable: true, passed: true };
        } else if (snapshot.newsSentiment === 'negative') {
          return { applicable: true, passed: false };
        } else {
          // neutral or null - not applicable
          return { applicable: false, passed: false };
        }
      })(),

      // 3. sectorStrong - Only applicable if sector is strong or weak (not neutral)
      sectorStrong: (() => {
        if (snapshot.sectorStrength === 'strong') {
          return {
            applicable: true,
            passed: snapshot.sectorOutperforming === true
          };
        } else if (snapshot.sectorStrength === 'weak') {
          return { applicable: true, passed: false }; // Weak sector doesn't help bullish
        } else {
          // neutral or null - not applicable
          return { applicable: false, passed: false };
        }
      })(),

      // 4. oiLongBuildUp - Only applicable for FNO stocks
      oiLongBuildUp: (() => {
        if (!isFNO) {
          return { applicable: false, passed: false }; // N/A for non-FNO
        }
        // For FNO stocks, check if OI data is available and meets threshold
        if (snapshot.oiChangePercent !== null && snapshot.oiChangePercent >= 3) {
          return { applicable: true, passed: true };
        } else {
          return { applicable: true, passed: false };
        }
      })(),

      // 5. aboveEMA200 - Applicable if EMA200 is available
      aboveEMA200: (() => {
        if (snapshot.ema200 === null || snapshot.aboveEMA200 === null) {
          return { applicable: false, passed: false };
        }
        return {
          applicable: true,
          passed: snapshot.aboveEMA200 === true
        };
      })(),

      // 6. aboveVWAP - Applicable if VWAP is available
      aboveVWAP: (() => {
        if (snapshot.vwap === null || snapshot.aboveVWAP === null) {
          return { applicable: false, passed: false };
        }
        return {
          applicable: true,
          passed: snapshot.aboveVWAP === true
        };
      })(),

      // 7. pivotAboveR4 - Applicable if pivot data is available
      pivotAboveR4: (() => {
        if (snapshot.open === null || snapshot.pivotR4 === null || snapshot.gapPercent === null) {
          return { applicable: false, passed: false };
        }
        return {
          applicable: true,
          passed: snapshot.open > snapshot.pivotR4 && snapshot.gapPercent >= 2
        };
      })(),

      // 8. gapUp - Strict condition, always applicable if gap data exists
      gapUp: (() => {
        if (snapshot.gapPercent === null) {
          return { applicable: false, passed: false };
        }
        return {
          applicable: true,
          passed: snapshot.gapPercent >= 2
        };
      })(),

      // 9. firstTwoGreenCandles - Applicable if candle data is available
      firstTwoGreenCandles: (() => {
        if (snapshot.firstCandle1Color === null || snapshot.firstCandle2Color === null) {
          return { applicable: false, passed: false };
        }
        return {
          applicable: true,
          passed: snapshot.firstCandle1Color === 'green' && snapshot.firstCandle2Color === 'green'
        };
      })(),

      // 10. volumeSpike - Strict condition, always applicable if volume data exists
      volumeSpike: (() => {
        if (snapshot.volumeSpikeMultiple === null) {
          return { applicable: false, passed: false };
        }
        return {
          applicable: true,
          passed: snapshot.volumeSpikeMultiple >= 3
        };
      })(),

      // 11. deliveryAccumulation - Only applicable if delivery trend is increasing or decreasing (not flat)
      deliveryAccumulation: (() => {
        if (snapshot.deliveryTrend === 'increasing') {
          return { applicable: true, passed: true };
        } else if (snapshot.deliveryTrend === 'decreasing') {
          return { applicable: true, passed: false }; // Decreasing doesn't help bullish
        } else {
          // flat or null - not applicable
          return { applicable: false, passed: false };
        }
      })(),

      // 12. lastWeekSidewaysThenBreakout - Applicable if structure data is available
      lastWeekSidewaysThenBreakout: (() => {
        if (snapshot.lastWeekStructure === null) {
          return { applicable: false, passed: false };
        }
        const isBreakout = snapshot.lastWeekStructure === 'breakout' ||
          (snapshot.lastWeekStructure === 'sideways' && snapshot.gapPercent !== null && snapshot.gapPercent >= 2);
        return {
          applicable: true,
          passed: isBreakout
        };
      })(),

      // 13. outcomeLabel - Meta field, always applicable and true
      outcomeLabel: {
        applicable: true,
        passed: true
      }
    };

    // Calculate scoring: only count applicable conditions
    const allKeys = Object.keys(conditions);
    const applicableConditions = allKeys.filter(
      key => conditions[key].applicable === true
    );
    const matchedConditions = applicableConditions.filter(
      key => conditions[key].passed === true
    ).length;

    const totalApplicable = applicableConditions.length;

    // Decision rule: must have at least 11 applicable conditions AND at least 11 matched
    const isCandidate = totalApplicable >= 11 && matchedConditions >= 11;

    // Debug logging
    if (totalApplicable < 11) {
      console.log(`[STRATEGY] Skipping ${snapshot.symbol} due to low applicable conditions: ${totalApplicable}/13`);
    } else if (isCandidate) {
      console.log(`[STRATEGY] PASS ${snapshot.symbol}: ${matchedConditions}/${totalApplicable}`);
    } else {
      console.log(`[STRATEGY] FAIL ${snapshot.symbol}: ${matchedConditions}/${totalApplicable} (need 11/11+)`);
    }

    return {
      matchedConditions,
      totalConditions: totalApplicable,
      conditions,
      isCandidate,
      outcome: isCandidate ? 'High-probability gainer candidate' : `Only ${matchedConditions}/${totalApplicable} conditions matched`
    };
  }

  /**
   * Alias for backward compatibility
   */
  evaluateBullishStrategy(snapshot) {
    return this.evaluateBullish(snapshot);
  }

  /**
   * Evaluate bearish strategy (Possible Top Loser)
   * Returns: { matchedConditions, totalConditions, conditions, isCandidate, outcome }
   * Conditions structure: { passed: boolean, applicable: boolean }
   */
  evaluateBearish(snapshot) {
    if (!snapshot) {
      return {
        matchedConditions: 0,
        totalConditions: 0,
        conditions: {},
        isCandidate: false,
        outcome: 'Invalid snapshot'
      };
    }

    // Check if stock is FNO (for OI condition applicability)
    const isFNO = snapshot.segment && (
      snapshot.segment.includes('FNO') || 
      snapshot.segment.includes('FUT') || 
      snapshot.segment.includes('OPT')
    );

    const conditions = {
      // 1. marketTypeCashFuture - Always applicable and true if stock is in universe
      marketTypeCashFuture: {
        applicable: true,
        passed: true
      },

      // 2. negativeNews - Only applicable if news is positive or negative (not neutral)
      negativeNews: (() => {
        if (snapshot.newsSentiment === 'negative') {
          return { applicable: true, passed: true };
        } else if (snapshot.newsSentiment === 'positive') {
          return { applicable: true, passed: false };
        } else {
          // neutral or null - not applicable
          return { applicable: false, passed: false };
        }
      })(),

      // 3. sectorWeak - Only applicable if sector is strong or weak (not neutral)
      sectorWeak: (() => {
        if (snapshot.sectorStrength === 'weak') {
          return {
            applicable: true,
            passed: snapshot.sectorUnderperforming === true
          };
        } else if (snapshot.sectorStrength === 'strong') {
          return { applicable: true, passed: false }; // Strong sector doesn't help bearish
        } else {
          // neutral or null - not applicable
          return { applicable: false, passed: false };
        }
      })(),

      // 4. oiShortBuildUp - Only applicable for FNO stocks
      oiShortBuildUp: (() => {
        if (!isFNO) {
          return { applicable: false, passed: false }; // N/A for non-FNO
        }
        // For FNO stocks, check if OI data is available and meets threshold
        if (snapshot.oiChangePercent !== null && snapshot.oiChangePercent >= 3) {
          return { applicable: true, passed: true };
        } else {
          return { applicable: true, passed: false };
        }
      })(),

      // 5. belowEMA200 - Applicable if EMA200 is available
      belowEMA200: (() => {
        if (snapshot.ema200 === null || snapshot.belowEMA200 === null) {
          return { applicable: false, passed: false };
        }
        return {
          applicable: true,
          passed: snapshot.belowEMA200 === true
        };
      })(),

      // 6. belowVWAP - Applicable if VWAP is available
      belowVWAP: (() => {
        if (snapshot.vwap === null || snapshot.belowVWAP === null) {
          return { applicable: false, passed: false };
        }
        return {
          applicable: true,
          passed: snapshot.belowVWAP === true
        };
      })(),

      // 7. pivotBelowS4 - Applicable if pivot data is available
      pivotBelowS4: (() => {
        if (snapshot.open === null || snapshot.pivotS4 === null || snapshot.gapPercent === null) {
          return { applicable: false, passed: false };
        }
        return {
          applicable: true,
          passed: snapshot.open < snapshot.pivotS4 && snapshot.gapPercent <= -2
        };
      })(),

      // 8. gapDown - Strict condition, always applicable if gap data exists
      gapDown: (() => {
        if (snapshot.gapPercent === null) {
          return { applicable: false, passed: false };
        }
        return {
          applicable: true,
          passed: snapshot.gapPercent <= -2
        };
      })(),

      // 9. firstTwoRedCandles - Applicable if candle data is available
      firstTwoRedCandles: (() => {
        if (snapshot.firstCandle1Color === null || snapshot.firstCandle2Color === null) {
          return { applicable: false, passed: false };
        }
        return {
          applicable: true,
          passed: snapshot.firstCandle1Color === 'red' && snapshot.firstCandle2Color === 'red'
        };
      })(),

      // 10. volumeSpikeSelling - Strict condition, always applicable if volume data exists
      volumeSpikeSelling: (() => {
        if (snapshot.volumeSpikeMultiple === null) {
          return { applicable: false, passed: false };
        }
        return {
          applicable: true,
          passed: snapshot.volumeSpikeMultiple >= 3
        };
      })(),

      // 11. deliveryDistribution - Only applicable if delivery trend is increasing or decreasing (not flat)
      deliveryDistribution: (() => {
        if (snapshot.deliveryTrend === 'decreasing') {
          return { applicable: true, passed: true };
        } else if (snapshot.deliveryTrend === 'increasing') {
          return { applicable: true, passed: false }; // Increasing doesn't help bearish
        } else {
          // flat or null - not applicable
          return { applicable: false, passed: false };
        }
      })(),

      // 12. lastWeekSidewaysThenBreakdown - Applicable if structure data is available
      lastWeekSidewaysThenBreakdown: (() => {
        if (snapshot.lastWeekStructure === null) {
          return { applicable: false, passed: false };
        }
        const isBreakdown = snapshot.lastWeekStructure === 'breakdown' ||
          (snapshot.lastWeekStructure === 'sideways' && snapshot.gapPercent !== null && snapshot.gapPercent <= -2);
        return {
          applicable: true,
          passed: isBreakdown
        };
      })(),

      // 13. outcomeLabel - Meta field, always applicable and true
      outcomeLabel: {
        applicable: true,
        passed: true
      }
    };

    // Calculate scoring: only count applicable conditions
    const allKeys = Object.keys(conditions);
    const applicableConditions = allKeys.filter(
      key => conditions[key].applicable === true
    );
    const matchedConditions = applicableConditions.filter(
      key => conditions[key].passed === true
    ).length;

    const totalApplicable = applicableConditions.length;

    // Decision rule: must have at least 11 applicable conditions AND at least 11 matched
    const isCandidate = totalApplicable >= 11 && matchedConditions >= 11;

    // Debug logging
    if (totalApplicable < 11) {
      console.log(`[STRATEGY] Skipping ${snapshot.symbol} due to low applicable conditions: ${totalApplicable}/13`);
    } else if (isCandidate) {
      console.log(`[STRATEGY] PASS ${snapshot.symbol}: ${matchedConditions}/${totalApplicable}`);
    } else {
      console.log(`[STRATEGY] FAIL ${snapshot.symbol}: ${matchedConditions}/${totalApplicable} (need 11/11+)`);
    }

    return {
      matchedConditions,
      totalConditions: totalApplicable,
      conditions,
      isCandidate,
      outcome: isCandidate ? 'High-probability loser candidate' : `Only ${matchedConditions}/${totalApplicable} conditions matched`
    };
  }

  /**
   * Alias for backward compatibility
   */
  evaluateBearishStrategy(snapshot) {
    return this.evaluateBearish(snapshot);
  }
}

module.exports = new StrategyEvaluationService();
