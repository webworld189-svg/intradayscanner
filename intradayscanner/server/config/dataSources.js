/**
 * Data Sources Configuration
 * Centralized configuration for all external data sources
 */
module.exports = {
  dhan: {
    baseUrl: process.env.DHAN_API_BASE_URL || 'https://api.dhan.co/v2',
    apiKey: process.env.DHAN_API_KEY || '',
    accessToken: process.env.DHAN_ACCESS_TOKEN || '',
    clientId: process.env.DHAN_CLIENT_ID || ''
  },
  nse: {
    baseUrl: 'https://www.nseindia.com',
    // NSE APIs may require cookies/session handling
  },
  news: {
    googleRssBase: 'https://news.google.com/rss/search',
    // Future: external news API keys if needed
  }
};

