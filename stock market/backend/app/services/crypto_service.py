"""
Cryptocurrency Data Service
Fetches data from CoinGecko and Binance APIs
"""

import requests
from typing import Dict, Optional
from datetime import datetime, timedelta
import yfinance as yf


class CryptoService:
    def __init__(self):
        self.coingecko_base = "https://api.coingecko.com/api/v3"
        self.binance_base = "https://api.binance.com/api/v3"
        self.binance_ws_base = "wss://stream.binance.com:9443/ws"
    
    async def get_crypto_data(self, symbol: str) -> Dict:
        """
        Get comprehensive cryptocurrency data
        Tries multiple sources for reliability
        """
        try:
            # Try Binance first (real-time, free)
            binance_data = await self._get_binance_data(symbol)
            if binance_data:
                # Enhance with CoinGecko data if available
                coingecko_data = await self._get_coingecko_data(symbol)
                if coingecko_data:
                    # Merge data (Binance for price, CoinGecko for metadata)
                    binance_data.update({
                        "market_cap": coingecko_data.get('market_cap', 0),
                        "circulating_supply": coingecko_data.get('circulating_supply', 0),
                        "ath": coingecko_data.get('ath', 0),
                        "atl": coingecko_data.get('atl', 0)
                    })
                return binance_data
            
            # Fallback to CoinGecko
            data = await self._get_coingecko_data(symbol)
            if not data:
                # Final fallback to yfinance
                data = await self._get_yfinance_crypto_data(symbol)
            return data
        except Exception as e:
            raise Exception(f"Error fetching crypto data: {str(e)}")
    
    async def _get_binance_data(self, symbol: str) -> Optional[Dict]:
        """Get real-time crypto data from Binance API (Free)"""
        try:
            # Binance uses format: BTCUSDT, ETHUSDT, etc.
            symbol_map = {
                'BTC': 'BTCUSDT',
                'ETH': 'ETHUSDT',
                'BNB': 'BNBUSDT',
                'ADA': 'ADAUSDT',
                'SOL': 'SOLUSDT',
                'XRP': 'XRPUSDT',
                'DOGE': 'DOGEUSDT',
                'DOT': 'DOTUSDT',
                'MATIC': 'MATICUSDT',
                'LINK': 'LINKUSDT',
                'AVAX': 'AVAXUSDT',
                'UNI': 'UNIUSDT',
                'ATOM': 'ATOMUSDT',
                'ETC': 'ETCUSDT',
                'LTC': 'LTCUSDT'
            }
            
            trading_pair = symbol_map.get(symbol.upper(), f"{symbol.upper()}USDT")
            
            # Get 24hr ticker price
            url = f"{self.binance_base}/ticker/24hr"
            params = {"symbol": trading_pair}
            
            response = requests.get(url, params=params, timeout=5)
            
            if response.status_code != 200:
                return None
            
            data = response.json()
            
            # Get current price
            current_price = float(data.get('lastPrice', 0))
            open_price = float(data.get('openPrice', 0))
            high = float(data.get('highPrice', 0))
            low = float(data.get('lowPrice', 0))
            volume = float(data.get('volume', 0))
            price_change = float(data.get('priceChange', 0))
            price_change_percent = float(data.get('priceChangePercent', 0))
            
            # Get historical data for chart (last 365 days)
            klines_url = f"{self.binance_base}/klines"
            klines_params = {
                "symbol": trading_pair,
                "interval": "1d",
                "limit": 365
            }
            klines_response = requests.get(klines_url, params=klines_params, timeout=5)
            
            prices = []
            volumes = []
            dates = []
            
            if klines_response.status_code == 200:
                klines_data = klines_response.json()
                for kline in klines_data:
                    prices.append(float(kline[4]))  # Close price
                    volumes.append(float(kline[5]))  # Volume
                    dates.append(datetime.fromtimestamp(kline[0] / 1000).strftime('%Y-%m-%d'))
            
            return {
                "symbol": symbol.upper(),
                "name": symbol.upper(),
                "current_price": current_price,
                "price_change_24h": price_change,
                "price_change_percent": price_change_percent,
                "open": open_price,
                "high": high,
                "low": low,
                "volume_24h": volume,
                "chart_data": {
                    "dates": dates,
                    "prices": prices,
                    "volumes": volumes
                },
                "realtime": True,
                "market": "CRYPTO",
                "source": "binance"
            }
        except Exception as e:
            return None
    
    async def _get_coingecko_data(self, symbol: str) -> Dict:
        """Get data from CoinGecko API"""
        try:
            # Map common symbols to CoinGecko IDs
            symbol_map = {
                'BTC': 'bitcoin',
                'ETH': 'ethereum',
                'BNB': 'binancecoin',
                'ADA': 'cardano',
                'SOL': 'solana',
                'XRP': 'ripple',
                'DOGE': 'dogecoin',
                'DOT': 'polkadot',
                'MATIC': 'matic-network',
                'LINK': 'chainlink',
                'AVAX': 'avalanche-2',
                'UNI': 'uniswap',
                'ATOM': 'cosmos',
                'ETC': 'ethereum-classic',
                'LTC': 'litecoin'
            }
            
            coin_id = symbol_map.get(symbol.upper(), symbol.lower())
            
            # Get current data
            url = f"{self.coingecko_base}/coins/{coin_id}"
            params = {
                "localization": "false",
                "tickers": "false",
                "market_data": "true",
                "community_data": "false",
                "developer_data": "false",
                "sparkline": "false"
            }
            
            response = requests.get(url, params=params, timeout=10)
            
            if response.status_code == 404:
                return None
            
            data = response.json()
            market_data = data.get('market_data', {})
            
            # Get historical data (sparkline for chart)
            hist_url = f"{self.coingecko_base}/coins/{coin_id}/market_chart"
            hist_params = {
                "vs_currency": "usd",
                "days": "365",
                "interval": "daily"
            }
            hist_response = requests.get(hist_url, params=hist_params, timeout=10)
            hist_data = hist_response.json() if hist_response.status_code == 200 else {}
            
            prices = [point[1] for point in hist_data.get('prices', [])]
            volumes = [point[1] for point in hist_data.get('total_volumes', [])]
            dates = [datetime.fromtimestamp(point[0]/1000).strftime('%Y-%m-%d') 
                    for point in hist_data.get('prices', [])]
            
            current_price = market_data.get('current_price', {}).get('usd', 0)
            price_24h_ago = market_data.get('price_change_percentage_24h', 0)
            
            return {
                "symbol": symbol.upper(),
                "name": data.get('name', symbol),
                "current_price": current_price,
                "price_change_24h": price_24h_ago,
                "price_change_percent": price_24h_ago,
                "market_cap": market_data.get('market_cap', {}).get('usd', 0),
                "volume_24h": market_data.get('total_volume', {}).get('usd', 0),
                "circulating_supply": market_data.get('circulating_supply', 0),
                "total_supply": market_data.get('total_supply', 0),
                "ath": market_data.get('ath', {}).get('usd', 0),
                "atl": market_data.get('atl', {}).get('usd', 0),
                "chart_data": {
                    "dates": dates,
                    "prices": prices,
                    "volumes": volumes
                },
                "market": "CRYPTO"
            }
        except Exception as e:
            return None
    
    async def _get_yfinance_crypto_data(self, symbol: str) -> Dict:
        """Fallback: Get crypto data from yfinance"""
        try:
            # yfinance uses format like BTC-USD
            ticker_symbol = f"{symbol.upper()}-USD"
            ticker = yf.Ticker(ticker_symbol)
            info = ticker.info
            hist = ticker.history(period="1y")
            
            if hist.empty:
                raise Exception("No data found")
            
            current_price = hist['Close'].iloc[-1]
            prices = hist['Close'].tolist()
            volumes = hist['Volume'].tolist()
            dates = hist.index.strftime('%Y-%m-%d').tolist()
            
            price_change = prices[-1] - prices[-2] if len(prices) > 1 else 0
            price_change_percent = (price_change / prices[-2] * 100) if len(prices) > 1 and prices[-2] != 0 else 0
            
            return {
                "symbol": symbol.upper(),
                "name": info.get('longName', symbol),
                "current_price": float(current_price),
                "price_change": price_change,
                "price_change_percent": price_change_percent,
                "volume_24h": int(hist['Volume'].iloc[-1]) if not hist['Volume'].empty else 0,
                "chart_data": {
                    "dates": dates,
                    "prices": prices,
                    "volumes": volumes
                },
                "market": "CRYPTO"
            }
        except Exception as e:
            raise Exception(f"Error fetching from yfinance: {str(e)}")
    
    async def get_crypto_list(self) -> list:
        """Get list of top cryptocurrencies"""
        try:
            url = f"{self.coingecko_base}/coins/markets"
            params = {
                "vs_currency": "usd",
                "order": "market_cap_desc",
                "per_page": "100",
                "page": "1",
                "sparkline": "false"
            }
            response = requests.get(url, params=params, timeout=10)
            data = response.json()
            
            return [
                {
                    "symbol": coin.get('symbol', '').upper(),
                    "name": coin.get('name', ''),
                    "price": coin.get('current_price', 0),
                    "market_cap": coin.get('market_cap', 0)
                }
                for coin in data
            ]
        except Exception as e:
            return []

