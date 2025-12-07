const fs = require('fs');
const path = require('path');
const dhanService = require('../dhanService');

/**
 * Sector Adapter
 * Calculates sector strength and performance
 */
class SectorAdapter {
  constructor() {
    this.sectorMappingPath = path.join(__dirname, '../../data/sector_mapping.json');
    this.sectorMapping = this.loadSectorMapping();
    this.cache = new Map();
    this.cacheTTL = 60000; // 1 minute
  }

  /**
   * Load sector mapping from JSON
   */
  loadSectorMapping() {
    try {
      if (fs.existsSync(this.sectorMappingPath)) {
        return JSON.parse(fs.readFileSync(this.sectorMappingPath, 'utf8'));
      }
    } catch (error) {
      console.error('[SectorAdapter] Error loading sector mapping:', error);
    }
    return {};
  }

  /**
   * Get sector name for a symbol
   */
  getSectorForSymbol(symbol) {
    const upperSymbol = symbol.toUpperCase();
    
    for (const [sector, symbols] of Object.entries(this.sectorMapping)) {
      if (symbols.includes(upperSymbol)) {
        return sector;
      }
    }
    
    return null;
  }

  /**
   * Get sector strength for a symbol
   */
  async getSectorStrengthForSymbol(symbol) {
    try {
      const sectorName = this.getSectorForSymbol(symbol);
      
      if (!sectorName) {
        return {
          sectorName: null,
          sectorStrength: null,
          sectorOutperforming: false,
          sectorUnderperforming: false
        };
      }

      // Check cache
      const cacheKey = `sector_${sectorName}`;
      const cached = this.cache.get(cacheKey);
      if (cached && (Date.now() - cached.timestamp) < this.cacheTTL) {
        return { ...cached.data, sectorName };
      }

      // Get Nifty change
      const niftyData = await dhanService.getIndexData('NIFTY').catch(() => null);
      const niftyChange = niftyData?.data?.changePercent || 0;

      // Get sector index change (approximate from sector stocks)
      const sectorStocks = this.sectorMapping[sectorName] || [];
      let sectorChange = 0;
      let validStocks = 0;

      // Sample a few stocks from sector to estimate sector performance
      const sampleStocks = sectorStocks.slice(0, 5);
      for (const stockSymbol of sampleStocks) {
        try {
          const quote = await require('../dhanQuoteService').getQuoteBySymbol(stockSymbol);
          if (quote && quote.change_percent !== null) {
            sectorChange += quote.change_percent;
            validStocks++;
          }
        } catch (error) {
          // Skip this stock
        }
      }

      if (validStocks > 0) {
        sectorChange = sectorChange / validStocks;
      } else {
        sectorChange = niftyChange; // Fallback to Nifty
      }

      // Determine strength
      let sectorStrength = 'neutral';
      if (sectorChange > 1) {
        sectorStrength = 'strong';
      } else if (sectorChange < -1) {
        sectorStrength = 'weak';
      }

      // Compare with Nifty
      const sectorOutperforming = sectorChange > niftyChange + 0.5;
      const sectorUnderperforming = sectorChange < niftyChange - 0.5;

      const result = {
        sectorName,
        sectorStrength,
        sectorOutperforming,
        sectorUnderperforming
      };

      // Cache it
      this.cache.set(cacheKey, {
        data: result,
        timestamp: Date.now()
      });

      return result;

    } catch (error) {
      console.error(`[SectorAdapter] Error getting sector strength for ${symbol}:`, error.message);
      return {
        sectorName: null,
        sectorStrength: null,
        sectorOutperforming: false,
        sectorUnderperforming: false
      };
    }
  }
}

module.exports = new SectorAdapter();

