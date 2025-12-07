// Script to parse CSV and generate stock_master.json
const stockService = require('../services/stockService');

async function main() {
  console.log('Starting stock parsing...');
  console.log('CSV Path:', stockService.csvPath);
  
  try {
    await stockService.loadStocks();
    
    const allStocks = stockService.getAllStocks();
    const fnoStocks = stockService.getFNOStocks();
    
    console.log('\n=== PARSING COMPLETE ===');
    console.log(`Total Equity Stocks: ${allStocks.length}`);
    console.log(`Total FNO Stocks: ${fnoStocks.length}`);
    
    if (allStocks.length > 0) {
      console.log('\n=== First 20 Stocks ===');
      allStocks.slice(0, 20).forEach((stock, idx) => {
        console.log(`${idx + 1}. ${stock.symbol} (${stock.name}) - ID: ${stock.security_id} - ${stock.exchange}`);
      });
    }
    
    console.log('\n✅ Stock master data saved to: server/data/stock_master.json');
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

main();

