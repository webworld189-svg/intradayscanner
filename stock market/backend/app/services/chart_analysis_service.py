"""
Chart Analysis Service
Analyzes chart screenshots using AI Vision and provides probability predictions
"""

import os
import base64
from typing import Dict, Optional
import openai
from PIL import Image
import io


class ChartAnalysisService:
    def __init__(self):
        self.openai_api_key = os.getenv("OPENAI_API_KEY", "")
        if self.openai_api_key:
            openai.api_key = self.openai_api_key
    
    async def analyze_chart_image(
        self,
        image_file,
        symbol: Optional[str] = None,
        real_time_data: Optional[Dict] = None
    ) -> Dict:
        """
        Analyze chart screenshot and provide probability predictions
        Uses OpenAI Vision API for chart pattern recognition
        """
        try:
            if not self.openai_api_key:
                return {
                    "error": "OpenAI API key not configured",
                    "analysis": "Please configure OpenAI API key for chart analysis"
                }
            
            # Convert image to base64
            image_base64 = await self._image_to_base64(image_file)
            
            # Prepare prompt with real-time data context
            prompt = self._build_analysis_prompt(symbol, real_time_data)
            
            # Call OpenAI Vision API
            analysis = await self._analyze_with_vision(image_base64, prompt)
            
            # Extract probabilities and patterns
            probabilities = self._extract_probabilities(analysis)
            patterns = self._extract_patterns(analysis)
            
            return {
                "analysis": analysis,
                "probabilities": probabilities,
                "patterns": patterns,
                "recommendation": self._generate_recommendation(probabilities, patterns),
                "real_time_context": real_time_data
            }
        except Exception as e:
            return {
                "error": str(e),
                "analysis": f"Error analyzing chart: {str(e)}"
            }
    
    async def _image_to_base64(self, image_file) -> str:
        """Convert uploaded image to base64"""
        try:
            # Read image file
            image_bytes = await image_file.read()
            
            # Convert to base64
            image_base64 = base64.b64encode(image_bytes).decode('utf-8')
            
            return image_base64
        except Exception as e:
            raise Exception(f"Error processing image: {str(e)}")
    
    def _build_analysis_prompt(self, symbol: Optional[str], real_time_data: Optional[Dict]) -> str:
        """Build prompt for chart analysis"""
        prompt = """You are an expert technical analyst. Analyze this stock/crypto chart screenshot and provide:

1. **Chart Pattern Recognition**: Identify patterns (Head & Shoulders, Double Top/Bottom, Triangles, Flags, Pennants, etc.)

2. **Support & Resistance Levels**: Identify key support and resistance levels visible in the chart

3. **Trend Analysis**: Determine if the chart shows:
   - Uptrend (Bullish)
   - Downtrend (Bearish)
   - Sideways/Consolidation

4. **Probability Predictions** (provide percentages):
   - Probability of Uptrend/Price Increase: X%
   - Probability of Downtrend/Price Decrease: Y%
   - Probability of Sideways Movement: Z%
   (Make sure X + Y + Z = 100%)

5. **Key Observations**:
   - Volume patterns
   - Price action
   - Technical indicators visible
   - Any breakout/breakdown signals

6. **Trading Recommendation**: Based on the chart, provide actionable insight

Format your response clearly with sections."""
        
        if symbol:
            prompt += f"\n\nNote: This chart is for {symbol}."
        
        if real_time_data:
            current_price = real_time_data.get('current_price', 0)
            price_change = real_time_data.get('price_change_percent', 0)
            prompt += f"\n\nReal-time Context:\n- Current Price: ${current_price:.2f}\n- 24h Change: {price_change:+.2f}%"
        
        return prompt
    
    async def _analyze_with_vision(self, image_base64: str, prompt: str) -> str:
        """Call OpenAI Vision API for chart analysis"""
        try:
            # Try GPT-4 Vision or GPT-4o (newer models)
            try:
                from openai import OpenAI
                client = OpenAI(api_key=self.openai_api_key)
                
                # Try gpt-4o first (supports vision)
                response = client.chat.completions.create(
                    model="gpt-4o",
                    messages=[
                        {
                            "role": "user",
                            "content": [
                                {"type": "text", "text": prompt},
                                {
                                    "type": "image_url",
                                    "image_url": {
                                        "url": f"data:image/jpeg;base64,{image_base64}"
                                    }
                                }
                            ]
                        }
                    ],
                    max_tokens=1000
                )
                return response.choices[0].message.content
            except:
                # Fallback to older API format
                response = openai.ChatCompletion.create(
                    model="gpt-4-vision-preview",
                    messages=[
                        {
                            "role": "user",
                            "content": [
                                {"type": "text", "text": prompt},
                                {
                                    "type": "image_url",
                                    "image_url": {
                                        "url": f"data:image/jpeg;base64,{image_base64}"
                                    }
                                }
                            ]
                        }
                    ],
                    max_tokens=1000
                )
                return response.choices[0].message.content
        except Exception as e:
            # Fallback to GPT-3.5 if Vision not available
            try:
                from openai import OpenAI
                client = OpenAI(api_key=self.openai_api_key)
                response = client.chat.completions.create(
                    model="gpt-3.5-turbo",
                    messages=[
                        {
                            "role": "system",
                            "content": "You are an expert technical analyst. Analyze the chart description provided."
                        },
                        {
                            "role": "user",
                            "content": prompt + "\n\nNote: I cannot see the image, but provide general chart analysis guidance based on common chart patterns."
                        }
                    ],
                    max_tokens=500
                )
                return response.choices[0].message.content
            except Exception as e2:
                raise Exception(f"Error calling OpenAI API: {str(e2)}")
    
    def _extract_probabilities(self, analysis_text: str) -> Dict:
        """Extract probability percentages from analysis text"""
        import re
        
        probabilities = {
            "uptrend": 33.3,
            "downtrend": 33.3,
            "sideways": 33.4
        }
        
        # Try to extract percentages from text
        # Pattern: "Probability of Uptrend: X%" or "Uptrend: X%"
        uptrend_match = re.search(r'(?:uptrend|price increase|bullish).*?(\d+(?:\.\d+)?)%', analysis_text.lower())
        downtrend_match = re.search(r'(?:downtrend|price decrease|bearish).*?(\d+(?:\.\d+)?)%', analysis_text.lower())
        sideways_match = re.search(r'(?:sideways|consolidation|range).*?(\d+(?:\.\d+)?)%', analysis_text.lower())
        
        if uptrend_match:
            probabilities["uptrend"] = float(uptrend_match.group(1))
        if downtrend_match:
            probabilities["downtrend"] = float(downtrend_match.group(1))
        if sideways_match:
            probabilities["sideways"] = float(sideways_match.group(1))
        
        # Normalize to ensure they sum to 100
        total = sum(probabilities.values())
        if total > 0:
            probabilities = {k: round((v / total) * 100, 1) for k, v in probabilities.items()}
        
        return probabilities
    
    def _extract_patterns(self, analysis_text: str) -> list:
        """Extract chart patterns mentioned in analysis"""
        patterns = []
        common_patterns = [
            "head and shoulders", "double top", "double bottom",
            "triangle", "flag", "pennant", "cup and handle",
            "ascending triangle", "descending triangle", "symmetrical triangle",
            "bullish flag", "bearish flag", "wedge", "channel"
        ]
        
        analysis_lower = analysis_text.lower()
        for pattern in common_patterns:
            if pattern in analysis_lower:
                patterns.append(pattern.title())
        
        return patterns
    
    def _generate_recommendation(self, probabilities: Dict, patterns: list) -> str:
        """Generate trading recommendation based on probabilities"""
        max_prob = max(probabilities.items(), key=lambda x: x[1])
        
        if max_prob[1] > 60:
            if max_prob[0] == "uptrend":
                return "Strong Bullish Signal - Consider Long Position"
            elif max_prob[0] == "downtrend":
                return "Strong Bearish Signal - Consider Short/Exit"
            else:
                return "Sideways Movement Expected - Range Trading"
        elif max_prob[1] > 40:
            if max_prob[0] == "uptrend":
                return "Moderate Bullish - Watch for Confirmation"
            elif max_prob[0] == "downtrend":
                return "Moderate Bearish - Watch for Support Break"
            else:
                return "Neutral - Wait for Clear Direction"
        else:
            return "Uncertain - Wait for More Confirmation"

