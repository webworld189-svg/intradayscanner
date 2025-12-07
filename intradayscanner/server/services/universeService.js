const fs = require('fs');
const path = require('path');
const stockMasterService = require('./stockMasterService');

/**
 * Universe Service
 * Manages FNO_UNIVERSE (196 stocks) and CASH_UNIVERSE (300 stocks)
 */
class UniverseService {
  constructor() {
    this.fnoUniverse = [];
    this.cashUniverse = [];
    this.loaded = false;
    this.fnoUniversePath = path.join(__dirname, '../data/universe_fno.json');
    this.cashUniversePath = path.join(__dirname, '../data/universe_cash.json');
  }

  /**
   * Load or create universes
   */
  async loadUniverses() {
    if (this.loaded) return;

    try {
      // Ensure stock master is loaded
      await stockMasterService.loadStocks();

      // Try to load from files first
      if (fs.existsSync(this.fnoUniversePath) && fs.existsSync(this.cashUniversePath)) {
        this.fnoUniverse = JSON.parse(fs.readFileSync(this.fnoUniversePath, 'utf8'));
        this.cashUniverse = JSON.parse(fs.readFileSync(this.cashUniversePath, 'utf8'));
        console.log(`[UniverseService] Loaded from files: FNO=${this.fnoUniverse.length}, CASH=${this.cashUniverse.length}`);
        this.loaded = true;
        return;
      }

      // Create universes
      await this.createUniverses();
      this.loaded = true;

    } catch (error) {
      console.error('[UniverseService] Error loading universes:', error);
      this.fnoUniverse = [];
      this.cashUniverse = [];
    }
  }

  /**
   * Create FNO and CASH universes
   */
  async createUniverses() {
    const fnoStocks = stockMasterService.getFnoStocks();
    const nonFnoStocks = stockMasterService.getNonFnoStocks();

    // FNO_UNIVERSE: Deduplicate by underlying symbol, take unique stocks
    const fnoMap = new Map();
    fnoStocks.forEach(stock => {
      const key = stock.symbol.toUpperCase();
      if (!fnoMap.has(key)) {
        fnoMap.set(key, stock);
      }
    });

    this.fnoUniverse = Array.from(fnoMap.values())
      .slice(0, 196) // Target ~196 stocks
      .map(stock => ({
        symbol: stock.symbol,
        name: stock.name,
        security_id: stock.security_id,
        exchange: stock.exchange,
        segment: stock.segment
      }));

    // CASH_UNIVERSE: Top 300 non-FNO stocks
    // For now, sort by symbol (alphabetically) as proxy for liquidity
    // In production, would sort by volume/market cap
    this.cashUniverse = nonFnoStocks
      .sort((a, b) => {
        // Prefer NSE over BSE
        if (a.exchange !== b.exchange) {
          return a.exchange === 'NSE' ? -1 : 1;
        }
        return a.symbol.localeCompare(b.symbol);
      })
      .slice(0, 300)
      .map(stock => ({
        symbol: stock.symbol,
        name: stock.name,
        security_id: stock.security_id,
        exchange: stock.exchange,
        segment: stock.segment
      }));

    // Save to files
    this.saveUniverses();

    console.log(`[UniverseService] Created universes: FNO=${this.fnoUniverse.length}, CASH=${this.cashUniverse.length}`);
  }

  /**
   * Save universes to files
   */
  saveUniverses() {
    try {
      const dataDir = path.dirname(this.fnoUniversePath);
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }

      fs.writeFileSync(
        this.fnoUniversePath,
        JSON.stringify(this.fnoUniverse, null, 2)
      );

      fs.writeFileSync(
        this.cashUniversePath,
        JSON.stringify(this.cashUniverse, null, 2)
      );

      console.log('[UniverseService] Saved universes to files');
    } catch (error) {
      console.error('[UniverseService] Error saving universes:', error);
    }
  }

  /**
   * Get FNO universe
   */
  getFnoUniverse() {
    return [...this.fnoUniverse];
  }

  /**
   * Get CASH universe
   */
  getCashUniverse() {
    return [...this.cashUniverse];
  }

  /**
   * Refresh universes
   */
  async refresh() {
    this.loaded = false;
    await this.loadUniverses();
  }
}

module.exports = new UniverseService();

