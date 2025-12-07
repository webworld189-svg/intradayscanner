const fs = require('fs');
const path = require('path');
const stockService = require('./stockService');

/**
 * Stock Master Service
 * Provides FNO/non-FNO stock classification and universe management
 */
class StockMasterService {
  constructor() {
    this.stocks = [];
    this.fnoStocks = [];
    this.nonFnoStocks = [];
    this.fnoUnderlyingSet = new Set(); // Deduplicated underlying symbols
    this.loaded = false;
  }

  /**
   * Load stocks and classify FNO vs non-FNO
   */
  async loadStocks() {
    if (this.loaded) return;

    try {
      // Ensure stockService is loaded
      await stockService.loadStocks();

      // Get all stocks and FNO stocks
      const allStocks = stockService.getAllStocks();
      const allFnoStocks = stockService.getFNOStocks();

      // Build set of FNO underlying symbols (deduplicated)
      this.fnoUnderlyingSet = new Set();
      
      // Extract underlying symbols from FNO stocks
      allFnoStocks.forEach(fnoStock => {
        // FNO symbols often have format like "RELIANCE-FUT" or "RELIANCE"
        // Extract base symbol
        const baseSymbol = fnoStock.symbol
          .replace(/-FUT$/, '')
          .replace(/-OPT$/, '')
          .replace(/-CE$/, '')
          .replace(/-PE$/, '')
          .replace(/\s+\d{2}[A-Z]{3}\d{4}\s+\d+\.?\d*\s*(CE|PE)$/i, '') // Remove option expiry/strike
          .trim()
          .toUpperCase();
        
        if (baseSymbol) {
          this.fnoUnderlyingSet.add(baseSymbol);
        }
      });

      // Classify stocks
      this.stocks = allStocks;
      this.fnoStocks = [];
      this.nonFnoStocks = [];

      allStocks.forEach(stock => {
        const isFno = this.fnoUnderlyingSet.has(stock.symbol.toUpperCase());
        
        const stockWithFlag = {
          ...stock,
          fnoFlag: isFno
        };

        if (isFno) {
          this.fnoStocks.push(stockWithFlag);
        } else {
          this.nonFnoStocks.push(stockWithFlag);
        }
      });

      this.loaded = true;
      console.log(`[StockMasterService] Loaded ${this.stocks.length} stocks`);
      console.log(`[StockMasterService] FNO stocks: ${this.fnoStocks.length}`);
      console.log(`[StockMasterService] Non-FNO stocks: ${this.nonFnoStocks.length}`);
      console.log(`[StockMasterService] FNO underlying symbols: ${this.fnoUnderlyingSet.size}`);

    } catch (error) {
      console.error('[StockMasterService] Error loading stocks:', error);
      this.stocks = [];
      this.fnoStocks = [];
      this.nonFnoStocks = [];
    }
  }

  /**
   * Get all stocks
   */
  getAllStocks() {
    return [...this.stocks];
  }

  /**
   * Get FNO eligible stocks (underlying equity)
   */
  getFnoStocks() {
    return [...this.fnoStocks];
  }

  /**
   * Get non-FNO stocks
   */
  getNonFnoStocks() {
    return [...this.nonFnoStocks];
  }

  /**
   * Get top non-FNO stocks (for CASH universe)
   */
  getNonFnoTop(limit = 300) {
    return this.nonFnoStocks.slice(0, limit);
  }

  /**
   * Check if a symbol is FNO eligible
   */
  isFnoEligible(symbol) {
    return this.fnoUnderlyingSet.has(symbol.toUpperCase());
  }

  /**
   * Get stock by symbol
   */
  getStockBySymbol(symbol) {
    return this.stocks.find(s => 
      s.symbol === symbol.toUpperCase() ||
      s.symbol === symbol.toUpperCase().replace(/-FUT$/, '').replace(/-OPT$/, '')
    ) || null;
  }
}

module.exports = new StockMasterService();

