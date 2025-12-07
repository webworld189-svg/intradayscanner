const axios = require('axios');

/**
 * News Service
 * Fetches news sentiment for stocks
 */
class NewsService {
  constructor() {
    this.cache = new Map();
    this.cacheTTL = 300000; // 5 minutes
  }

  /**
   * Get news sentiment for a stock
   */
  async getNewsSentiment(symbol) {
    try {
      // Check cache
      const cacheKey = `news_${symbol}`;
      const cached = this.cache.get(cacheKey);
      if (cached && (Date.now() - cached.timestamp) < this.cacheTTL) {
        return cached.data;
      }

      // Try multiple news sources
      const sentiment = await this.fetchFromMultipleSources(symbol);

      // Cache it
      this.cache.set(cacheKey, {
        data: sentiment,
        timestamp: Date.now()
      });

      return sentiment;

    } catch (error) {
      console.error(`[NewsService] Error getting news for ${symbol}:`, error);
      return 'neutral';
    }
  }

  /**
   * Fetch from multiple sources
   */
  async fetchFromMultipleSources(symbol) {
    // Method 1: Check if symbol has recent positive/negative keywords
    const positiveKeywords = ['profit', 'growth', 'gain', 'up', 'rise', 'surge', 'beat', 'exceed', 'upgrade', 'buy'];
    const negativeKeywords = ['loss', 'fall', 'down', 'decline', 'drop', 'miss', 'downgrade', 'sell', 'warning', 'concern'];

    // For now, use a simple heuristic based on price movement
    // In production, integrate with NewsAPI, Google News, or financial news APIs
    try {
      // Try to get recent price movement as proxy
      const quote = await require('./dhanQuoteService').getQuoteBySymbol(symbol);
      if (quote) {
        const changePercent = quote.change_percent || 0;
        
        // Strong positive movement might indicate positive news
        if (changePercent > 3) {
          return 'positive';
        }
        // Strong negative movement might indicate negative news
        if (changePercent < -3) {
          return 'negative';
        }
      }
    } catch (error) {
      // Ignore errors
    }

    // Default to neutral
    return 'neutral';
  }

  /**
   * Analyze text for sentiment (simple keyword-based)
   */
  analyzeSentiment(text) {
    if (!text) return 'neutral';

    const lowerText = text.toLowerCase();
    const positiveCount = this.positiveKeywords.filter(kw => lowerText.includes(kw)).length;
    const negativeCount = this.negativeKeywords.filter(kw => lowerText.includes(kw)).length;

    if (positiveCount > negativeCount + 1) return 'positive';
    if (negativeCount > positiveCount + 1) return 'negative';
    return 'neutral';
  }
}

module.exports = new NewsService();

