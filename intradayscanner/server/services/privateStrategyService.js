/**
 * Private Strategy Service
 * Manages fixed list of private strategy stocks
 * Provides live price updates and daily history
 */

const fs = require('fs').promises;
const path = require('path');
const dhanQuoteAdapter = require('./dataAdapters/dhanQuoteAdapter');
const stockMasterService = require('./stockMasterService');

class PrivateStrategyService {
  constructor() {
    this.stocksFile = path.join(__dirname, '../data/private_strategy_stocks.json');
    this.historyFile = path.join(__dirname, '../data/private_strategy_history.json');
    this.stocks = [];
    this.history = [];
  }

  /**
   * Load private strategy stocks from file
   */
  async loadStocks() {
    try {
      const data = await fs.readFile(this.stocksFile, 'utf8');
      this.stocks = JSON.parse(data);
      console.log(`[PrivateStrategy] Loaded ${this.stocks.length} private strategy stocks`);
      return this.stocks;
    } catch (error) {
      console.error('[PrivateStrategy] Error loading stocks:', error.message);
      // Return empty array if file doesn't exist
      return [];
    }
  }

  /**
   * Get all private strategy stocks
   */
  getStocks() {
    return this.stocks;
  }

  /**
   * Get live prices for all private strategy stocks
   */
  async getLivePrices() {
    try {
      if (this.stocks.length === 0) {
        await this.loadStocks();
      }

      const prices = await Promise.all(
        this.stocks.map(async (stock) => {
          try {
            // Get security ID from stock master if not provided
            let securityId = stock.security_id;
            if (!securityId) {
              const stockData = stockMasterService.getStockBySymbol(stock.symbol);
              if (stockData) {
                securityId = stockData.security_id;
              }
            }

            if (!securityId) {
              console.warn(`[PrivateStrategy] No security ID for ${stock.symbol}`);
              return {
                symbol: stock.symbol,
                name: stock.name || stock.symbol,
                error: 'Security ID not found'
              };
            }

            // Fetch live quote
            const quote = await dhanQuoteAdapter.getQuoteBySecurityId(
              securityId,
              stock.segment || 'NSE_EQ'
            );

            if (!quote || !quote.last_price) {
              return {
                symbol: stock.symbol,
                name: stock.name || stock.symbol,
                error: 'Price not available'
              };
            }

            const previousClose = quote.previous_close || quote.close || quote.last_price;
            const change = quote.last_price - previousClose;
            const changePercent = previousClose > 0 ? (change / previousClose) * 100 : 0;

            return {
              symbol: stock.symbol,
              name: stock.name || stock.symbol,
              lastPrice: parseFloat(quote.last_price.toFixed(2)),
              previousClose: parseFloat(previousClose.toFixed(2)),
              change: parseFloat(change.toFixed(2)),
              changePercent: parseFloat(changePercent.toFixed(2)),
              open: quote.open ? parseFloat(quote.open.toFixed(2)) : null,
              high: quote.high ? parseFloat(quote.high.toFixed(2)) : null,
              low: quote.low ? parseFloat(quote.low.toFixed(2)) : null,
              volume: quote.volume || 0,
              timestamp: new Date().toISOString()
            };
          } catch (error) {
            console.error(`[PrivateStrategy] Error fetching price for ${stock.symbol}:`, error.message);
            return {
              symbol: stock.symbol,
              name: stock.name || stock.symbol,
              error: error.message
            };
          }
        })
      );

      return prices;
    } catch (error) {
      console.error('[PrivateStrategy] Error getting live prices:', error);
      return [];
    }
  }

  /**
   * Load history from file
   */
  async loadHistory() {
    try {
      const data = await fs.readFile(this.historyFile, 'utf8');
      this.history = JSON.parse(data);
      // Sort by date descending (newest first)
      this.history.sort((a, b) => new Date(b.date) - new Date(a.date));
      return this.history;
    } catch (error) {
      console.error('[PrivateStrategy] Error loading history:', error.message);
      // Return empty array if file doesn't exist
      return [];
    }
  }

  /**
   * Get history
   */
  getHistory() {
    return this.history;
  }

  /**
   * Save daily history at market close
   * Called automatically by scheduler
   */
  async saveDailyHistory() {
    try {
      console.log('[PrivateStrategy] Saving daily history...');
      
      // Get current live prices
      const prices = await this.getLivePrices();
      
      // Filter out errors
      const validPrices = prices.filter(p => !p.error && p.lastPrice);
      
      if (validPrices.length === 0) {
        console.warn('[PrivateStrategy] No valid prices to save');
        return;
      }

      // Create today's history entry
      const today = new Date();
      const dateStr = today.toISOString().split('T')[0]; // YYYY-MM-DD
      
      const historyEntry = {
        date: dateStr,
        timestamp: today.toISOString(),
        stocks: validPrices.map(price => ({
          symbol: price.symbol,
          name: price.name,
          open: price.open || price.previousClose,
          close: price.lastPrice,
          high: price.high || price.lastPrice,
          low: price.low || price.lastPrice,
          change: price.change,
          changePercent: price.changePercent,
          volume: price.volume
        }))
      };

      // Load existing history
      await this.loadHistory();

      // Check if entry for today already exists
      const existingIndex = this.history.findIndex(h => h.date === dateStr);
      if (existingIndex >= 0) {
        // Update existing entry
        this.history[existingIndex] = historyEntry;
        console.log(`[PrivateStrategy] Updated history for ${dateStr}`);
      } else {
        // Add new entry
        this.history.unshift(historyEntry); // Add to beginning
        console.log(`[PrivateStrategy] Added new history for ${dateStr}`);
      }

      // Sort by date descending
      this.history.sort((a, b) => new Date(b.date) - new Date(a.date));

      // Save to file
      await fs.writeFile(
        this.historyFile,
        JSON.stringify(this.history, null, 2),
        'utf8'
      );

      console.log(`[PrivateStrategy] ✅ Daily history saved: ${validPrices.length} stocks`);
      return historyEntry;
    } catch (error) {
      console.error('[PrivateStrategy] Error saving daily history:', error);
      throw error;
    }
  }

  /**
   * Check if market is closed (for scheduling)
   */
  isMarketClosed() {
    const now = new Date();
    const ist = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
    const hour = ist.getHours();
    const minute = ist.getMinutes();
    const day = ist.getDay(); // 0 = Sunday, 6 = Saturday

    // Weekend check
    if (day === 0 || day === 6) {
      return true;
    }

    // Market hours: 9:15 AM - 3:30 PM IST
    const marketOpen = hour > 9 || (hour === 9 && minute >= 15);
    const marketClose = hour > 15 || (hour === 15 && minute >= 30);

    return !marketOpen || marketClose;
  }
}

module.exports = new PrivateStrategyService();

