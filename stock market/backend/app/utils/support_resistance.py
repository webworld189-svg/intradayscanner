"""
Support and Resistance Analysis
Calculates support/resistance levels and breakout/breakdown probabilities
"""

from typing import Dict, List, Tuple, Optional
import numpy as np


class SupportResistanceAnalyzer:
    def __init__(self):
        pass
    
    def calculate_support_resistance(self, prices: List[float], volumes: Optional[List[float]] = None) -> Dict:
        """
        Calculate support and resistance levels using:
        - Pivot points (high/low)
        - Volume profile
        - Moving averages
        - Fibonacci levels
        """
        if len(prices) < 20:
            return {}
        
        prices_array = np.array(prices)
        
        # 1. Pivot Points (Local Highs and Lows)
        resistance_levels = self._find_resistance_levels(prices_array)
        support_levels = self._find_support_levels(prices_array)
        
        # 2. Volume Profile (if volumes available)
        if volumes and len(volumes) == len(prices):
            volume_resistance, volume_support = self._volume_profile_levels(prices_array, np.array(volumes))
            resistance_levels.extend(volume_resistance)
            support_levels.extend(volume_support)
        
        # 3. Moving Averages as Support/Resistance
        ma_levels = self._moving_average_levels(prices_array)
        
        # 4. Fibonacci Retracement Levels
        fib_levels = self._fibonacci_levels(prices_array)
        
        # Get current price
        current_price = prices[-1]
        
        # Find nearest support and resistance
        nearest_support = self._find_nearest_level(current_price, support_levels, 'below')
        nearest_resistance = self._find_nearest_level(current_price, resistance_levels, 'above')
        
        # Strong support/resistance (multiple touches)
        strong_support = self._find_strong_levels(support_levels, prices_array, 'support')
        strong_resistance = self._find_strong_levels(resistance_levels, prices_array, 'resistance')
        
        return {
            "current_price": current_price,
            "nearest_support": nearest_support,
            "nearest_resistance": nearest_resistance,
            "strong_support_levels": strong_support[:3],  # Top 3
            "strong_resistance_levels": strong_resistance[:3],  # Top 3
            "all_support_levels": sorted(list(set(support_levels)), reverse=True)[:5],
            "all_resistance_levels": sorted(list(set(resistance_levels)))[:5],
            "fibonacci_levels": fib_levels,
            "ma_levels": ma_levels
        }
    
    def _find_resistance_levels(self, prices: np.ndarray, window: int = 5) -> List[float]:
        """Find local resistance levels (local highs)"""
        resistance_levels = []
        
        for i in range(window, len(prices) - window):
            # Check if it's a local maximum
            if prices[i] == np.max(prices[i-window:i+window+1]):
                # Check if it's significant (not too close to other levels)
                level = float(prices[i])
                if not any(abs(level - r) < level * 0.01 for r in resistance_levels):
                    resistance_levels.append(level)
        
        return resistance_levels
    
    def _find_support_levels(self, prices: np.ndarray, window: int = 5) -> List[float]:
        """Find local support levels (local lows)"""
        support_levels = []
        
        for i in range(window, len(prices) - window):
            # Check if it's a local minimum
            if prices[i] == np.min(prices[i-window:i+window+1]):
                # Check if it's significant
                level = float(prices[i])
                if not any(abs(level - s) < level * 0.01 for s in support_levels):
                    support_levels.append(level)
        
        return support_levels
    
    def _volume_profile_levels(self, prices: np.ndarray, volumes: np.ndarray) -> Tuple[List[float], List[float]]:
        """Find support/resistance based on volume profile"""
        # Price ranges with high volume are significant
        price_ranges = np.linspace(prices.min(), prices.max(), 20)
        volume_profile = []
        
        for i in range(len(price_ranges) - 1):
            mask = (prices >= price_ranges[i]) & (prices < price_ranges[i+1])
            volume_sum = np.sum(volumes[mask])
            volume_profile.append((price_ranges[i], volume_sum))
        
        # Sort by volume
        volume_profile.sort(key=lambda x: x[1], reverse=True)
        
        # Top volume areas as support/resistance
        high_volume_levels = [v[0] for v in volume_profile[:5]]
        
        current_price = prices[-1]
        resistance = [v for v in high_volume_levels if v > current_price]
        support = [v for v in high_volume_levels if v < current_price]
        
        return resistance, support
    
    def _moving_average_levels(self, prices: np.ndarray) -> Dict:
        """Calculate moving averages as support/resistance"""
        sma_20 = np.mean(prices[-20:]) if len(prices) >= 20 else None
        sma_50 = np.mean(prices[-50:]) if len(prices) >= 50 else None
        sma_200 = np.mean(prices[-200:]) if len(prices) >= 200 else None
        
        return {
            "sma_20": float(sma_20) if sma_20 else None,
            "sma_50": float(sma_50) if sma_50 else None,
            "sma_200": float(sma_200) if sma_200 else None
        }
    
    def _fibonacci_levels(self, prices: np.ndarray) -> Dict:
        """Calculate Fibonacci retracement levels"""
        high = float(np.max(prices))
        low = float(np.min(prices))
        diff = high - low
        
        fib_levels = {
            "0%": high,
            "23.6%": high - (diff * 0.236),
            "38.2%": high - (diff * 0.382),
            "50%": high - (diff * 0.5),
            "61.8%": high - (diff * 0.618),
            "78.6%": high - (diff * 0.786),
            "100%": low
        }
        
        return fib_levels
    
    def _find_nearest_level(self, price: float, levels: List[float], direction: str) -> Optional[float]:
        """Find nearest support or resistance level"""
        if not levels:
            return None
        
        if direction == 'above':
            above_levels = [l for l in levels if l > price]
            return min(above_levels) if above_levels else None
        else:
            below_levels = [l for l in levels if l < price]
            return max(below_levels) if below_levels else None
    
    def _find_strong_levels(self, levels: List[float], prices: np.ndarray, level_type: str) -> List[float]:
        """Find levels that have been tested multiple times (stronger)"""
        level_strength = {}
        tolerance = 0.02  # 2% tolerance
        
        for level in levels:
            count = 0
            for price in prices:
                if abs(price - level) / level < tolerance:
                    count += 1
            level_strength[level] = count
        
        # Sort by strength (number of touches)
        sorted_levels = sorted(level_strength.items(), key=lambda x: x[1], reverse=True)
        return [level[0] for level in sorted_levels]
    
    def calculate_breakout_probability(
        self,
        current_price: float,
        support_resistance_data: Dict,
        volume_ratio: float = 1.0,
        trend: str = "neutral",
        rsi: float = 50
    ) -> Dict:
        """
        Calculate probability of breakout (above resistance) or breakdown (below support)
        
        Factors:
        - Distance to support/resistance
        - Volume
        - Trend strength
        - RSI
        - Momentum
        """
        nearest_resistance = support_resistance_data.get('nearest_resistance')
        nearest_support = support_resistance_data.get('nearest_support')
        
        breakout_prob = 0.0
        breakdown_prob = 0.0
        
        # Calculate distance percentages
        if nearest_resistance:
            distance_to_resistance = ((nearest_resistance - current_price) / current_price) * 100
        else:
            distance_to_resistance = 10  # Default if no resistance found
        
        if nearest_support:
            distance_to_support = ((current_price - nearest_support) / current_price) * 100
        else:
            distance_to_support = 10  # Default if no support found
        
        # Breakout Probability (going above resistance)
        if nearest_resistance:
            # Closer to resistance = higher probability
            if distance_to_resistance < 2:  # Within 2%
                breakout_prob += 40
            elif distance_to_resistance < 5:  # Within 5%
                breakout_prob += 25
            else:
                breakout_prob += 10
            
            # Volume factor
            if volume_ratio > 1.5:  # High volume
                breakout_prob += 20
            elif volume_ratio > 1.2:
                breakout_prob += 10
            
            # Trend factor
            if trend == "uptrend":
                breakout_prob += 20
            elif trend == "downtrend":
                breakout_prob -= 10
            
            # RSI factor
            if 50 < rsi < 70:  # Bullish but not overbought
                breakout_prob += 10
            elif rsi > 70:  # Overbought
                breakout_prob -= 15
        
        # Breakdown Probability (going below support)
        if nearest_support:
            # Closer to support = higher breakdown risk
            if distance_to_support < 2:  # Within 2%
                breakdown_prob += 40
            elif distance_to_support < 5:  # Within 5%
                breakdown_prob += 25
            else:
                breakdown_prob += 10
            
            # Volume factor
            if volume_ratio > 1.5:  # High volume
                breakdown_prob += 20
            elif volume_ratio > 1.2:
                breakdown_prob += 10
            
            # Trend factor
            if trend == "downtrend":
                breakdown_prob += 20
            elif trend == "uptrend":
                breakdown_prob -= 10
            
            # RSI factor
            if 30 < rsi < 50:  # Bearish but not oversold
                breakdown_prob += 10
            elif rsi < 30:  # Oversold
                breakdown_prob -= 15
        
        # Normalize probabilities (0-100%)
        breakout_prob = max(0, min(100, breakout_prob))
        breakdown_prob = max(0, min(100, breakdown_prob))
        
        # Remaining probability for sideways movement
        sideways_prob = 100 - max(breakout_prob, breakdown_prob)
        
        return {
            "breakout_probability": round(breakout_prob, 1),
            "breakdown_probability": round(breakdown_prob, 1),
            "sideways_probability": round(sideways_prob, 1),
            "nearest_resistance": nearest_resistance,
            "nearest_support": nearest_support,
            "distance_to_resistance_pct": round(distance_to_resistance, 2) if nearest_resistance else None,
            "distance_to_support_pct": round(distance_to_support, 2) if nearest_support else None,
            "recommendation": self._get_recommendation(breakout_prob, breakdown_prob, sideways_prob)
        }
    
    def _get_recommendation(self, breakout: float, breakdown: float, sideways: float) -> str:
        """Get trading recommendation based on probabilities"""
        max_prob = max(breakout, breakdown, sideways)
        
        if max_prob == breakout and breakout > 50:
            return "Strong Breakout Potential - Consider Long Position"
        elif max_prob == breakdown and breakdown > 50:
            return "Strong Breakdown Risk - Consider Short/Exit"
        elif max_prob == sideways and sideways > 60:
            return "Sideways Movement Expected - Range Trading"
        elif breakout > breakdown:
            return "Moderate Breakout Potential - Watch Resistance"
        elif breakdown > breakout:
            return "Moderate Breakdown Risk - Watch Support"
        else:
            return "Neutral - Wait for Clear Direction"

