const axios = require('axios');
const dataSources = require('../../config/dataSources');

/**
 * News Adapter
 * Fetches news sentiment from Google News RSS
 */
class NewsAdapter {
  constructor() {
    this.positiveKeywords = ['profit', 'growth', 'gain', 'up', 'rise', 'surge', 'beat', 'exceed', 'upgrade', 'buy', 'positive', 'strong', 'record', 'high'];
    this.negativeKeywords = ['loss', 'fall', 'down', 'decline', 'drop', 'miss', 'downgrade', 'sell', 'warning', 'concern', 'negative', 'weak', 'low', 'crash'];
    this.cache = new Map();
    this.cacheTTL = 300000; // 5 minutes
  }

  /**
   * Get news sentiment for a symbol
   */
  async getNewsSentiment(symbol) {
    try {
      // Check cache
      const cacheKey = `news_${symbol}`;
      const cached = this.cache.get(cacheKey);
      if (cached && (Date.now() - cached.timestamp) < this.cacheTTL) {
        return cached.data;
      }

      // Build Google News RSS query
      const query = encodeURIComponent(`${symbol} stock India`);
      const rssUrl = `${dataSources.news.googleRssBase}?q=${query}&hl=en-IN&gl=IN&ceid=IN:en`;

      let headlines = [];
      let sentiment = 'neutral';

      try {
        // Fetch RSS feed
        const response = await axios.get(rssUrl, {
          timeout: 5000,
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
          }
        });

        // Parse RSS XML (simple extraction)
        const xmlText = response.data;
        const titleMatches = xmlText.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>/g) || [];
        headlines = titleMatches
          .slice(0, 10) // First 10 headlines
          .map(match => match.replace(/<title><!\[CDATA\[(.*?)\]\]><\/title>/, '$1'))
          .filter(title => title && !title.includes('Google News'));

        // Analyze sentiment
        sentiment = this.analyzeSentiment(headlines.join(' '));

      } catch (error) {
        console.warn(`[NewsAdapter] Could not fetch RSS for ${symbol}, using price-based heuristic:`, error.message);
        
        // Fallback: Use price movement as proxy
        sentiment = await this.getSentimentFromPrice(symbol);
      }

      const result = {
        sentiment: sentiment,
        headlines: headlines
      };

      // Cache it
      this.cache.set(cacheKey, {
        data: result,
        timestamp: Date.now()
      });

      return result;

    } catch (error) {
      console.error(`[NewsAdapter] Error getting news for ${symbol}:`, error.message);
      return {
        sentiment: null,
        headlines: []
      };
    }
  }

  /**
   * Analyze sentiment from text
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

  /**
   * Fallback: Get sentiment from price movement
   */
  async getSentimentFromPrice(symbol) {
    try {
      const dhanQuoteService = require('../dhanQuoteService');
      const quote = await dhanQuoteService.getQuoteBySymbol(symbol);
      
      if (quote && quote.change_percent) {
        if (quote.change_percent > 3) return 'positive';
        if (quote.change_percent < -3) return 'negative';
      }
    } catch (error) {
      // Ignore
    }
    
    return 'neutral';
  }
}

module.exports = new NewsAdapter();

