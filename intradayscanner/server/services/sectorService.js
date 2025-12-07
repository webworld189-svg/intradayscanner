const dhanService = require('./dhanService');
const dhanQuoteService = require('./dhanQuoteService');

/**
 * Sector Service
 * Calculates sector strength and performance
 */
class SectorService {
  constructor() {
    this.sectorMap = {
      'RELIANCE': 'ENERGY',
      'TCS': 'IT',
      'HDFCBANK': 'BANKING',
      'ICICIBANK': 'BANKING',
      'INFY': 'IT',
      'HINDUNILVR': 'FMCG',
      'ITC': 'FMCG',
      'SBIN': 'BANKING',
      'BHARTIARTL': 'TELECOM',
      'KOTAKBANK': 'BANKING',
      'LT': 'INFRASTRUCTURE',
      'AXISBANK': 'BANKING',
      'ASIANPAINT': 'PAINTS',
      'MARUTI': 'AUTOMOBILE',
      'TITAN': 'CONSUMER',
      'NESTLEIND': 'FMCG',
      'ULTRACEMCO': 'CEMENT',
      'WIPRO': 'IT',
      'HCLTECH': 'IT',
      'TECHM': 'IT'
    };

    this.sectorIndices = {
      'BANKING': 'NIFTY BANK',
      'IT': 'NIFTY IT',
      'FMCG': 'NIFTY FMCG',
      'PHARMA': 'NIFTY PHARMA',
      'AUTOMOBILE': 'NIFTY AUTO',
      'ENERGY': 'NIFTY ENERGY',
      'METAL': 'NIFTY METAL',
      'REALTY': 'NIFTY REALTY',
      'INFRASTRUCTURE': 'NIFTY INFRA',
      'TELECOM': 'NIFTY TELECOM'
    };

    this.cache = new Map();
    this.cacheTTL = 60000; // 1 minute
  }

  /**
   * Get sector for a stock symbol
   */
  getSectorForStock(symbol) {
    // Try exact match
    if (this.sectorMap[symbol.toUpperCase()]) {
      return this.sectorMap[symbol.toUpperCase()];
    }

    // Try partial match
    for (const [key, sector] of Object.entries(this.sectorMap)) {
      if (symbol.toUpperCase().includes(key) || key.includes(symbol.toUpperCase())) {
        return sector;
      }
    }

    // Default to general market
    return 'GENERAL';
  }

  /**
   * Get sector strength and performance
   */
  async getSectorStrength(symbol) {
    try {
      const sector = this.getSectorForStock(symbol);
      const sectorIndex = this.sectorIndices[sector] || 'NIFTY';

      // Check cache
      const cacheKey = `sector_${sectorIndex}`;
      const cached = this.cache.get(cacheKey);
      if (cached && (Date.now() - cached.timestamp) < this.cacheTTL) {
        return cached.data;
      }

      // Get Nifty and sector index data
      const [niftyData, sectorData] = await Promise.all([
        dhanService.getIndexData('NIFTY').catch(() => null),
        sectorIndex !== 'NIFTY' 
          ? dhanService.getIndexData(sectorIndex.replace('NIFTY ', '')).catch(() => null)
          : null
      ]);

      if (!niftyData || !niftyData.data) {
        return {
          sectorStrength: 'neutral',
          sectorOutperforming: false,
          sectorUnderperforming: false
        };
      }

      const niftyChange = niftyData.data.changePercent || 0;
      const sectorChange = sectorData?.data?.changePercent || niftyChange;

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
        sectorStrength,
        sectorOutperforming,
        sectorUnderperforming,
        sectorChange,
        niftyChange
      };

      // Cache it
      this.cache.set(cacheKey, {
        data: result,
        timestamp: Date.now()
      });

      return result;

    } catch (error) {
      console.error(`[SectorService] Error getting sector strength for ${symbol}:`, error);
      return {
        sectorStrength: 'neutral',
        sectorOutperforming: false,
        sectorUnderperforming: false
      };
    }
  }
}

module.exports = new SectorService();

