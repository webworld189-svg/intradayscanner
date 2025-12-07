"""Test script to fetch Nifty and Bank Nifty data"""
from dhanhq import DhanContext, dhanhq
from datetime import datetime

CONFIG = {
    "DHAN_CLIENT_ID": "1102600612",
    "DHAN_ACCESS_TOKEN": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiJ9.eyJpc3MiOiJkaGFuIiwicGFydG5lcklkIjoiIiwiZXhwIjoxNzY1MDM1OTY2LCJpYXQiOjE3NjQ5NDk1NjYsInRva2VuQ29uc3VtZXJUeXBlIjoiU0VMRiIsIndlYmhvb2tVcmwiOiIiLCJkaGFuQ2xpZW50SWQiOiIxMTAyNjAwNjEyIn0.TlsmC-RYHQWYL8_xToaMaz55UTNm7PbSVdD3L6k6TiAXNlNqPugQwo4VNG1z3mpMu1Oe5FrQz-TdlM70QDIWMQ",
}

def test_nifty_banknifty():
    print(f"\n{'='*60}")
    print(f"Testing Nifty & Bank Nifty Data Fetch")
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
    
    # Nifty 50 Security ID: 13, Bank Nifty Security ID: 25 (not 23!)
    securities_dict = {
        "IDX_I": [13, 25]  # Nifty 50 and Bank Nifty
    }
    
    try:
        print("Fetching Nifty & Bank Nifty OHLC data...")
        print(f"Request: {securities_dict}\n")
        
        response = dhan.ohlc_data(securities=securities_dict)
        
        if not response or 'data' not in response:
            print(f"❌ No data in response: {response}")
            return
        
        response_data = response.get('data', {})
        
        # Check if nested 'data' key exists
        if 'data' in response_data:
            actual_data = response_data.get('data', {})
        else:
            actual_data = response_data
        
        idx_data = actual_data.get('IDX_I', {}) if isinstance(actual_data, dict) else {}
        
        print(f"✅ Response received!\n")
        print(f"{'='*60}")
        print(f"{'Index':<20} {'LTP':<12} {'Open':<12} {'High':<12} {'Low':<12} {'Change %':<12}")
        print(f"{'='*60}")
        
        # Map security IDs to names
        index_names = {
            "13": "NIFTY 50",
            "25": "BANK NIFTY"  # Correct ID is 25, not 23
        }
        
        if isinstance(idx_data, dict):
            for sec_id_str, quote_data in idx_data.items():
                if isinstance(quote_data, dict):
                    index_name = index_names.get(sec_id_str, f"IDX-{sec_id_str}")
                    
                    ltp = quote_data.get('last_price', 0)
                    ohlc = quote_data.get('ohlc', {})
                    open_price = ohlc.get('open', 0)
                    high = ohlc.get('high', 0)
                    low = ohlc.get('low', 0)
                    prev_close = ohlc.get('close', 0)
                    
                    change_pct = ((ltp - prev_close) / prev_close * 100) if prev_close > 0 else 0
                    
                    print(f"{index_name:<20} {ltp:<12.2f} {open_price:<12.2f} {high:<12.2f} {low:<12.2f} {change_pct:>10.2f}%")
            
            print(f"\n{'='*60}")
            print("✅ Nifty & Bank Nifty data fetched successfully!")
            
            # Show detailed data
            print(f"\nDetailed Data:")
            for sec_id_str, quote_data in idx_data.items():
                if isinstance(quote_data, dict):
                    index_name = index_names.get(sec_id_str, f"IDX-{sec_id_str}")
                    print(f"\n{index_name}:")
                    print(f"  Last Price: {quote_data.get('last_price', 0):.2f}")
                    print(f"  OHLC: {quote_data.get('ohlc', {})}")
        else:
            print(f"⚠️  Unexpected data format: {type(idx_data)}")
            print(f"Data: {idx_data}")
            
    except Exception as e:
        print(f"❌ Error fetching data: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    test_nifty_banknifty()

