const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

class StockService {
  constructor() {
    this.csvPath = path.join(__dirname, '../data/dhan_instruments.csv');
    this.jsonPath = path.join(__dirname, '../data/stock_master.json');
    this.stocks = [];
    this.fnoStocks = [];
    this.loaded = false;
  }

  // Parse CSV and extract equity stocks
  async parseCSV() {
    return new Promise((resolve, reject) => {
      const stocks = [];
      const fnoStocks = [];

      if (!fs.existsSync(this.csvPath)) {
        console.warn(`[StockService] CSV file not found: ${this.csvPath}`);
        resolve({ stocks: [], fnoStocks: [] });
        return;
      }

      fs.createReadStream(this.csvPath)
        .pipe(csv())
        .on('data', (row) => {
          try {
            // Handle Dhan CSV format: EXCH_ID, SEGMENT, SECURITY_ID, SYMBOL_NAME, DISPLAY_NAME
            const exchId = (row.EXCH_ID || row.exch_id || '').trim().toUpperCase();
            const segment = (row.SEGMENT || row.segment || '').trim().toUpperCase();
            const securityId = String(row.SECURITY_ID || row.security_id || row.securityId || '').trim();
            const symbol = String(row.SYMBOL_NAME || row.symbol_name || row.symbol || row.tradingSymbol || '').trim().toUpperCase();
            const name = String(row.DISPLAY_NAME || row.display_name || row.name || row.companyName || symbol || '').trim();
            const instrumentType = (row.INSTRUMENT || row.instrument || '').trim().toUpperCase();

            // Build instrument_key for compatibility
            const instrumentKey = `${exchId}_${segment}|${symbol}`;

            // Extract equity stocks (INSTRUMENT='EQUITY' and SEGMENT='E')
            if ((exchId === 'NSE' || exchId === 'BSE') && 
                (segment === 'E' || segment === 'EQ') && 
                instrumentType === 'EQUITY') {
              const stock = {
                security_id: securityId,
                symbol: symbol,
                name: name,
                exchange: exchId,
                segment: `${exchId}_EQ`,
                instrument_key: instrumentKey
              };

              // Validate required fields
              if (stock.security_id && stock.symbol && stock.security_id !== 'undefined' && stock.symbol !== 'UNDEFINED' && stock.symbol !== '') {
                stocks.push(stock);
              }
            }

            // Track FNO stocks (Futures/Options)
            if ((exchId === 'NSE' || exchId === 'BSE') && 
                (segment === 'FUT' || segment === 'OPT' || segment === 'FO' || 
                 instrumentType.includes('FUT') || instrumentType.includes('OPT'))) {
              const fnoStock = {
                security_id: securityId,
                symbol: symbol,
                name: name,
                exchange: exchId,
                segment: `${exchId}_${segment}`,
                instrument_key: instrumentKey,
                instrument_type: instrumentType
              };

              if (fnoStock.security_id && fnoStock.symbol && fnoStock.security_id !== 'undefined' && fnoStock.symbol !== 'UNDEFINED' && fnoStock.symbol !== '') {
                fnoStocks.push(fnoStock);
              }
            }
          } catch (error) {
            console.error('[StockService] Error parsing row:', error);
          }
        })
        .on('end', () => {
          console.log(`[StockService] Parsed ${stocks.length} equity stocks and ${fnoStocks.length} FNO stocks`);
          resolve({ stocks, fnoStocks });
        })
        .on('error', (error) => {
          console.error('[StockService] CSV parsing error:', error);
          reject(error);
        });
    });
  }

  // Save stocks to JSON file
  async saveToJSON(stocks, fnoStocks) {
    const data = {
      stocks: stocks,
      fnoStocks: fnoStocks,
      lastUpdated: new Date().toISOString(),
      totalStocks: stocks.length,
      totalFNO: fnoStocks.length
    };

    // Ensure data directory exists
    const dataDir = path.dirname(this.jsonPath);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    fs.writeFileSync(this.jsonPath, JSON.stringify(data, null, 2));
    console.log(`[StockService] Saved ${stocks.length} stocks to ${this.jsonPath}`);
  }

  // Load stocks from JSON or parse CSV
  async loadStocks() {
    if (this.loaded && this.stocks.length > 0) {
      return;
    }

    // Try to load from JSON first (faster)
    if (fs.existsSync(this.jsonPath)) {
      try {
        const data = JSON.parse(fs.readFileSync(this.jsonPath, 'utf8'));
        this.stocks = data.stocks || [];
        this.fnoStocks = data.fnoStocks || [];
        this.loaded = true;
        console.log(`[StockService] Loaded ${this.stocks.length} stocks from JSON`);
        return;
      } catch (error) {
        console.error('[StockService] Error loading JSON, will parse CSV:', error);
      }
    }

    // Parse CSV if JSON doesn't exist or is invalid
    try {
      const { stocks, fnoStocks } = await this.parseCSV();
      this.stocks = stocks;
      this.fnoStocks = fnoStocks;
      await this.saveToJSON(stocks, fnoStocks);
      this.loaded = true;
    } catch (error) {
      console.error('[StockService] Error loading stocks:', error);
      this.stocks = [];
      this.fnoStocks = [];
    }
  }

  // Get stock by symbol
  getStockBySymbol(symbol) {
    if (!this.loaded) {
      console.warn('[StockService] Stocks not loaded yet. Call loadStocks() first.');
      return null;
    }

    const stock = this.stocks.find(s => 
      s.symbol === symbol || 
      s.symbol === symbol.toUpperCase() ||
      s.symbol === symbol.toUpperCase().replace(/-FUT$/, '') ||
      s.symbol === symbol.toUpperCase().replace(/-OPT$/, '')
    );

    return stock || null;
  }

  // Get FNO stocks
  getFNOStocks() {
    if (!this.loaded) {
      console.warn('[StockService] Stocks not loaded yet. Call loadStocks() first.');
      return [];
    }

    return [...this.fnoStocks];
  }

  // Get top non-FNO stocks (equity only, limited)
  getTopNonFNO(limit = 100) {
    if (!this.loaded) {
      console.warn('[StockService] Stocks not loaded yet. Call loadStocks() first.');
      return [];
    }

    // Return equity stocks (non-FNO), limited
    return this.stocks.slice(0, limit);
  }

  // Get all stocks
  getAllStocks() {
    if (!this.loaded) {
      console.warn('[StockService] Stocks not loaded yet. Call loadStocks() first.');
      return [];
    }

    return [...this.stocks];
  }

  // Refresh stocks from CSV
  async refresh() {
    this.loaded = false;
    this.stocks = [];
    this.fnoStocks = [];
    await this.loadStocks();
  }
}

module.exports = new StockService();

