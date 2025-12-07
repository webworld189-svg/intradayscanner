"""Test script to fetch live data and identify top gainers (BUY) and top losers (SELL)"""
from dhanhq import DhanContext, dhanhq
from datetime import datetime
import time

CONFIG = {
    "DHAN_CLIENT_ID": "1102600612",
    "DHAN_ACCESS_TOKEN": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiJ9.eyJpc3MiOiJkaGFuIiwicGFydG5lcklkIjoiIiwiZXhwIjoxNzY1MDM1OTY2LCJpYXQiOjE3NjQ5NDk1NjYsInRva2VuQ29uc3VtZXJUeXBlIjoiU0VMRiIsIndlYmhvb2tVcmwiOiIiLCJkaGFuQ2xpZW50SWQiOiIxMTAyNjAwNjEyIn0.TlsmC-RYHQWYL8_xToaMaz55UTNm7PbSVdD3L6k6TiAXNlNqPugQwo4VNG1z3mpMu1Oe5FrQz-TdlM70QDIWMQ",
    "TOP_STOCKS_LIMIT": 50,  # Test with 50 stocks first
}

def load_test_symbols():
    """Load test symbols - use known working symbols for testing"""
    # Use known working security IDs directly
    known_symbols_with_ids = {
        "NSE:RELIANCE-EQ": 1333,
        "NSE:TCS-EQ": 11536,
        "NSE:INFY-EQ": 4085,
        "NSE:HDFCBANK-EQ": 1330,
        "NSE:ICICIBANK-EQ": 4963,
        "NSE:SBIN-EQ": 3045,
        "NSE:WIPRO-EQ": 11287,
        "NSE:LT-EQ": 11539,
        "NSE:MARUTI-EQ": 10999,
        "NSE:ITC-EQ": 1660,
        "NSE:ASIANPAINT-EQ": 694,
        "NSE:TITAN-EQ": 11531,
        "NSE:ULTRACEMCO-EQ": 11532,
        "NSE:NESTLEIND-EQ": 7929,
        "NSE:BAJFINANCE-EQ": 317,
        "NSE:TECHM-EQ": 11524,
        "NSE:SUNPHARMA-EQ": 10726,
        "NSE:TATAMOTORS-EQ": 11515,
        "NSE:HCLTECH-EQ": 7229,
        "NSE:POWERGRID-EQ": 8987,
    }
    return list(known_symbols_with_ids.keys()), known_symbols_with_ids

def get_security_ids(dhan, symbols):
    """Get security IDs for symbols"""
    security_ids = {}
    try:
        security_list = dhan.fetch_security_list("compact")
        import pandas as pd
        
        if isinstance(security_list, pd.DataFrame):
            for symbol in symbols:
                if '-EQ' not in symbol:
                    continue
                stock_name = symbol.split(':')[1].split('-')[0] if ':' in symbol else symbol.split('-')[0]
                
                # Search in security list - check multiple columns
                matches = security_list[
                    (security_list['SM_SYMBOL_NAME'].astype(str).str.contains(stock_name, case=False, na=False)) |
                    (security_list['SEM_TRADING_SYMBOL'].astype(str).str.contains(stock_name, case=False, na=False)) |
                    (security_list['SEM_INSTRUMENT_NAME'].astype(str).str.contains(stock_name, case=False, na=False))
                ]
                
                # Filter for NSE_EQ segment only
                if not matches.empty:
                    nse_eq_matches = matches[matches['SEM_SEGMENT'].astype(str).str.contains('EQ', case=False, na=False)]
                    if not nse_eq_matches.empty:
                        sec_id = str(nse_eq_matches.iloc[0].get('SEM_SMST_SECURITY_ID', ''))
                        if sec_id and sec_id != 'nan' and sec_id != '':
                            security_ids[symbol] = sec_id
                            print(f"  Found: {symbol} -> {sec_id}")
    except Exception as e:
        print(f"Error fetching security IDs: {e}")
        import traceback
        traceback.print_exc()
    
    return security_ids

def test_live_strategy():
    print(f"\n{'='*80}")
    print(f"LIVE STRATEGY TEST - Top Gainers (BUY) & Top Losers (SELL)")
    print(f"Time: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"{'='*80}\n")
    
    # Initialize Dhan
    try:
        print("Initializing Dhan API...")
        dhan_context = DhanContext(CONFIG['DHAN_CLIENT_ID'], CONFIG['DHAN_ACCESS_TOKEN'])
        dhan = dhanhq(dhan_context)
        print("✅ Dhan API initialized successfully\n")
    except Exception as e:
        print(f"❌ Failed to initialize: {e}")
        import traceback
        traceback.print_exc()
        return
    
    # Load symbols with known IDs
    symbols, symbol_to_id_map = load_test_symbols()
    if not symbols:
        print("❌ No symbols to test")
        return
    
    print(f"Using {len(symbols)} known symbols with security IDs\n")
    
    # Prepare securities for fetch
    nse_eq_ids = list(symbol_to_id_map.values())
    security_ids = {k: str(v) for k, v in symbol_to_id_map.items()}
    
    if not nse_eq_ids:
        print("❌ No valid security IDs to fetch")
        return
    
    print(f"Fetching live data for {len(nse_eq_ids)} stocks...")
    print(f"Security IDs: {nse_eq_ids[:10]}...\n")
    
    # Fetch OHLC data
    try:
        securities_dict = {"NSE_EQ": nse_eq_ids[:100]}  # Limit to 100 per call
        response = dhan.ohlc_data(securities=securities_dict)
        
        if not response or 'data' not in response:
            print(f"❌ No data in response")
            return
        
        response_data = response.get('data', {})
        print(f"Response structure: {list(response_data.keys()) if isinstance(response_data, dict) else type(response_data)}")
        
        # Check if nested 'data' key exists
        if isinstance(response_data, dict):
            if 'data' in response_data:
                actual_data = response_data.get('data', {})
                print(f"Nested data keys: {list(actual_data.keys()) if isinstance(actual_data, dict) else 'Not a dict'}")
            else:
                actual_data = response_data
        else:
            actual_data = {}
        
        nse_data = actual_data.get('NSE_EQ', {}) if isinstance(actual_data, dict) else {}
        
        print(f"NSE_EQ data type: {type(nse_data)}, Length: {len(nse_data) if isinstance(nse_data, dict) else 0}")
        
        if not nse_data or (isinstance(nse_data, dict) and len(nse_data) == 0):
            print("⚠️  No NSE_EQ data received, checking full response...")
            print(f"Full response keys: {list(response.keys())}")
            print(f"Response data sample: {str(response_data)[:500]}")
            return
        
        # Process data and calculate price changes
        stocks_data = []
        sec_id_to_symbol = {v: k for k, v in security_ids.items()}
        
        for sec_id_str, quote_data in nse_data.items():
            if isinstance(quote_data, dict):
                symbol = sec_id_to_symbol.get(sec_id_str, f"ID:{sec_id_str}")
                ltp = quote_data.get('last_price', 0)
                ohlc = quote_data.get('ohlc', {})
                prev_close = ohlc.get('close', 0)
                open_price = ohlc.get('open', 0)
                high = ohlc.get('high', 0)
                low = ohlc.get('low', 0)
                volume = quote_data.get('volume', 0) or quote_data.get('traded_volume', 0)
                
                if ltp > 0:
                    # Use prevClose from ohlc or calculate from open if not available
                    if prev_close <= 0:
                        prev_close = open_price  # Fallback to open if prev_close not available
                    
                    price_change_pct = ((ltp - prev_close) / prev_close) * 100 if prev_close > 0 else 0
                    stocks_data.append({
                        'symbol': symbol,
                        'ltp': ltp,
                        'prev_close': prev_close,
                        'open': open_price,
                        'high': high,
                        'low': low,
                        'volume': volume,
                        'change_pct': price_change_pct
                    })
        
        if not stocks_data:
            print("❌ No valid stock data received")
            return
        
        # Sort by price change
        stocks_data.sort(key=lambda x: x['change_pct'], reverse=True)
        
        # Display results
        current_time = datetime.now().strftime('%H:%M:%S')
        market_status = "OPEN" if "09:15" <= current_time <= "15:30" else "CLOSED"
        
        print(f"{'='*80}")
        print(f"TOP 10 GAINERS (BUY Candidates) - Market: {market_status}")
        print(f"{'='*80}")
        print(f"{'Symbol':<30} {'LTP':<12} {'Prev Close':<12} {'Change %':<12} {'Open':<12} {'High':<12} {'Low':<12}")
        print(f"{'-'*80}")
        
        top_gainers = stocks_data[:10]
        for stock in top_gainers:
            print(f"{stock['symbol']:<30} {stock['ltp']:<12.2f} {stock['prev_close']:<12.2f} "
                  f"{stock['change_pct']:>10.2f}% {stock['open']:<12.2f} {stock['high']:<12.2f} {stock['low']:<12.2f}")
        
        print(f"\n{'='*80}")
        print(f"TOP 10 LOSERS (SELL Candidates) - Market: {market_status}")
        print(f"{'='*80}")
        print(f"{'Symbol':<30} {'LTP':<12} {'Prev Close':<12} {'Change %':<12} {'Open':<12} {'High':<12} {'Low':<12}")
        print(f"{'-'*80}")
        
        top_losers = stocks_data[-10:]
        top_losers.reverse()  # Show worst first
        for stock in top_losers:
            print(f"{stock['symbol']:<30} {stock['ltp']:<12.2f} {stock['prev_close']:<12.2f} "
                  f"{stock['change_pct']:>10.2f}% {stock['open']:<12.2f} {stock['high']:<12.2f} {stock['low']:<12.2f}")
        
        # Show top 2 for trading
        print(f"\n{'='*80}")
        print(f"TRADING RECOMMENDATIONS (Based on Strategy)")
        print(f"{'='*80}")
        print(f"\n✅ TOP 2 GAINERS - BUY:")
        for i, stock in enumerate(top_gainers[:2], 1):
            print(f"  {i}. {stock['symbol']} @ ₹{stock['ltp']:.2f} (Change: {stock['change_pct']:+.2f}%)")
        
        print(f"\n✅ TOP 2 LOSERS - SELL:")
        for i, stock in enumerate(top_losers[:2], 1):
            print(f"  {i}. {stock['symbol']} @ ₹{stock['ltp']:.2f} (Change: {stock['change_pct']:+.2f}%)")
        
        print(f"\n{'='*80}")
        print(f"✅ Live data fetch successful! Total stocks: {len(stocks_data)}")
        print(f"{'='*80}\n")
        
    except Exception as e:
        print(f"❌ Error: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    test_live_strategy()

