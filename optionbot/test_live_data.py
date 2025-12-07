"""Test script to fetch live data using official dhanhq package"""
from dhanhq import DhanContext, dhanhq
from datetime import datetime

CONFIG = {
    "DHAN_CLIENT_ID": "1102600612",
    "DHAN_ACCESS_TOKEN": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiJ9.eyJpc3MiOiJkaGFuIiwicGFydG5lcklkIjoiIiwiZXhwIjoxNzY1MDM1OTY2LCJpYXQiOjE3NjQ5NDk1NjYsInRva2VuQ29uc3VtZXJUeXBlIjoiU0VMRiIsIndlYmhvb2tVcmwiOiIiLCJkaGFuQ2xpZW50SWQiOiIxMTAyNjAwNjEyIn0.TlsmC-RYHQWYL8_xToaMaz55UTNm7PbSVdD3L6k6TiAXNlNqPugQwo4VNG1z3mpMu1Oe5FrQz-TdlM70QDIWMQ",
}

def load_test_symbols():
    """Load a few test symbols from stocklist"""
    try:
        with open("stocklist.txt", "r") as f:
            symbols = [line.strip().upper() for line in f.readlines()[:5] if line.strip() and '-EQ' in line.upper()]
        return symbols
    except:
        return ["NSE:RELIANCE-EQ", "NSE:TCS-EQ", "NSE:INFY-EQ"]

def test_dhan_fetch():
    print(f"\n{'='*60}")
    print(f"Testing Dhan Live Data Fetch (Official Package)")
    print(f"Time: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"{'='*60}\n")
    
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
    
    # Fetch security list
    try:
        print("Fetching security list...")
        security_list = dhan.fetch_security_list("compact")
        print(f"✅ Security list fetched: {len(security_list)} instruments\n")
        
        # Show sample securities
        if security_list:
            print("Sample securities (first 5):")
            for i, sec in enumerate(security_list[:5]):
                if isinstance(sec, dict):
                    print(f"  {i+1}. {sec.get('symbol', 'N/A')} - ID: {sec.get('securityId', 'N/A')}")
            print()
    except Exception as e:
        print(f"⚠️  Error fetching security list: {e}\n")
        security_list = []
    
    # Test symbols
    test_symbols = load_test_symbols()
    print(f"Test symbols: {', '.join(test_symbols)}\n")
    
    # Try to find security IDs for test symbols
    symbol_to_id = {}
    if security_list:
        for symbol in test_symbols:
            # Extract symbol name (e.g., "RELIANCE" from "NSE:RELIANCE-EQ")
            sym_name = symbol.split(':')[1].split('-')[0] if ':' in symbol else symbol.split('-')[0]
            
            for sec in security_list:
                if isinstance(sec, dict):
                    sec_symbol = sec.get('symbol', '')
                    sec_id = sec.get('securityId', '')
                    if sym_name in sec_symbol or sec_symbol in symbol:
                        symbol_to_id[symbol] = str(sec_id)
                        break
    
    if not symbol_to_id:
        print("⚠️  Could not map symbols to security IDs")
        print("Trying with common security IDs...")
        # Use some common security IDs for testing
        symbol_to_id = {
            "NSE:RELIANCE-EQ": "1333",
            "NSE:TCS-EQ": "11536",
            "NSE:INFY-EQ": "4085"
        }
    
    print(f"Mapped {len(symbol_to_id)} symbols to security IDs:")
    for sym, sid in symbol_to_id.items():
        print(f"  {sym} -> {sid}")
    print()
    
    # Fetch OHLC data
    try:
        print("Fetching OHLC data...")
        security_ids = [int(sid) for sid in symbol_to_id.values() if sid]
        securities_dict = {"NSE_EQ": security_ids}
        
        print(f"Request format: {securities_dict}\n")
        
        response = dhan.ohlc_data(securities=securities_dict)
        
        print(f"✅ Response received!")
        print(f"Response keys: {list(response.keys()) if isinstance(response, dict) else 'Not a dict'}\n")
        
        if isinstance(response, dict) and 'data' in response:
            response_data = response.get('data', {})
            print(f"Response data type: {type(response_data)}")
            print(f"Response data keys: {list(response_data.keys()) if isinstance(response_data, dict) else 'Not a dict'}\n")
            
            # Response format might be: {'data': {'data': {'NSE_EQ': {...}}}}
            # Or: {'data': {'NSE_EQ': {...}}}
            if isinstance(response_data, dict):
                # Check if nested 'data' key exists
                if 'data' in response_data:
                    actual_data = response_data.get('data', {})
                else:
                    actual_data = response_data
            else:
                actual_data = {}
            
            print(f"Actual data keys: {list(actual_data.keys()) if isinstance(actual_data, dict) else 'Not a dict'}\n")
            
            # Extract NSE_EQ data
            nse_data = actual_data.get('NSE_EQ', {}) if isinstance(actual_data, dict) else {}
            
            if isinstance(nse_data, dict):
                print(f"Total stocks in response: {len(nse_data)}\n")
                print(f"{'='*60}")
                print(f"{'Symbol':<25} {'LTP':<12} {'Open':<12} {'High':<12} {'Low':<12} {'Volume':<15}")
                print(f"{'='*60}")
                
                for sec_id_str, quote_data in nse_data.items():
                    if isinstance(quote_data, dict):
                        # Find symbol from security ID
                        symbol = [k for k, v in symbol_to_id.items() if v == sec_id_str]
                        symbol = symbol[0] if symbol else f"ID:{sec_id_str}"
                        
                        ltp = quote_data.get('last_price', 0)
                        ohlc = quote_data.get('ohlc', {})
                        open_price = ohlc.get('open', 0)
                        high = ohlc.get('high', 0)
                        low = ohlc.get('low', 0)
                        volume = quote_data.get('volume', 0) or quote_data.get('traded_volume', 0)
                        
                        print(f"{symbol:<25} {ltp:<12.2f} {open_price:<12.2f} {high:<12.2f} {low:<12.2f} {volume:>15}")
            
            print(f"\n{'='*60}")
            print("✅ Live data fetch successful!")
            
            # Show sample data structure
            if nse_data:
                print(f"\nSample data structure:")
                sample_id = list(nse_data.keys())[0]
                sample = nse_data[sample_id]
                print(f"  Security ID: {sample_id}")
                print(f"  Last Price: {sample.get('last_price', 'N/A')}")
                print(f"  OHLC: {sample.get('ohlc', {})}")
                print(f"  Full data keys: {list(sample.keys())}")
        else:
            print(f"⚠️  Unexpected response format")
            print(f"Response: {response}")
            
    except Exception as e:
        print(f"❌ Error fetching OHLC data: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    test_dhan_fetch()
