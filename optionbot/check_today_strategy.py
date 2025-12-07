"""Check today's stocks as per strategy at 9:35 AM"""
import sys
sys.path.insert(0, '.')

from paper_trading_strategy import (
    CONFIG, load_symbols, init_dhan, dhan_client, dhan_fetch,
    StockSnapshot, check_13, datetime
)
from datetime import datetime
import time

def check_today_strategy():
    print(f"\n{'='*80}")
    print(f"TODAY'S STRATEGY CHECK - 9:35 AM Entry")
    print(f"Time: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"{'='*80}\n")
    
    # Initialize Dhan if not already
    if not dhan_client:
        print("Initializing Dhan API...")
        if not init_dhan():
            print("❌ Failed to initialize Dhan API")
            return
        print("✅ Dhan API initialized\n")
    
    # Load symbols
    print("Loading symbols...")
    symbols = load_symbols()
    cash_stocks = [s for s in symbols if '-EQ' in s and '-I' not in s]
    print(f"Total cash stocks to scan: {len(cash_stocks)}\n")
    
    # Fetch live data
    print("Fetching live market data...")
    data = dhan_fetch(symbols)
    
    if not data:
        print("❌ No data received")
        return
    
    # Filter only cash stocks data (exclude indices)
    cash_data = {k: v for k, v in data.items() if '-EQ' in k and '-I' not in k}
    print(f"✅ Received data for {len(cash_data)} cash stocks\n")
    
    if not cash_data:
        print("❌ No cash stock data available")
        return
    
    # Convert to StockSnapshot and apply strategy
    print("Applying TEARI 13-Point Strategy...\n")
    snaps = []
    for sym, d in cash_data.items():
        try:
            if d.get('ltp', 0) <= 0 or d.get('prevClose', 0) <= 0:
                continue
            
            snap = StockSnapshot(
                symbol=sym,
                ltp=d.get('ltp', 0),
                prev_close=d.get('prevClose', 0),
                open=d.get('open', 0),
                high=d.get('high', 0),
                low=d.get('low', 0),
                vwap=d.get('vwap', 0),
                ema200=d.get('ltp', 0),  # Using LTP as placeholder
                volume=d.get('volume', 0),
                avg_volume=d.get('volume', 1),
                delivery=50,
                delivery_prev=40,
                oi=10,
                oi_prev=9,
                sector_strength=1,
                cash_strength=1,
                future_strength=1,
                first5min_green=True,
                week_sideways=False
            )
            snaps.append(snap)
        except Exception as e:
            continue
    
    print(f"Processing {len(snaps)} stocks with valid data...\n")
    
    # Apply strategy and score
    scored = []
    for s in snaps:
        try:
            r = check_13(s)
            
            # Extract points matched from direction string
            direction_parts = r.direction.split('|')
            direction = direction_parts[0] if len(direction_parts) > 0 else "NEUTRAL"
            points_matched = int(direction_parts[1]) if len(direction_parts) > 1 else 0
            
            # Calculate price change %
            price_change_pct = ((s.ltp - s.prev_close) / max(1, s.prev_close)) * 100
            
            # Only consider stocks with minimum 11/13 points match
            if points_matched >= CONFIG['MIN_POINTS_MATCH']:
                scored.append({
                    'symbol': s.symbol,
                    'ltp': s.ltp,
                    'prev_close': s.prev_close,
                    'change_pct': price_change_pct,
                    'points_matched': points_matched,
                    'direction': direction,
                    'bullish_score': r.bullish_score,
                    'bearish_score': r.bearish_score,
                    'result': r
                })
        except Exception as e:
            continue
    
    if not scored:
        print(f"❌ No stocks found with {CONFIG['MIN_POINTS_MATCH']}/13 points match")
        print("This could mean:")
        print("1. Market conditions don't meet strategy criteria")
        print("2. Need to adjust MIN_POINTS_MATCH threshold")
        return
    
    print(f"✅ Found {len(scored)} stocks with {CONFIG['MIN_POINTS_MATCH']}+ points match\n")
    
    # Sort by price change
    scored.sort(key=lambda x: x['change_pct'], reverse=True)
    
    # Separate bullish and bearish
    bullish_stocks = [s for s in scored if s['direction'] == "BULLISH"]
    bearish_stocks = [s for s in scored if s['direction'] == "BEARISH"]
    
    # Top gainers (BUY candidates)
    gainers = [s for s in scored if s['change_pct'] > 0]
    top_gainers = [g for g in gainers if g['direction'] == "BULLISH"][:2]
    if len(top_gainers) < 2:
        top_gainers = gainers[:2]
    
    # Top losers (SELL candidates)
    losers = [s for s in scored if s['change_pct'] < 0]
    top_losers = [l for l in losers if l['direction'] == "BEARISH"][:2]
    if len(top_losers) < 2:
        top_losers = losers[:2] if losers else []
    
    # Display results
    print(f"{'='*80}")
    print(f"STRATEGY RESULTS - Today's Selection")
    print(f"{'='*80}\n")
    
    print(f"📊 Summary:")
    print(f"  Total stocks scanned: {len(snaps)}")
    print(f"  Stocks with 11+ points: {len(scored)}")
    print(f"  Bullish stocks: {len(bullish_stocks)}")
    print(f"  Bearish stocks: {len(bearish_stocks)}\n")
    
    print(f"{'='*80}")
    print(f"✅ TOP 2 GAINERS - BUY RECOMMENDATIONS")
    print(f"{'='*80}")
    print(f"{'Symbol':<30} {'LTP':<12} {'Change %':<12} {'Points':<8} {'Direction':<10}")
    print(f"{'-'*80}")
    
    for i, stock in enumerate(top_gainers[:2], 1):
        print(f"{i}. {stock['symbol']:<28} ₹{stock['ltp']:<10.2f} "
              f"{stock['change_pct']:>10.2f}% {stock['points_matched']:<8} {stock['direction']:<10}")
        print(f"   Bullish: {stock['bullish_score']} | Bearish: {stock['bearish_score']}")
    
    print(f"\n{'='*80}")
    print(f"✅ TOP 2 LOSERS - SELL RECOMMENDATIONS")
    print(f"{'='*80}")
    print(f"{'Symbol':<30} {'LTP':<12} {'Change %':<12} {'Points':<8} {'Direction':<10}")
    print(f"{'-'*80}")
    
    if top_losers:
        for i, stock in enumerate(top_losers[:2], 1):
            print(f"{i}. {stock['symbol']:<28} ₹{stock['ltp']:<10.2f} "
                  f"{stock['change_pct']:>10.2f}% {stock['points_matched']:<8} {stock['direction']:<10}")
            print(f"   Bullish: {stock['bullish_score']} | Bearish: {stock['bearish_score']}")
    else:
        print("  No suitable losers found with 11+ points match")
    
    print(f"\n{'='*80}")
    print(f"📋 Top 10 Stocks by Points Match")
    print(f"{'='*80}")
    print(f"{'Symbol':<30} {'Points':<8} {'Change %':<12} {'Direction':<10} {'Score':<15}")
    print(f"{'-'*80}")
    
    # Sort by points matched
    top_by_points = sorted(scored, key=lambda x: x['points_matched'], reverse=True)[:10]
    for stock in top_by_points:
        score_str = f"B:{stock['bullish_score']} | BE:{stock['bearish_score']}"
        print(f"{stock['symbol']:<30} {stock['points_matched']:<8} "
              f"{stock['change_pct']:>10.2f}% {stock['direction']:<10} {score_str:<15}")
    
    print(f"\n{'='*80}\n")

if __name__ == "__main__":
    check_today_strategy()

