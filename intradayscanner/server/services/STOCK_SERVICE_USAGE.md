# Stock Service Usage Guide

## Helper Functions Available in strategyService.js

The `stockService` is already imported in `strategyService.js`. You can use these functions:

### 1. Get Stock by Symbol
```javascript
const stock = stockService.getStockBySymbol('RELIANCE');
// Returns: { security_id: '1234', symbol: 'RELIANCE', name: 'Reliance Industries', exchange: 'NSE', ... }
// Returns: null if not found
```

### 2. Get FNO Stocks
```javascript
const fnoStocks = stockService.getFNOStocks();
// Returns: Array of all FNO stocks
// Example: [{ security_id: '5678', symbol: 'NIFTY-FUT', ... }, ...]
```

### 3. Get Top Non-FNO Stocks
```javascript
const topStocks = stockService.getTopNonFNO(50);
// Returns: Array of first 50 equity stocks (non-FNO)
// Example: [{ security_id: '1234', symbol: 'RELIANCE', ... }, ...]
```

### 4. Get All Stocks
```javascript
const allStocks = stockService.getAllStocks();
// Returns: Array of all equity stocks
```

## Example Usage in Strategy Code

```javascript
// In strategyService.js

async function scanForBreakouts() {
  // Get top 100 non-FNO stocks
  const stocks = stockService.getTopNonFNO(100);
  
  for (const stock of stocks) {
    // Use stock.security_id to fetch quotes
    const quote = await dhanService.getQuote(stock.security_id);
    
    // Your strategy logic here
    if (quote && quote.last_price > quote.previous_close * 1.02) {
      console.log(`${stock.symbol} is breaking out!`);
    }
  }
}

async function findStockInfo(symbol) {
  const stock = stockService.getStockBySymbol(symbol);
  if (stock) {
    console.log(`Found: ${stock.name} (${stock.exchange}) - ID: ${stock.security_id}`);
    return stock;
  } else {
    console.log(`Stock ${symbol} not found`);
    return null;
  }
}

async function scanFNOStocks() {
  const fnoStocks = stockService.getFNOStocks();
  console.log(`Found ${fnoStocks.length} FNO stocks`);
  
  // Filter for specific symbols
  const niftyFutures = fnoStocks.filter(s => s.symbol.includes('NIFTY'));
  return niftyFutures;
}
```

## API Endpoints

### GET /api/stocks
Returns all equity stocks.

### GET /api/stocks/symbol/:symbol
Get stock by symbol.
Example: `GET /api/stocks/symbol/RELIANCE`

### GET /api/stocks/fno
Get all FNO stocks.

### GET /api/stocks/top?limit=100
Get top non-FNO stocks (default limit: 100).

### POST /api/stocks/refresh
Refresh stocks from CSV file.

