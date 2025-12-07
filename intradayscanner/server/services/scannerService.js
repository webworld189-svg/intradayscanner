const universeService = require('./universeService');
const stockSnapshotService = require('./stockSnapshotService');
const dataHealthService = require('./dataHealthService');
const strategyEvaluationService = require('./strategyEvaluationService');
const stockMasterService = require('./stockMasterService');

/**
 * Scanner Service
 * Scans universes and applies strategy evaluation
 */
class ScannerService {
  /**
   * Scan for possible top gainers (bullish strategy)
   * Returns: { fno: [...], cash: [...] }
   * Only includes stocks with complete valid data
   */
  async scanPossibleTopGainers() {
    try {
      await universeService.loadUniverses();
      await stockMasterService.loadStocks();

      const fnoUniverse = universeService.getFnoUniverse();
      const cashUniverse = stockMasterService.getNonFnoStocks().slice(0, 300);

      // Scan FNO universe
      const fnoResults = await this.scanUniverse(fnoUniverse, 'bullish');
      
      // Scan CASH universe
      const cashResults = await this.scanUniverse(cashUniverse, 'bullish');

      // Sort and take top 5 for each
      const fnoTop5 = this.sortAndLimit(fnoResults, 'bullish', 5);
      const cashTop5 = this.sortAndLimit(cashResults, 'bullish', 5);

      return {
        fno: fnoTop5,
        cash: cashTop5
      };

    } catch (error) {
      console.error('[ScannerService] Error scanning gainers:', error);
      return { fno: [], cash: [] };
    }
  }

  /**
   * Scan for possible top losers (bearish strategy)
   * Returns: { fno: [...], cash: [...] }
   * Only includes stocks with complete valid data
   */
  async scanPossibleTopLosers() {
    try {
      await universeService.loadUniverses();
      await stockMasterService.loadStocks();

      const fnoUniverse = universeService.getFnoUniverse();
      const cashUniverse = stockMasterService.getNonFnoStocks().slice(0, 300);

      // Scan FNO universe
      const fnoResults = await this.scanUniverse(fnoUniverse, 'bearish');
      
      // Scan CASH universe
      const cashResults = await this.scanUniverse(cashUniverse, 'bearish');

      // Sort and take top 5 for each
      const fnoTop5 = this.sortAndLimit(fnoResults, 'bearish', 5);
      const cashTop5 = this.sortAndLimit(cashResults, 'bearish', 5);

      return {
        fno: fnoTop5,
        cash: cashTop5
      };

    } catch (error) {
      console.error('[ScannerService] Error scanning losers:', error);
      return { fno: [], cash: [] };
    }
  }

  /**
   * Scan a universe with given strategy
   * NO PLACEHOLDER DATA - Only processes stocks with complete valid data
   */
  async scanUniverse(universe, strategyType) {
    const results = [];

    // Process in batches to avoid overwhelming the API
    const batchSize = 10;
    for (let i = 0; i < universe.length; i += batchSize) {
      const batch = universe.slice(i, i + batchSize);
      
      const batchPromises = batch.map(async (stock) => {
        try {
          // Build complete snapshot
          const snapshot = await stockSnapshotService.buildStockSnapshot({
            symbol: stock.symbol,
            securityId: stock.security_id,
            segment: stock.segment
          });

          if (!snapshot) {
            console.warn(`[ScannerService] Could not build snapshot for ${stock.symbol} - SKIPPED`);
            return null;
          }

          // Health check - CRITICAL: Skip if data is incomplete
          const healthCheck = dataHealthService.validateSnapshot(snapshot);
          if (!healthCheck.isValid) {
            console.warn(`[ScannerService] ${stock.symbol} failed health check: ${healthCheck.reason} - SKIPPED`);
            return null;
          }

          // Evaluate strategy
          const evaluation = strategyType === 'bullish'
            ? strategyEvaluationService.evaluateBullish(snapshot)
            : strategyEvaluationService.evaluateBearish(snapshot);

          // Only include if has at least 11 applicable conditions AND at least 11 matched
          if (evaluation.totalConditions < 11 || evaluation.matchedConditions < 11) {
            return null;
          }

          // Calculate change percent
          const changePercent = snapshot.previousClose > 0
            ? ((snapshot.ltp - snapshot.previousClose) / snapshot.previousClose) * 100
            : null;

          return {
            symbol: stock.symbol,
            name: stock.name || stock.symbol,
            security_id: stock.security_id,
            lastPrice: snapshot.ltp,
            changePercent: changePercent !== null ? parseFloat(changePercent.toFixed(2)) : null,
            volumeSpike: snapshot.volumeSpikeMultiple,
            oiChange: snapshot.oiChangePercent,
            matchedConditions: evaluation.matchedConditions,
            totalConditions: evaluation.totalConditions,
            conditions: evaluation.conditions, // Now contains {passed, applicable} for each condition
            score: `${evaluation.matchedConditions}/${evaluation.totalConditions}`,
            outcome: evaluation.outcome
          };

        } catch (error) {
          console.error(`[ScannerService] Error processing ${stock.symbol}:`, error.message);
          return null;
        }
      });

      const batchResults = await Promise.all(batchPromises);
      results.push(...batchResults.filter(r => r !== null));

      // Small delay between batches
      if (i + batchSize < universe.length) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    }

    return results;
  }

  /**
   * Sort and limit results
   */
  sortAndLimit(results, strategyType, limit) {
    const sorted = [...results].sort((a, b) => {
      // Primary: matchedConditions desc
      if (b.matchedConditions !== a.matchedConditions) {
        return b.matchedConditions - a.matchedConditions;
      }

      if (strategyType === 'bullish') {
        // Secondary: volumeSpikeMultiple desc
        if (b.volumeSpike !== a.volumeSpike) {
          return (b.volumeSpike || 0) - (a.volumeSpike || 0);
        }
        // Tertiary: gapPercent desc
        return (b.changePercent || 0) - (a.changePercent || 0);
      } else {
        // Bearish: abs(gapPercent) desc, then volumeSpikeMultiple desc
        const absGapA = Math.abs(a.changePercent || 0);
        const absGapB = Math.abs(b.changePercent || 0);
        if (absGapB !== absGapA) {
          return absGapB - absGapA;
        }
        return (b.volumeSpike || 0) - (a.volumeSpike || 0);
      }
    });

    return sorted.slice(0, limit);
  }
}

module.exports = new ScannerService();

