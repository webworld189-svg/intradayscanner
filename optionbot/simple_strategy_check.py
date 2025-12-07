"""Simple script to check strategy with live data"""
from dhanhq import DhanContext, dhanhq
from datetime import datetime

CONFIG = {
    "DHAN_CLIENT_ID": "1102600612",
    "DHAN_ACCESS_TOKEN": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiJ9.eyJpc3MiOiJkaGFuIiwicGFydG5lcklkIjoiIiwiZXhwIjoxNzY1MDM1OTY2LCJpYXQiOjE3NjQ5NDk1NjYsInRva2VuQ29uc3VtZXJUeXBlIjoiU0VMRiIsIndlYmhvb2tVcmwiOiIiLCJkaGFuQ2xpZW50SWQiOiIxMTAyNjAwNjEyIn0.TlsmC-RYHQWYL8_xToaMaz55UTNm7PbSVdD3L6k6TiAXNlNqPugQwo4VNG1z3mpMu1Oe5FrQz-TdlM70QDIWMQ",
}

def is_market_hours():
    """Check if market is open"""
    now = datetime.now().time()
    market_open = datetime.strptime("09:15", "%H:%M").time()
    market_close = datetime.strptime("15:30", "%H:%M").time()
    return market_open <= now <= market_close

def main():
    print(f"\n{'='*80}")
    print(f"STRATEGY CHECK - Live Data Required")
    print(f"Current Time: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"{'='*80}\n")
    
    # Check market hours
    if not is_market_hours():
        print("⚠️  MARKET IS CLOSED")
        print("Live data will be available only during market hours:")
        print("  Market Open: 09:15 AM")
        print("  Market Close: 03:30 PM")
        print("\nStrategy will work automatically at 09:35 AM when:")
        print("  1. Market is open (09:15 AM - 03:30 PM)")
        print("  2. Live data is available from Dhan API")
        print("  3. Stocks meet 11/13 points criteria")
        return
    
    print("✅ MARKET IS OPEN - Live data available\n")
    
    # Initialize Dhan
    try:
        print("Connecting to Dhan API...")
        dhan_context = DhanContext(CONFIG['DHAN_CLIENT_ID'], CONFIG['DHAN_ACCESS_TOKEN'])
        dhan = dhanhq(dhan_context)
        print("✅ Connected to Dhan API\n")
        
        # Test with few stocks
        test_ids = [1333, 11536, 4085]  # RELIANCE, TCS, INFY
        securities_dict = {"NSE_EQ": test_ids}
        
        print("Fetching live data...")
        response = dhan.ohlc_data(securities=securities_dict)
        
        if response and 'data' in response:
            print("✅ Live data received successfully!")
            print("\nYour strategy will:")
            print("  1. Fetch live data for top 300 cash stocks")
            print("  2. Apply 13-point TEARI strategy")
            print("  3. Select stocks with 11+ points match")
            print("  4. Top 2 gainers = BUY")
            print("  5. Top 2 losers = SELL")
            print("\n✅ Strategy is ready! Run paper_trading_strategy.py at 09:35 AM")
        else:
            print("⚠️  No data received - check API connection")
            
    except Exception as e:
        print(f"❌ Error: {e}")
        print("\nMake sure:")
        print("  1. Market is open (09:15 AM - 03:30 PM)")
        print("  2. Dhan API credentials are correct")
        print("  3. Internet connection is active")

if __name__ == "__main__":
    main()

