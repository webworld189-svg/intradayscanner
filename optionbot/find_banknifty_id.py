"""Find correct Bank Nifty Security ID"""
from dhanhq import DhanContext, dhanhq
import pandas as pd

CONFIG = {
    "DHAN_CLIENT_ID": "1102600612",
    "DHAN_ACCESS_TOKEN": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiJ9.eyJpc3MiOiJkaGFuIiwicGFydG5lcklkIjoiIiwiZXhwIjoxNzY1MDM1OTY2LCJpYXQiOjE3NjQ5NDk1NjYsInRva2VuQ29uc3VtZXJUeXBlIjoiU0VMRiIsIndlYmhvb2tVcmwiOiIiLCJkaGFuQ2xpZW50SWQiOiIxMTAyNjAwNjEyIn0.TlsmC-RYHQWYL8_xToaMaz55UTNm7PbSVdD3L6k6TiAXNlNqPugQwo4VNG1z3mpMu1Oe5FrQz-TdlM70QDIWMQ",
}

def find_banknifty():
    print("Finding Bank Nifty Security ID...\n")
    
    try:
        dhan_context = DhanContext(CONFIG['DHAN_CLIENT_ID'], CONFIG['DHAN_ACCESS_TOKEN'])
        dhan = dhanhq(dhan_context)
        
        # Fetch security list
        print("Fetching security list...")
        security_list = dhan.fetch_security_list("compact")
        
        if isinstance(security_list, pd.DataFrame):
            # Check available columns
            print(f"Available columns: {list(security_list.columns)}\n")
            print(f"Total rows: {len(security_list)}\n")
            
            # Search for Bank Nifty
            print("Searching for Bank Nifty in security list...\n")
            
            # Find column names that might contain symbol/name
            symbol_col = None
            name_col = None
            for col in security_list.columns:
                if 'symbol' in col.lower() or 'tradingsymbol' in col.lower():
                    symbol_col = col
                if 'name' in col.lower() or 'instrument' in col.lower():
                    name_col = col
            
            print(f"Using columns - Symbol: {symbol_col}, Name: {name_col}\n")
            
            # Search by name/symbol
            banknifty_rows = pd.DataFrame()
            if symbol_col:
                banknifty_rows = security_list[
                    security_list[symbol_col].astype(str).str.contains('BANKNIFTY', case=False, na=False) |
                    security_list[symbol_col].astype(str).str.contains('BANK NIFTY', case=False, na=False) |
                    security_list[symbol_col].astype(str).str.contains('BANKN', case=False, na=False)
                ]
            if name_col and banknifty_rows.empty:
                banknifty_rows = security_list[
                    security_list[name_col].astype(str).str.contains('BANKNIFTY', case=False, na=False) |
                    security_list[name_col].astype(str).str.contains('BANK NIFTY', case=False, na=False)
                ]
            
            if not banknifty_rows.empty:
                print("Found Bank Nifty entries:")
                print(f"{'='*80}")
                print(f"{'Security ID':<15} {'Symbol':<30} {'Name':<30}")
                print(f"{'='*80}")
                
                for _, row in banknifty_rows.head(20).iterrows():
                    # Use actual column names from DataFrame
                    sec_id = row.get('SEM_SMST_SECURITY_ID', 'N/A')
                    symbol = row.get('SM_SYMBOL_NAME', row.get('SEM_TRADING_SYMBOL', 'N/A'))
                    name = row.get('SEM_INSTRUMENT_NAME', 'N/A')
                    exchange = row.get('SEM_EXM_EXCH_ID', 'N/A')
                    segment = row.get('SEM_SEGMENT', 'N/A')
                    
                    print(f"{sec_id:<15} {str(symbol):<30} {str(name):<30} [{exchange}-{segment}]")
                    
                    # If it's IDX_I segment, note the security ID
                    if 'IDX_I' in str(segment) or 'IDX' in str(segment):
                        print(f"  ⭐ This might be the correct Bank Nifty ID: {sec_id}")
                
                # Check for IDX_I segment specifically
                segment_col = None
                for col in security_list.columns:
                    if 'segment' in col.lower():
                        segment_col = col
                        break
                
                if segment_col:
                    idx_banknifty = banknifty_rows[banknifty_rows[segment_col].astype(str).str.contains('IDX_I', case=False, na=False)]
                if not idx_banknifty.empty:
                    print(f"\n✅ Bank Nifty in IDX_I segment:")
                    for _, row in idx_banknifty.iterrows():
                        print(f"  Security ID: {row.get('securityId')}")
                        print(f"  Symbol: {row.get('symbol')}")
                        print(f"  Name: {row.get('name')}")
            else:
                print("❌ Bank Nifty not found in security list")
                
                # Try common IDs and also test the found IDs
                print("\nTrying Bank Nifty Security IDs...")
                # Get IDs from found rows
                found_ids = []
                if not banknifty_rows.empty:
                    for _, row in banknifty_rows.iterrows():
                        sec_id = row.get('SEM_SMST_SECURITY_ID')
                        segment = row.get('SEM_SEGMENT', '')
                        if sec_id and 'IDX' in str(segment):
                            try:
                                found_ids.append(int(sec_id))
                            except:
                                pass
                
                common_ids = found_ids + [23, 24, 25, 26009, 26000, 26008]
                
                for sec_id in common_ids:
                    try:
                        securities_dict = {"IDX_I": [sec_id]}
                        response = dhan.ohlc_data(securities=securities_dict)
                        
                        if response and 'data' in response:
                            response_data = response.get('data', {})
                            if 'data' in response_data:
                                actual_data = response_data.get('data', {})
                            else:
                                actual_data = response_data
                            
                            idx_data = actual_data.get('IDX_I', {})
                            if str(sec_id) in idx_data:
                                quote = idx_data[str(sec_id)]
                                price = quote.get('last_price', 0)
                                print(f"  ID {sec_id}: Price = {price:.2f} (Might be Bank Nifty if ~40k-50k)")
                    except:
                        pass
        else:
            print("Security list is not a DataFrame")
            
    except Exception as e:
        print(f"Error: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    find_banknifty()

