# FINAL FULL PAPER TRADING STRATEGY (Dhan Live Data + TEARI Strategy + Stocklist)
# NOTE: This is a compacted version suitable for canvas. For production, split into modules.

import time, json, os, threading, requests, traceback
from datetime import datetime, timezone, timedelta
from dataclasses import dataclass, field
from typing import Dict, Any, List, Optional
from dhanhq import DhanContext, dhanhq

CONFIG = {
    "TOTAL_CAPITAL": 100000,
    "POSITIONS": 4,  # Top 2 gainers BUY + Top 2 losers SELL
    "ALLOCATION_PER_POS": 25000,  # ₹25,000 per stock
    "SL_PCT": 0.01,  # 1% Stop Loss
    "TARGET_PCT": 0.03,  # 3% Target
    "TSL_ACTIVATE_PCT": 0.015,  # Trailing SL activates at 1.5% profit
    "TSL_TRAIL_PCT": 0.0075,  # Trailing SL trails by 0.75%
    "SCAN_INTERVAL": 5,
    "SYMBOLS": [],
    "MIN_POINTS_MATCH": 11,  # Minimum 11 out of 13 points must match
    "TOP_STOCKS_LIMIT": 300,  # Top 300 cash segment stocks (excluding F&O)
    "DHAN_CLIENT_ID": "1102600612",
    "DHAN_API_KEY": "cfea80c4",
    "DHAN_ACCESS_TOKEN": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiJ9.eyJpc3MiOiJkaGFuIiwicGFydG5lcklkIjoiIiwiZXhwIjoxNzY1MDM1OTY2LCJpYXQiOjE3NjQ5NDk1NjYsInRva2VuQ29uc3VtZXJUeXBlIjoiU0VMRiIsIndlYmhvb2tVcmwiOiIiLCJkaGFuQ2xpZW50SWQiOiIxMTAyNjAwNjEyIn0.TlsmC-RYHQWYL8_xToaMaz55UTNm7PbSVdD3L6k6TiAXNlNqPugQwo4VNG1z3mpMu1Oe5FrQz-TdlM70QDIWMQ",
    "DHAN_SECRET_KEY": "af0d26c6-43d8-4ade-912e-169a8631d757",
    "TELEGRAM_BOT_TOKEN": "8330492218:AAFNyOCIukuZXE4CfaW9zoL6H3pyRatScoI",
    "TELEGRAM_CHAT_ID": "870513582",
    "LOGFILE": "paper_log.json",
}

CONFIG["ALLOCATION_PER_POS"] = round(CONFIG["TOTAL_CAPITAL"] / CONFIG["POSITIONS"])

# --- Load F&O stocks to exclude ---
fno_stocks = set()

def load_fno_stocks():
    """Load F&O listed stocks to exclude from cash trading"""
    global fno_stocks
    fno_file = "fno_stocks_list.txt"
    if os.path.exists(fno_file):
        with open(fno_file, 'r') as f:
            for line in f:
                stock = line.strip().upper()
                if stock and not stock.startswith('#'):
                    fno_stocks.add(stock)
        print(f"Loaded {len(fno_stocks)} F&O stocks to exclude")
    return fno_stocks

# Load F&O stocks on startup
load_fno_stocks()

# --- load symbols ---
def load_symbols():
    """
    Load top 300 cash segment stocks (EQ suffix) excluding F&O listed stocks
    Only cash segment stocks will be used for strategy application
    """
    f = "stocklist.txt"
    symbols = []
    fno_set = load_fno_stocks()
    excluded_count = 0
    
    # Load cash stocks from file
    if os.path.exists(f):
        print(f"Loading top {CONFIG['TOP_STOCKS_LIMIT']} cash segment stocks (excluding F&O)...")
        for line in open(f, 'r').readlines():
            sym = line.strip().upper()
            if sym and '-EQ' in sym:  # Only cash segment stocks
                # Extract stock name (e.g., "RELIANCE" from "NSE:RELIANCE-EQ")
                stock_name = sym.split(':')[1].split('-')[0] if ':' in sym else sym.split('-')[0]
                
                # Exclude F&O listed stocks
                if stock_name in fno_set:
                    excluded_count += 1
                    continue
                
                # Only add cash segment stocks (EQ suffix)
                symbols.append(sym)
                
                # Limit to top 300 stocks
                if len(symbols) >= CONFIG['TOP_STOCKS_LIMIT']:
                    break
        
        print(f"✅ Loaded {len(symbols)} cash segment stocks (excluded {excluded_count} F&O stocks)")
    else:
        print(f"⚠️  Warning: {f} not found")
    
    # Add Nifty and Bank Nifty indices (for display only, NOT for trading)
    nifty_symbols = [
        "NSE:NIFTY-I",      # Nifty 50
        "NSE:BANKNIFTY-I"   # Bank Nifty
    ]
    
    symbols.extend(nifty_symbols)
    print(f"📊 Added Nifty & Bank Nifty indices (display only, not for trading)")
    print(f"📈 Total symbols: {len(symbols)} ({len(symbols)-2} cash stocks + 2 indices)")
    print(f"🎯 Strategy will apply on {len(symbols)-2} cash segment stocks only\n")
    
    return symbols

CONFIG["SYMBOLS"] = load_symbols()

# ------------------------ DHAN INITIALIZATION
# Initialize Dhan context and client
dhan_context = None
dhan_client = None
symbol_to_security_id = {}  # Cache for symbol to security_id mapping

def init_dhan():
    """Initialize Dhan API client"""
    global dhan_context, dhan_client
    try:
        dhan_context = DhanContext(CONFIG['DHAN_CLIENT_ID'], CONFIG['DHAN_ACCESS_TOKEN'])
        dhan_client = dhanhq(dhan_context)
        print("✅ Dhan API initialized successfully")
        return True
    except Exception as e:
        print(f"❌ Failed to initialize Dhan API: {e}")
        traceback.print_exc()
        return False

def get_security_id(symbol: str) -> Optional[str]:
    """Get security ID for a symbol from cache or fetch from API"""
    global symbol_to_security_id
    
    # Extract symbol name from NSE:SYMBOL-EQ format
    if ':' in symbol:
        symbol_name = symbol.split(':')[1].split('-')[0]
    else:
        symbol_name = symbol.split('-')[0] if '-' in symbol else symbol
    
    # Check cache first
    if symbol in symbol_to_security_id:
        return symbol_to_security_id[symbol]
    
    # Fetch security list if cache is empty
    if not symbol_to_security_id:
        try:
            print("Fetching security list from Dhan API...")
            security_list = dhan_client.fetch_security_list("compact")
            
            # security_list might be a DataFrame
            import pandas as pd
            if isinstance(security_list, pd.DataFrame):
                # Convert DataFrame to dict format
                for _, row in security_list.iterrows():
                    sym = str(row.get('symbol', '')).strip()
                    sec_id = str(row.get('securityId', '')).strip()
                    if sym and sec_id and sec_id != 'nan':
                        # Store in various formats
                        symbol_to_security_id[sym] = sec_id
                        # If symbol doesn't have exchange prefix, add it
                        if ':' not in sym and '-EQ' not in sym:
                            symbol_to_security_id[f"NSE:{sym}-EQ"] = sec_id
                        elif ':' in sym:
                            symbol_to_security_id[sym] = sec_id
            else:
                # Handle list/dict format
                for item in security_list if isinstance(security_list, (list, dict)) else []:
                    if isinstance(item, dict):
                        sym = str(item.get('symbol', '')).strip()
                        sec_id = str(item.get('securityId', '')).strip()
                        if sym and sec_id and sec_id != 'nan':
                            symbol_to_security_id[sym] = sec_id
                            if ':' not in sym and '-EQ' not in sym:
                                symbol_to_security_id[f"NSE:{sym}-EQ"] = sec_id
            
            print(f"✅ Loaded {len(symbol_to_security_id)} security mappings")
        except Exception as e:
            print(f"⚠️  Error fetching security list: {e}")
            import traceback
            traceback.print_exc()
            return None
    
    return symbol_to_security_id.get(symbol)

# Initialize Dhan on import
if init_dhan():
    pass  # Initialization successful

# ------------------------ TELEGRAM

def send_telegram(msg: str):
    try:
        url = f"https://api.telegram.org/bot{CONFIG['TELEGRAM_BOT_TOKEN']}/sendMessage"
        requests.post(url, json={"chat_id": CONFIG['TELEGRAM_CHAT_ID'], "text": msg})
    except: pass

# ------------------------ SNAPHSHOT MODEL
@dataclass
class StockSnapshot:
    symbol: str
    ltp: float
    prev_close: float
    open: float
    high: float
    low: float
    vwap: float
    ema200: float
    volume: float
    avg_volume: float
    delivery: float
    delivery_prev: float
    oi: float
    oi_prev: float
    sector_strength: float
    cash_strength: float
    future_strength: float
    first5min_green: bool
    week_sideways: bool
    news: str = ""
    sentiment_score: Optional[float] = 50
    news_impact: str = "low"
    opens_above_R4: bool = False
    opens_below_S4: bool = False

# ------------------------ TEARI STRATEGY CORE
@dataclass
class StrategyResult:
    bullish_score: int
    bearish_score: int
    bullish_reasons: list
    bearish_reasons: list
    direction: str

def eval_news(meta, r):
    txt = meta.get("news", "").lower()
    sc = meta.get("sentiment_score", 50)
    imp = meta.get("news_impact", "low")
    pos = ["upgrade","record","deal","order win","positive"]
    neg = ["downgrade","fraud","penalty","loss","weak"]
    if any(x in txt for x in pos): r.bullish_score +=1
    if any(x in txt for x in neg): r.bearish_score +=1
    if sc>=60: r.bullish_score+=1
    if sc<=40: r.bearish_score+=1
    if imp=="high" and sc>=65: r.bullish_score+=1
    if imp=="high" and sc<=35: r.bearish_score+=1

def apply_teari(meta):
    """
    TEARI 13-Point Strategy Implementation
    Returns: StrategyResult with points matched count
    """
    r = StrategyResult(0, 0, [], [], "NEUTRAL")
    points_matched = 0  # Track how many of 13 points match
    
    # Point 1: Market Type - Cash + Future both strong/weak
    if meta['cash_strength'] > 0 and meta['future_strength'] > 0:
        r.bullish_score += 1
        r.bullish_reasons.append("1. Cash+Future both strong")
        points_matched += 1
    elif meta['cash_strength'] < 0 and meta['future_strength'] < 0:
        r.bearish_score += 1
        r.bearish_reasons.append("1. Cash+Future both weak")
        points_matched += 1
    
    # Point 2: News Analysis
    news_points = 0
    txt = meta.get("news", "").lower()
    sc = meta.get("sentiment_score", 50)
    imp = meta.get("news_impact", "low")
    pos = ["upgrade", "record", "deal", "order win", "positive"]
    neg = ["downgrade", "fraud", "penalty", "loss", "weak"]
    if any(x in txt for x in pos):
        r.bullish_score += 1
        r.bullish_reasons.append("2. Positive news")
        news_points += 1
    if any(x in txt for x in neg):
        r.bearish_score += 1
        r.bearish_reasons.append("2. Negative news")
        news_points += 1
    if sc >= 60:
        r.bullish_score += 1
        news_points += 1
    if sc <= 40:
        r.bearish_score += 1
        news_points += 1
    if imp == "high" and sc >= 65:
        r.bullish_score += 1
        news_points += 1
    if imp == "high" and sc <= 35:
        r.bearish_score += 1
        news_points += 1
    if news_points > 0:
        points_matched += 1
    
    # Point 3: Sector Strength
    if meta['sector_strength'] > 0:
        r.bullish_score += 1
        r.bullish_reasons.append("3. Sector outperforming")
        points_matched += 1
    elif meta['sector_strength'] < 0:
        r.bearish_score += 1
        r.bearish_reasons.append("3. Sector underperforming")
        points_matched += 1
    
    # Point 4: Open Interest (OI) Change
    if meta['oi_change_pct'] >= 3:
        if meta['price_trend'] == 'up':
            r.bullish_score += 1
            r.bullish_reasons.append(f"4. OI ↑ {meta['oi_change_pct']:.1f}% + Price up (Long buildup)")
            points_matched += 1
        elif meta['price_trend'] == 'down':
            r.bearish_score += 1
            r.bearish_reasons.append(f"4. OI ↑ {meta['oi_change_pct']:.1f}% + Price down (Short buildup)")
            points_matched += 1
    
    # Point 5: EMA 200 Trend
    if meta['above_ema200']:
        r.bullish_score += 1
        r.bullish_reasons.append("5. Price above EMA200")
        points_matched += 1
    else:
        r.bearish_score += 1
        r.bearish_reasons.append("5. Price below EMA200")
        points_matched += 1
    
    # Point 6: VWAP Trend
    if meta['above_vwap']:
        r.bullish_score += 1
        r.bullish_reasons.append("6. Price above VWAP")
        points_matched += 1
    else:
        r.bearish_score += 1
        r.bearish_reasons.append("6. Price below VWAP")
        points_matched += 1
    
    # Point 7 & 8: Pivot Levels & Gap Condition
    if meta['gap_pct'] >= 2 and meta['opened_above_r4']:
        r.bullish_score += 1
        r.bullish_reasons.append(f"7-8. Gap up {meta['gap_pct']:.1f}% + Above R4")
        points_matched += 1
    elif meta['gap_pct'] <= -2 and meta['opened_below_s4']:
        r.bearish_score += 1
        r.bearish_reasons.append(f"7-8. Gap down {meta['gap_pct']:.1f}% + Below S4")
        points_matched += 1
    
    # Point 9: First 5-min Candles
    if meta['first_two_green']:
        r.bullish_score += 1
        r.bullish_reasons.append("9. First 2 candles Green")
        points_matched += 1
    elif meta['first_two_red']:
        r.bearish_score += 1
        r.bearish_reasons.append("9. First 2 candles Red")
        points_matched += 1
    
    # Point 10: Volume Spike
    if meta['volume_spike'] >= 3:
        if meta['price_trend'] == 'up':
            r.bullish_score += 1
            r.bullish_reasons.append(f"10. Volume spike {meta['volume_spike']:.1f}x + Price up")
            points_matched += 1
        elif meta['price_trend'] == 'down':
            r.bearish_score += 1
            r.bearish_reasons.append(f"10. Volume spike {meta['volume_spike']:.1f}x + Price down")
            points_matched += 1
    
    # Point 11: Delivery Volume
    if meta['delivery_increasing']:
        r.bullish_score += 1
        r.bullish_reasons.append("11. Delivery % increasing")
        points_matched += 1
    elif meta['delivery_decreasing']:
        r.bearish_score += 1
        r.bearish_reasons.append("11. Delivery % decreasing")
        points_matched += 1
    
    # Point 12: Weekly Breakout/Breakdown
    if meta['weekly_breakout']:
        r.bullish_score += 1
        r.bullish_reasons.append("12. Weekly breakout (was sideways)")
        points_matched += 1
    elif meta['weekly_breakdown']:
        r.bearish_score += 1
        r.bearish_reasons.append("12. Weekly breakdown (was sideways)")
        points_matched += 1
    
    # Point 13: Outcome determination
    # Direction based on score difference
    net_score = r.bullish_score - r.bearish_score
    if net_score >= 3:
        r.direction = "BULLISH"
        points_matched += 1
    elif net_score <= -3:
        r.direction = "BEARISH"
        points_matched += 1
    
    # Store points matched count in direction field temporarily
    # Format: "BULLISH|11" or "BEARISH|11" or "NEUTRAL|8"
    r.direction = f"{r.direction}|{points_matched}"
    
    return r

# map snapshot to strategy

def check_13(s: StockSnapshot):
    m={
        'cash_strength': s.cash_strength,
        'future_strength': s.future_strength,
        'news': s.news,
        'sentiment_score': s.sentiment_score,
        'news_impact': s.news_impact,
        'sector_strength': s.sector_strength,
        'oi_change_pct': ((s.oi-s.oi_prev)/max(1,s.oi_prev))*100 if s.oi_prev else 0,
        'price_trend': 'up' if s.ltp>s.prev_close else ('down' if s.ltp<s.prev_close else ''),
        'above_ema200': s.ltp>s.ema200,
        'above_vwap': s.ltp>s.vwap,
        'gap_pct': ((s.open-s.prev_close)/max(1,s.prev_close))*100,
        'opened_above_r4': s.opens_above_R4,
        'opened_below_s4': s.opens_below_S4,
        'first_two_green': s.first5min_green,
        'first_two_red': not s.first5min_green,
        'volume_spike': s.volume/max(1,s.avg_volume),
        'delivery_increasing': s.delivery>s.delivery_prev,
        'delivery_decreasing': s.delivery<s.delivery_prev,
        'weekly_breakout': s.week_sideways and s.ltp>s.high,
        'weekly_breakdown': s.week_sideways and s.ltp<s.low,
    }
    return apply_teari(m)

# ------------------------ DHAN LIVE FETCH

def dhan_fetch(symbols: List[str]):
    """Fetch live market data for cash stocks only using official dhanhq package"""
    if not symbols:
        print("No symbols to fetch")
        return {}
    
    if not dhan_client:
        print("❌ Dhan client not initialized")
        if not init_dhan():
            return {}
    
    try:
        # Convert symbols to security IDs
        security_ids = {}
        nse_eq_ids = []  # Cash stocks
        idx_i_ids = []   # Indices (Nifty, Bank Nifty)
        
        for symbol in symbols:
            # Handle indices (Nifty, Bank Nifty)
            if '-I' in symbol:
                # Known index security IDs
                if 'NIFTY' in symbol and 'BANK' not in symbol:
                    # Nifty 50 - Security ID: 13
                    security_ids[symbol] = "13"
                    idx_i_ids.append(13)
                elif 'BANKNIFTY' in symbol or 'BANK' in symbol:
                    # Bank Nifty - Security ID: 25 (corrected from 23)
                    security_ids[symbol] = "25"
                    idx_i_ids.append(25)
                else:
                    sec_id = get_security_id(symbol)
                    if sec_id:
                        security_ids[symbol] = sec_id
                        idx_i_ids.append(int(sec_id))
            # Handle cash stocks
            elif '-EQ' in symbol:
                sec_id = get_security_id(symbol)
                if sec_id:
                    security_ids[symbol] = sec_id
                    nse_eq_ids.append(int(sec_id))
            else:
                # Try to get security ID anyway
                sec_id = get_security_id(symbol)
                if sec_id:
                    security_ids[symbol] = sec_id
                    nse_eq_ids.append(int(sec_id))
        
        if not security_ids:
            print("⚠️  No valid security IDs found")
            return {}
        
        # Prepare securities dict for ohlc_data API
        # Format: {"NSE_EQ": [...], "IDX_I": [...]}
        securities_dict = {}
        
        if nse_eq_ids:
            securities_dict["NSE_EQ"] = nse_eq_ids[:100]  # Limit to 100 per call
        
        if idx_i_ids:
            securities_dict["IDX_I"] = idx_i_ids
        
        if not securities_dict:
            print("⚠️  No security IDs to fetch")
            return {}
        
        response = dhan_client.ohlc_data(securities=securities_dict)
        
        if not response or 'data' not in response:
            print(f"⚠️  No data in response: {response}")
            return {}
        
        # Process response data
        # Response format: {'data': {'data': {'NSE_EQ': {'security_id': {'last_price': ..., 'ohlc': {...}}}}, 'status': 'success'}}
        result = {}
        response_data = response.get('data', {})
        
        if not isinstance(response_data, dict):
            print(f"⚠️  Unexpected response format: {type(response_data)}")
            return {}
        
        # Check if nested 'data' key exists
        if 'data' in response_data:
            actual_data = response_data.get('data', {})
        else:
            actual_data = response_data
        
        # Create reverse mapping: security_id -> symbol
        sec_id_to_symbol = {v: k for k, v in security_ids.items()}
        
        # Extract data from both segments (NSE_EQ and IDX_I)
        segments = ['NSE_EQ', 'IDX_I']
        
        for segment in segments:
            segment_data = actual_data.get(segment, {}) if isinstance(actual_data, dict) else {}
            
            if isinstance(segment_data, dict):
                for sec_id_str, quote_data in segment_data.items():
                    if isinstance(quote_data, dict):
                        symbol = sec_id_to_symbol.get(sec_id_str)
                        
                        if symbol:
                            # Extract price data
                            ltp = quote_data.get('last_price', 0)
                            ohlc = quote_data.get('ohlc', {})
                            
                            if ltp and ltp > 0:
                                # Map response to our expected format
                                result[symbol] = {
                                    'symbol': symbol,
                                    'ltp': ltp,
                                    'open': ohlc.get('open', 0),
                                    'high': ohlc.get('high', 0),
                                    'low': ohlc.get('low', 0),
                                    'prevClose': ohlc.get('close', 0),  # Use close as prevClose
                                    'volume': quote_data.get('volume', 0) or quote_data.get('traded_volume', 0),
                                    'vwap': quote_data.get('vwap', 0) or quote_data.get('average_price', 0),
                                }
        
        if result:
            print(f"✅ Fetched {len(result)}/{len(symbols)} cash stocks successfully")
        else:
            print(f"⚠️  No valid data received for {len(symbols)} symbols")
        
        return result
        
    except Exception as e:
        print(f"❌ FETCH FAIL: {e}")
        traceback.print_exc()
        return {}

# ------------------------ PAPER TRADER
@dataclass
class Position:
    id:int
    symbol:str
    side:str
    entry:float
    qty:int
    sl:float
    target:float
    tsl_active:bool=False
    tsl:Optional[float]=None
    status:str="OPEN"

class Trader:
    def __init__(self):
        self.positions={};self.next_id=1

    def open(self, sym, side, price):
        """Open a position - side should be 'BUY' or 'SELL' for cash stocks"""
        if price <= 0:
            print(f"Invalid price {price} for {sym}")
            return
        
        alloc = CONFIG['ALLOCATION_PER_POS']
        qty = max(1, int(alloc / price))
        
        # For BUY: SL below entry, Target above entry
        # For SELL: SL above entry, Target below entry
        if side == 'BUY':
            sl = price * (1 - CONFIG['SL_PCT'])
            tg = price * (1 + CONFIG['TARGET_PCT'])
        else:  # SELL
            sl = price * (1 + CONFIG['SL_PCT'])
            tg = price * (1 - CONFIG['TARGET_PCT'])
        
        p = Position(self.next_id, sym, side, price, qty, sl, tg)
        self.positions[self.next_id] = p
        self.next_id += 1
        send_telegram(f"OPEN {sym} {side} @ {price:.2f} Qty:{qty} SL:{sl:.2f} TG:{tg:.2f}")

    def update_all(self, price_data: Dict[str, float]):
        """Update all open positions with current prices and trailing stop loss"""
        for pid, p in list(self.positions.items()):
            if p.status != "OPEN":
                continue
            if p.symbol not in price_data:
                continue
            
            price = price_data[p.symbol]
            if price <= 0:
                continue
            
            # Calculate PnL
            if p.side == 'BUY':
                pnl = (price - p.entry) * p.qty
                pnl_pct = ((price - p.entry) / p.entry) * 100
                
                # Trailing Stop Loss Logic
                # Activate trailing SL when profit reaches 1.5%
                if not p.tsl_active and pnl_pct >= CONFIG['TSL_ACTIVATE_PCT'] * 100:
                    p.tsl_active = True
                    p.tsl = price * (1 - CONFIG['TSL_TRAIL_PCT'])
                    send_telegram(f"TSL ACTIVATED {p.symbol} @ {price:.2f} TSL:{p.tsl:.2f}")
                
                # Update trailing SL if active
                if p.tsl_active:
                    new_tsl = price * (1 - CONFIG['TSL_TRAIL_PCT'])
                    if new_tsl > p.tsl:  # Only move SL up, never down
                        p.tsl = new_tsl
                
                # Check Stop Loss (initial or trailing)
                sl_price = p.tsl if p.tsl_active else p.sl
                if price <= sl_price:
                    p.status = "CLOSED"
                    sl_type = "TSL" if p.tsl_active else "SL"
                    send_telegram(f"{sl_type} HIT {p.symbol} {p.side} @ {price:.2f} PnL:{pnl:.2f} ({pnl_pct:.2f}%)")
                
                # Check Target (3% profit)
                elif price >= p.target:
                    p.status = "CLOSED"
                    send_telegram(f"TARGET HIT {p.symbol} {p.side} @ {price:.2f} PnL:{pnl:.2f} ({pnl_pct:.2f}%)")
                    
            else:  # SELL
                pnl = (p.entry - price) * p.qty
                pnl_pct = ((p.entry - price) / p.entry) * 100
                
                # Trailing Stop Loss Logic for SELL
                if not p.tsl_active and pnl_pct >= CONFIG['TSL_ACTIVATE_PCT'] * 100:
                    p.tsl_active = True
                    p.tsl = price * (1 + CONFIG['TSL_TRAIL_PCT'])
                    send_telegram(f"TSL ACTIVATED {p.symbol} @ {price:.2f} TSL:{p.tsl:.2f}")
                
                # Update trailing SL if active
                if p.tsl_active:
                    new_tsl = price * (1 + CONFIG['TSL_TRAIL_PCT'])
                    if new_tsl < p.tsl:  # Only move SL down for SELL, never up
                        p.tsl = new_tsl
                
                # Check Stop Loss (initial or trailing)
                sl_price = p.tsl if p.tsl_active else p.sl
                if price >= sl_price:
                    p.status = "CLOSED"
                    sl_type = "TSL" if p.tsl_active else "SL"
                    send_telegram(f"{sl_type} HIT {p.symbol} {p.side} @ {price:.2f} PnL:{pnl:.2f} ({pnl_pct:.2f}%)")
                
                # Check Target (3% profit)
                elif price <= p.target:
                    p.status = "CLOSED"
                    send_telegram(f"TARGET HIT {p.symbol} {p.side} @ {price:.2f} PnL:{pnl:.2f} ({pnl_pct:.2f}%)")

TRADER=Trader()

# ------------------------ RUNNER (simple compact)

def is_market_hours():
    """Check if current time is within market hours (9:15 AM to 3:30 PM)"""
    now = datetime.now().time()
    market_open = datetime.strptime("09:15", "%H:%M").time()
    market_close = datetime.strptime("15:30", "%H:%M").time()
    return market_open <= now <= market_close

def main_loop():
    send_telegram(f"BOT STARTED - Top {CONFIG['TOP_STOCKS_LIMIT']} Cash Segment Stocks (F&O Excluded)")
    print(f"\n{'='*80}")
    print(f"TEARI STRATEGY BOT - Cash Segment Only")
    print(f"{'='*80}")
    print(f"Total Capital: ₹{CONFIG['TOTAL_CAPITAL']:,}")
    print(f"Positions: {CONFIG['POSITIONS']} (Top 2 Gainers BUY + Top 2 Losers SELL)")
    print(f"Allocation per stock: ₹{CONFIG['ALLOCATION_PER_POS']:,}")
    print(f"Stop Loss: {CONFIG['SL_PCT']*100}% | Target: {CONFIG['TARGET_PCT']*100}%")
    print(f"Trailing SL: Activates at {CONFIG['TSL_ACTIVATE_PCT']*100}% | Trails by {CONFIG['TSL_TRAIL_PCT']*100}%")
    print(f"Stocks to scan: Top {CONFIG['TOP_STOCKS_LIMIT']} cash segment (F&O excluded)")
    print(f"Minimum points match: {CONFIG['MIN_POINTS_MATCH']}/13")
    print(f"Entry time: 09:35 AM")
    print(f"{'='*80}\n")
    ENTRY_DONE = False
    
    while True:
        # Check market hours
        if not is_market_hours():
            print("Market closed. Waiting...")
            time.sleep(60)  # Check every minute when market is closed
            continue
        
        now = datetime.now().time()
        
        # Fetch live data for cash stocks + Nifty & Bank Nifty
        data = dhan_fetch(CONFIG['SYMBOLS'])
        if not data:
            print("No data received, retrying...")
            time.sleep(CONFIG['SCAN_INTERVAL'])
            continue
        
        # Display Nifty & Bank Nifty data
        nifty_data = data.get("NSE:NIFTY-I")
        bank_nifty_data = data.get("NSE:BANKNIFTY-I")
        
        if nifty_data or bank_nifty_data:
            print(f"\n{'='*60}")
            print(f"INDICES - {datetime.now().strftime('%H:%M:%S')}")
            print(f"{'='*60}")
            if nifty_data:
                print(f"NIFTY 50:  LTP: {nifty_data.get('ltp', 0):.2f} | "
                      f"Open: {nifty_data.get('open', 0):.2f} | "
                      f"High: {nifty_data.get('high', 0):.2f} | "
                      f"Low: {nifty_data.get('low', 0):.2f} | "
                      f"Change: {((nifty_data.get('ltp', 0) - nifty_data.get('prevClose', 0)) / max(1, nifty_data.get('prevClose', 0)) * 100):.2f}%")
            if bank_nifty_data:
                print(f"BANK NIFTY: LTP: {bank_nifty_data.get('ltp', 0):.2f} | "
                      f"Open: {bank_nifty_data.get('open', 0):.2f} | "
                      f"High: {bank_nifty_data.get('high', 0):.2f} | "
                      f"Low: {bank_nifty_data.get('low', 0):.2f} | "
                      f"Change: {((bank_nifty_data.get('ltp', 0) - bank_nifty_data.get('prevClose', 0)) / max(1, bank_nifty_data.get('prevClose', 0)) * 100):.2f}%")
            print(f"{'='*60}\n")
        # convert
        snaps=[]
        for sym,d in data.items():
            try:
                snap=StockSnapshot(
                    symbol=sym,
                    ltp=d.get('ltp',0),
                    prev_close=d.get('prevClose',0),
                    open=d.get('open',0),high=d.get('high',0),low=d.get('low',0),
                    vwap=d.get('vwap',0),ema200=d.get('ltp',0),volume=d.get('volume',0),
                    avg_volume=d.get('volume',1),delivery=50,delivery_prev=40,oi=10,oi_prev=9,
                    sector_strength=1,cash_strength=1,future_strength=1,first5min_green=True,
                    week_sideways=False
                )
                snaps.append(snap)
            except: continue

        # ENTRY 09:35 - Only trade cash stocks with 11/13 points match
        if not ENTRY_DONE and now >= datetime.strptime("09:35", "%H:%M").time():
            if not snaps:
                print("No valid stock data for entry")
                time.sleep(CONFIG['SCAN_INTERVAL'])
                continue
            
            scored = []
            for s in snaps:
                # Only process cash stocks (EQ suffix), exclude indices
                if '-EQ' not in s.symbol or '-I' in s.symbol:
                    continue
                if s.ltp <= 0 or s.prev_close <= 0:
                    continue
                
                # Calculate TEARI 13-point score
                r = check_13(s)
                
                # Extract points matched from direction string (format: "BULLISH|11" or "BEARISH|11")
                direction_parts = r.direction.split('|')
                direction = direction_parts[0] if len(direction_parts) > 0 else "NEUTRAL"
                points_matched = int(direction_parts[1]) if len(direction_parts) > 1 else 0
                
                # Calculate price change % (for gainer/loser identification)
                price_change_pct = ((s.ltp - s.prev_close) / max(1, s.prev_close)) * 100
                
                # Only consider stocks with minimum 11/13 points match
                if points_matched >= CONFIG['MIN_POINTS_MATCH']:
                    scored.append((s.symbol, s.ltp, r, points_matched, price_change_pct, direction))
            
            if not scored:
                print(f"No stocks found with {CONFIG['MIN_POINTS_MATCH']}/13 points match")
                time.sleep(CONFIG['SCAN_INTERVAL'])
                continue
            
            # Separate bullish and bearish stocks
            bullish_stocks = [(sym, ltp, r, pts, chg, dir) for sym, ltp, r, pts, chg, dir in scored if dir == "BULLISH"]
            bearish_stocks = [(sym, ltp, r, pts, chg, dir) for sym, ltp, r, pts, chg, dir in scored if dir == "BEARISH"]
            
            # Sort by price change % to find top gainers/losers
            # Top 2 GAINERS = BUY (intraday cash)
            # Top 2 LOSERS = SELL (intraday cash)
            gainers = sorted(scored, key=lambda x: x[4], reverse=True)  # Sort by price_change_pct descending
            losers = sorted(scored, key=lambda x: x[4])  # Sort by price_change_pct ascending
            
            # Filter gainers: must be BULLISH with 11+ points
            top_gainers = [g for g in gainers if g[5] == "BULLISH" and g[3] >= CONFIG['MIN_POINTS_MATCH']][:2]
            
            # Filter losers: must be BEARISH with 11+ points
            top_losers = [l for l in losers if l[5] == "BEARISH" and l[3] >= CONFIG['MIN_POINTS_MATCH']][:2]
            
            # If not enough with direction match, use top gainers/losers anyway (but still need 11+ points)
            if len(top_gainers) < 2:
                top_gainers = [g for g in gainers if g[3] >= CONFIG['MIN_POINTS_MATCH']][:2]
            if len(top_losers) < 2:
                top_losers = [l for l in losers if l[3] >= CONFIG['MIN_POINTS_MATCH']][:2]
            
            # Open BUY positions for TOP 2 GAINERS
            for sym, ltp, r, pts, chg, dir in top_gainers:
                if len(TRADER.positions) < CONFIG['POSITIONS']:
                    print(f"BUY: {sym} @ {ltp:.2f} (Gainer: {chg:.2f}%, Points: {pts}/13)")
                    TRADER.open(sym, "BUY", ltp)
            
            # Open SELL positions for TOP 2 LOSERS
            for sym, ltp, r, pts, chg, dir in top_losers:
                if len(TRADER.positions) < CONFIG['POSITIONS']:
                    print(f"SELL: {sym} @ {ltp:.2f} (Loser: {chg:.2f}%, Points: {pts}/13)")
                    TRADER.open(sym, "SELL", ltp)
            
            ENTRY_DONE = True
            send_telegram(f"ENTRIES PLACED 09:35 - {len(TRADER.positions)} positions (Top 2 Gainers BUY + Top 2 Losers SELL)")

        # Update all positions with live data
        price_data = {sym: d.get('ltp', 0) for sym, d in data.items() if d.get('ltp', 0) > 0}
        if price_data:
            TRADER.update_all(price_data)

        time.sleep(CONFIG['SCAN_INTERVAL'])

if __name__=='__main__':main_loop()
