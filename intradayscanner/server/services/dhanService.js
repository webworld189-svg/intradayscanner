const axios = require('axios');
const nodeCron = require('node-cron');
const WebSocket = require('ws');
const indexConfig = require('../config/indices');

class DhanService {
  constructor() {
    this.apiKey = process.env.DHAN_API_KEY;
    this.secretKey = process.env.DHAN_SECRET_KEY;
    this.clientId = process.env.DHAN_CLIENT_ID;
    this.accessToken = process.env.DHAN_ACCESS_TOKEN;
    // Dhan API v2 base URL - try different formats
    this.baseURL = 'https://api.dhan.co/v2'; // Dhan API v2 base URL
    this.baseURLAlt = 'https://api.dhan.co'; // Alternative without /v2
    this.wsURL = 'wss://api-feed.dhan.co';
    this.isConnected = false;
    this.ws = null;
    this.broadcastCallback = null;
    this.tokenExpiry = null;
    this.cache = new Map();
    this.cacheTTL = 5000; // 5 seconds cache
    this.fallbackInterval = null;
  }

  getStatus() {
    return {
      connected: this.isConnected,
      hasToken: !!this.accessToken,
      tokenExpiry: this.tokenExpiry,
      usingFallback: !this.isConfigured(),
      marketStatus: this.getMarketStatus()
    };
  }

  // Check if Indian stock market is open
  getMarketStatus() {
    const now = new Date();
    const ist = new Date(now.toLocaleString("en-US", {timeZone: "Asia/Kolkata"}));
    const day = ist.getDay(); // 0 = Sunday, 6 = Saturday
    const hours = ist.getHours();
    const minutes = ist.getMinutes();
    const time = hours * 60 + minutes; // Time in minutes
    
    // Market is closed on weekends
    if (day === 0 || day === 6) {
      return { isOpen: false, reason: 'Weekend' };
    }
    
    // Market hours: 9:15 AM to 3:30 PM IST (915 to 2130 minutes)
    const marketOpen = 9 * 60 + 15; // 9:15 AM
    const marketClose = 15 * 60 + 30; // 3:30 PM
    
    if (time >= marketOpen && time <= marketClose) {
      return { isOpen: true, reason: 'Market Open' };
    } else {
      return { isOpen: false, reason: time < marketOpen ? 'Pre-Market' : 'Post-Market' };
    }
  }

  isConfigured() {
    return !!(this.apiKey && this.accessToken && this.clientId);
  }

  useFallback(message) {
    if (!this.isConfigured() && message) {
      console.warn(`[DhanService] ${message} – falling back to sample data`);
    }
    return !this.isConfigured();
  }

  async initialize() {
    if (!this.isConfigured()) {
      console.warn('Dhan API credentials missing – running in fallback/demo mode.');
      this.startFallbackStream();
      return;
    }

    // Refresh token every 30 minutes
    this.scheduleTokenRefresh();
    
    // Start WebSocket connection with access token
    console.log('Initializing Dhan WebSocket with access token...');
    this.connectWebSocket();
  }

  scheduleTokenRefresh() {
    // Refresh token every 30 minutes
    setInterval(async () => {
      await this.refreshToken();
    }, 30 * 60 * 1000);
  }

  async refreshToken() {
    try {
      // Dhan token refresh endpoint
      const response = await axios.post(`${this.baseURL}/oauth2/refresh`, {
        api_key: this.apiKey,
        access_token: this.accessToken
      });

      if (response.data && response.data.access_token) {
        this.accessToken = response.data.access_token;
        this.tokenExpiry = new Date(Date.now() + 30 * 60 * 1000);
        console.log('Token refreshed successfully');
      }
    } catch (error) {
      console.error('Token refresh error:', error.message);
    }
  }

  async makeRequest(endpoint, method = 'GET', data = null) {
          // Try multiple endpoint formats
          const endpoints = this.getEndpointVariants(endpoint);
          
          for (const url of endpoints) {
            try {
              const config = {
                method,
                url,
                headers: {
                  'access-token': this.accessToken,
                  'client-id': this.clientId, // Required header as per Dhan API docs
                  'Content-Type': 'application/json',
                  'Accept': 'application/json'
                },
                timeout: 15000
              };

              // For POST/PUT, send data in body
              if (data && (method === 'POST' || method === 'PUT')) {
                config.data = data;
              }
              // For GET/DELETE, send as query parameters
              else if (data && (method === 'GET' || method === 'DELETE')) {
                config.params = data;
              }

              console.log(`Trying: ${method} ${url}`);
              if (data && (method === 'POST' || method === 'PUT')) {
                console.log(`Request body:`, JSON.stringify(data).substring(0, 200));
              }
              const response = await axios(config);
              console.log(`✅ Success: ${url} - Status: ${response.status}`);
              return response.data;
            } catch (error) {
              const status = error.response?.status;
              const errorData = error.response?.data;
              
              if (status === 404) {
                console.warn(`404 for ${url}, trying next variant...`);
                continue; // Try next endpoint variant
              }
              
              // For other errors, log and continue to try alternatives
              if (url === endpoints[endpoints.length - 1]) {
                // Last attempt failed
                console.error(`All endpoint variants failed for ${endpoint}`);
                console.error('Error:', {
                  status,
                  statusText: error.response?.statusText,
                  message: error.message,
                  data: errorData
                });
                throw new Error(`Dhan API Error (${status}): ${errorData?.errorMessage || errorData?.message || error.message}`);
              }
            }
          }
        }

  // Get all possible endpoint variants to try
  getEndpointVariants(endpoint) {
    const variants = [];
    
    // Base URL is confirmed: https://api.dhan.co/v2
    const baseUrl = 'https://api.dhan.co/v2';
    
    // Clean endpoint (remove leading slash)
    let cleanEndpoint = endpoint;
    if (cleanEndpoint.startsWith('/')) {
      cleanEndpoint = cleanEndpoint.substring(1);
    }
    
    // Dhan API v2 endpoints: /marketfeed/ltp, /marketfeed/ohlc, /marketfeed/quote
    // If endpoint already starts with "marketfeed/", use it directly
    if (cleanEndpoint.startsWith('marketfeed/')) {
      // Exact endpoint: /marketfeed/ohlc
      variants.push(`${baseUrl}/${cleanEndpoint}`);
      // Also try without /v2
      variants.push(`https://api.dhan.co/${cleanEndpoint}`);
    } else {
      // If endpoint is just "ohlc", "ltp", or "quote", add marketfeed prefix
      const marketfeedEndpoints = ['ltp', 'ohlc', 'quote'];
      if (marketfeedEndpoints.includes(cleanEndpoint)) {
        variants.push(`${baseUrl}/marketfeed/${cleanEndpoint}`);
        variants.push(`https://api.dhan.co/marketfeed/${cleanEndpoint}`);
      }
      // Also try direct
      variants.push(`${baseUrl}/${cleanEndpoint}`);
      variants.push(`https://api.dhan.co/${cleanEndpoint}`);
    }
    
    // Remove duplicates and return
    return [...new Set(variants)];
  }

  async getCachedOrFetch(key, fetchFn, ttl = this.cacheTTL) {
    const cached = this.cache.get(key);
    if (cached && Date.now() - cached.timestamp < ttl) {
      return cached.data;
    }

    const data = await fetchFn();
    this.cache.set(key, { data, timestamp: Date.now() });
    return data;
  }

  // Get live market quotes - REAL DATA (Dhan API v2)
  // Endpoint: POST /marketfeed/ohlc (OHLC data with LTP)
  async getMarketQuote(symbol) {
    if (this.useFallback()) {
      return this.buildFallbackQuote(symbol);
    }

    return this.getCachedOrFetch(`quote_${symbol}`, async () => {
      // Dhan API v2: Market Quote endpoint
      // POST /marketfeed/ohlc - Get OHLC data
      // Request: {"NSE_EQ": [11536], "NSE_FNO": [49081]}
      // Response: {"data": {"NSE_EQ": {"11536": {"last_price": 4525.55, "ohlc": {...}}}}, "status": "success"}
      try {
        // Get security_id from symbol
        const securityId = await this.getSecurityIdFromSymbol(symbol);
        
        if (!securityId) {
          throw new Error(`Security ID not found for symbol: ${symbol}`);
        }

        // Dhan API v2 Market Quote - POST request format (NO "securities" wrapper)
        // Format: {"NSE_EQ": [security_id]} or {"IDX_I": [security_id]}
        const exchangeSegment = this.getExchangeSegment(symbol);
        const securityIdInt = parseInt(securityId);
        const requestData = {
          [exchangeSegment]: [securityIdInt] // Direct format, no "securities" wrapper
        };

        // Use /marketfeed/ohlc endpoint for OHLC data
        const result = await this.makeRequest('/marketfeed/ohlc', 'POST', requestData);
        
        // Dhan API v2 response format: {"data": {"NSE_EQ": {"11536": {...}}}, "status": "success"}
        if (result && result.data && result.data[exchangeSegment]) {
          const securityIdStr = String(securityId);
          const quoteData = result.data[exchangeSegment][securityIdStr] || result.data[exchangeSegment][securityIdInt];
          
          if (!quoteData) {
            throw new Error(`No quote data found for ${symbol} (security_id: ${securityId})`);
          }

          return {
            data: {
              symbol: symbol,
              security_id: securityId,
              last_price: quoteData.last_price || 0,
              previous_close: quoteData.ohlc?.close || 0,
              open: quoteData.ohlc?.open || 0,
              high: quoteData.ohlc?.high || 0,
              low: quoteData.ohlc?.low || 0,
              close: quoteData.ohlc?.close || 0,
              volume: quoteData.volume || 0,
              change: quoteData.net_change || (quoteData.last_price - (quoteData.ohlc?.close || 0)),
              changePercent: quoteData.ohlc?.close ? ((quoteData.last_price - quoteData.ohlc.close) / quoteData.ohlc.close * 100) : 0,
              ohlc: quoteData.ohlc,
              raw: quoteData
            }
          };
        } else {
          throw new Error(`Invalid response format for ${symbol}: ${JSON.stringify(result)}`);
        }
      } catch (error) {
        console.error(`Error fetching market quote for ${symbol}:`, error);
        return this.buildFallbackQuote(symbol);
      }
    }, 1000); // 1 second cache for quotes
  }

  // Helper: Get exchange segment from symbol
  getExchangeSegment(symbol) {
    if (symbol.includes('INDEX') || ['NIFTY', 'BANKNIFTY', 'FINNIFTY'].includes(symbol)) {
      return 'IDX_I'; // Index
    }
    if (symbol.includes('FUT') || symbol.includes('OPT')) {
      return 'NSE_FNO'; // F&O
    }
    return 'NSE_EQ'; // Equity
  }

  // Helper: Get security_id from symbol (cache instrument list)
  async getSecurityIdFromSymbol(symbol) {
    try {
      // Use config-based index mappings (from .env or defaults)
      const indexMap = {
        'NIFTY': indexConfig.NIFTY_SECURITY_ID,
        'BANKNIFTY': indexConfig.BANKNIFTY_SECURITY_ID,
        'FINNIFTY': indexConfig.FINNIFTY_SECURITY_ID
      };
      
      // For indices, use config-based map first (more reliable)
      if (indexMap[symbol]) {
        return indexMap[symbol];
      }

      // For other symbols, try to get from instrument list
      const instrumentList = await this.getInstrumentList();
      const instrument = instrumentList.find(inst => 
        inst.symbol === symbol || 
        inst.tradingSymbol === symbol ||
        inst.instrumentKey?.includes(symbol) ||
        inst.name === symbol
      );
      
      return instrument?.securityId || instrument?.dhanTradingSymbol || instrument?.security_id;
    } catch (error) {
      console.error('Error getting security ID:', error);
      // Return config-based map as fallback
      const indexMap = {
        'NIFTY': indexConfig.NIFTY_SECURITY_ID,
        'BANKNIFTY': indexConfig.BANKNIFTY_SECURITY_ID,
        'FINNIFTY': indexConfig.FINNIFTY_SECURITY_ID
      };
      return indexMap[symbol] || null;
    }
  }

  // Get instrument list - Dhan v2 API
  async getInstrumentList() {
    if (this.useFallback()) {
      return this.buildFallbackInstrumentList();
    }

    return this.getCachedOrFetch('instrument_list', async () => {
      // Dhan v2: GET /instruments?segment=EQ|FNO|IDX_I
      try {
        const segments = ['EQ', 'FNO', 'IDX_I'];
        const allInstruments = [];
        
        for (const segment of segments) {
          try {
            const result = await this.makeRequest('/instruments', 'GET', { segment });
            if (result && Array.isArray(result)) {
              allInstruments.push(...result);
            } else if (result && result.data) {
              allInstruments.push(...result.data);
            }
          } catch (e) {
            console.warn(`Failed to fetch ${segment} instruments:`, e.message);
          }
        }
        
        return allInstruments;
      } catch (error) {
        console.error('Error fetching instrument list:', error);
        return this.buildFallbackInstrumentList();
      }
    }, 60 * 60 * 1000); // 1 hour cache
  }

  // Get multiple quotes - REAL DATA (Dhan v2.1.0 API)
  async getMarketQuotes(symbols) {
    if (this.useFallback()) {
      if (!Array.isArray(symbols) || symbols.length === 0) {
        return { data: [] };
      }
      return { data: symbols.map(symbol => this.buildFallbackQuote(symbol).data) };
    }

    return this.getCachedOrFetch(`quotes_${symbols.join(',')}`, async () => {
      if (!Array.isArray(symbols) || symbols.length === 0) {
        return { data: [] };
      }

      try {
        // Get security IDs for all symbols (up to 1000 as per Dhan v2.1.0 docs)
        const instrumentList = await this.getInstrumentList();
        const securitiesByExchange = {};
        
        // Group symbols by exchange segment (max 1000 instruments per request)
        for (const symbol of symbols.slice(0, 1000)) {
          const securityId = await this.getSecurityIdFromSymbol(symbol);
          if (securityId) {
            const exchangeSegment = this.getExchangeSegment(symbol);
            if (!securitiesByExchange[exchangeSegment]) {
              securitiesByExchange[exchangeSegment] = [];
            }
            const secIdInt = parseInt(securityId);
            if (!isNaN(secIdInt)) {
              securitiesByExchange[exchangeSegment].push(secIdInt);
            }
          }
        }

        // Build request: {"NSE_EQ": [id1, id2], "NSE_FNO": [id3]}
        // Dhan API v2: Direct format (NO "securities" wrapper)
        const requestData = securitiesByExchange;
        
        const result = await this.makeRequest('/marketfeed/ohlc', 'POST', requestData);
        
        // Dhan API v2 response format: {"data": {"NSE_EQ": {"11536": {...}}}, "status": "success"}
        const quotes = [];
        if (result && result.data) {
          for (const [exchange, securities] of Object.entries(result.data)) {
            for (const [securityIdKey, quoteData] of Object.entries(securities)) {
              // Security ID can be string or number in response
              const securityId = parseInt(securityIdKey) || securityIdKey;
              const instrument = instrumentList.find(inst => 
                inst.securityId === securityId || 
                inst.dhanTradingSymbol === securityId ||
                String(inst.securityId) === String(securityIdKey) ||
                inst.securityId === parseInt(securityIdKey)
              );
              
              quotes.push({
                symbol: instrument?.symbol || instrument?.tradingSymbol || String(securityIdKey),
                security_id: securityId,
                last_price: quoteData.last_price || 0,
                previous_close: quoteData.ohlc?.close || 0,
                open: quoteData.ohlc?.open || 0,
                high: quoteData.ohlc?.high || 0,
                low: quoteData.ohlc?.low || 0,
                close: quoteData.ohlc?.close || 0,
                volume: quoteData.volume || 0,
                change: quoteData.net_change || (quoteData.last_price - (quoteData.ohlc?.close || 0)),
                changePercent: quoteData.ohlc?.close ? ((quoteData.last_price - quoteData.ohlc.close) / quoteData.ohlc.close * 100) : 0,
                ohlc: quoteData.ohlc,
                raw: quoteData
              });
            }
          }
        }
        
        return { data: quotes };
      } catch (error) {
        console.error('Error getting multiple quotes:', error);
        return { data: symbols.map(symbol => this.buildFallbackQuote(symbol).data) };
      }
    }, 1000);
  }

  // Get F&O list - REAL DATA (Dhan v2 API)
  async getFOList() {
    if (this.useFallback()) {
      return { data: this.getSampleStocks().futures };
    }

    return this.getCachedOrFetch('fo_list', async () => {
      // Dhan v2: GET /instruments?segment=FNO
      // Try multiple endpoint formats
      const endpoints = [
        { path: '/instruments', params: { segment: 'FNO' } },
        { path: '/v2/instruments', params: { segment: 'FNO' } },
        { path: '/api/instruments', params: { segment: 'FNO' } },
        { path: '/master/fno', params: null }
      ];
      
      for (const ep of endpoints) {
        try {
          const result = await this.makeRequest(ep.path, 'GET', ep.params);
          if (result && (Array.isArray(result) || result.data)) {
            return Array.isArray(result) ? { data: result } : (result.data ? result : { data: [] });
          }
        } catch (error) {
          console.warn(`Endpoint ${ep.path} failed:`, error.message);
          continue;
        }
      }
      
      throw new Error('All F&O list endpoints failed');
    }, 60 * 60 * 1000); // 1 hour cache
  }

  // Get cash stock list - REAL DATA (Dhan v2 API)
  async getCashList() {
    if (this.useFallback()) {
      return { data: this.getSampleStocks().cash };
    }

    return this.getCachedOrFetch('cash_list', async () => {
      // Dhan v2: GET /instruments?segment=EQ
      try {
        const result = await this.makeRequest('/instruments', 'GET', { segment: 'EQ' });
        if (result && (Array.isArray(result) || result.data)) {
          return Array.isArray(result) ? { data: result } : (result.data ? result : { data: [] });
        }
        throw new Error('Invalid response format');
      } catch (error) {
        console.error('Error fetching cash list:', error);
        return { data: this.getSampleStocks().cash };
      }
    }, 60 * 60 * 1000); // 1 hour cache
  }

  // Get historical candles - REAL DATA (Dhan v2 API)
  async getHistoricalCandles(symbol, from, to, interval = '5MIN') {
    if (this.useFallback()) {
      return { data: this.generateSampleCandles(this.getSampleBasePrice(symbol), interval) };
    }

    const key = `candles_${symbol}_${from}_${to}_${interval}`;
    return this.getCachedOrFetch(key, async () => {
      try {
        const securityId = await this.getSecurityIdFromSymbol(symbol);
        if (!securityId) {
          throw new Error(`Security ID not found for ${symbol}`);
        }

        const exchangeSegment = this.getExchangeSegment(symbol);
        
        // Dhan v2 Historical Data API
        // For intraday: POST /historical/intraday
        // For daily: POST /historical/daily
        const isIntraday = ['1MIN', '5MIN', '15MIN', '30MIN', '60MIN'].includes(interval);
        const endpoint = isIntraday ? '/historical/intraday' : '/historical/daily';
        
        const requestData = {
          security_id: securityId,
          exchange_segment: exchangeSegment,
          instrument_type: symbol.includes('FUT') ? 'FUTSTK' : (symbol.includes('OPT') ? 'OPTSTK' : 'EQ'),
          expiry_code: 0,
          from_date: from,
          to_date: to,
          interval: interval
        };

        const result = await this.makeRequest(endpoint, 'POST', requestData);
        return result;
      } catch (error) {
        console.error(`Error fetching historical candles for ${symbol}:`, error);
        return { data: this.generateSampleCandles(this.getSampleBasePrice(symbol), interval) };
      }
    }, 60000); // 1 minute cache
  }

  // Get index data (Nifty, BankNifty) - REAL DATA (Dhan v2 API)
  async getIndexData(indexSymbol) {
    if (this.useFallback()) {
      return this.buildFallbackQuote(indexSymbol);
    }

    return this.getCachedOrFetch(`index_${indexSymbol}`, async () => {
      try {
        // Use config-based index mappings (from .env or defaults)
        const indexMap = {
          'NIFTY': indexConfig.NIFTY_SECURITY_ID,
          'BANKNIFTY': indexConfig.BANKNIFTY_SECURITY_ID,
          'FINNIFTY': indexConfig.FINNIFTY_SECURITY_ID
        };
        
        // Try to get from instrument list first for accuracy
        let securityId = await this.getSecurityIdFromSymbol(indexSymbol);
        
        // For BankNifty, log the security ID being used
        if (indexSymbol === 'BANKNIFTY') {
          console.log(`[INDEX] BankNifty: Using security ID from config: ${indexConfig.BANKNIFTY_SECURITY_ID}`);
          if (securityId) {
            console.log(`[INDEX] BankNifty: Got security ID ${securityId} from instrument list`);
          }
        }
        
        // Fallback to config-based map if instrument list doesn't have it
        if (!securityId && indexMap[indexSymbol]) {
          securityId = indexMap[indexSymbol];
          console.log(`[INDEX] ${indexSymbol}: Using config-based security ID ${securityId}`);
        }
        if (!securityId) {
          throw new Error(`Security ID not found for index: ${indexSymbol}`);
        }

        // Dhan API v2: POST /marketfeed/ohlc
        // Request format: {"IDX_I": [13]} (NO "securities" wrapper)
        // For BankNifty, use the configured security ID
        const securityIdInt = parseInt(securityId);
        const requestData = {
          'IDX_I': [securityIdInt]
        };
        
        if (indexSymbol === 'BANKNIFTY') {
          console.log(`[INDEX] BankNifty: Requesting quote with security ID ${securityIdInt} (from config: ${indexConfig.BANKNIFTY_SECURITY_ID})`);
        }

        const result = await this.makeRequest('/marketfeed/ohlc', 'POST', requestData);
        
        // Debug: Log raw response for BankNifty
        if (indexSymbol === 'BANKNIFTY') {
          console.log('BankNifty Raw API Response:', JSON.stringify(result, null, 2));
          console.log('Request Data:', JSON.stringify(requestData));
        }
        
        // Response format: {"data": {"IDX_I": {"13": {...}}}, "status": "success"}
        const securityIdStr = String(securityId);
        if (result && result.data && result.data.IDX_I) {
          // Check all available security IDs in response
          const availableIds = Object.keys(result.data.IDX_I);
          if (indexSymbol === 'BANKNIFTY') {
            console.log(`Available Security IDs in IDX_I response: ${availableIds.join(', ')}`);
          }
          
          // Try multiple security ID formats
          let quoteData = result.data.IDX_I[securityIdStr] || 
                         result.data.IDX_I[securityIdInt] ||
                         result.data.IDX_I[parseInt(securityIdStr)];
          
          // For BankNifty, validate price from configured security ID
          if (indexSymbol === 'BANKNIFTY') {
            if (quoteData) {
              const testPrice = quoteData.last_price || quoteData.close || 0;
              const symbol = quoteData.symbol || quoteData.tradingSymbol || 'UNKNOWN';
              
              console.log(
                `[INDEX] BankNifty quote:`,
                `securityId = ${securityId}`,
                `symbol = ${symbol}`,
                `last_price = ${testPrice}`,
                `previous_close = ${quoteData.previous_close || quoteData.ohlc?.close || 'N/A'}`
              );
              
              // Validate price - BankNifty should be around 40000-50000
              if (testPrice < 30000) {
                console.warn(`[INDEX] ⚠️ BankNifty security ID ${securityId} returned invalid price ${testPrice}. Expected ~47000.`);
                console.warn(`[INDEX] Please check DHAN_BANKNIFTY_SECURITY_ID in server/.env file.`);
              } else {
                console.log(`[INDEX] ✅ BankNifty price validated: ${testPrice} (using security ID ${securityId})`);
              }
            } else {
              console.error(`[INDEX] ❌ No quote data found for BankNifty with security ID ${securityId}`);
              console.error(`[INDEX] Available security IDs in response: ${availableIds.join(', ')}`);
            }
          }
          
          if (!quoteData) {
            console.error(`No quote data for security_id ${securityId}. Available IDs: ${availableIds.join(', ')}`);
            // Return fallback instead of throwing
            return this.buildFallbackQuote(indexSymbol);
          }
          

          const lastPrice = quoteData.last_price || quoteData.close || 0;
          const prevClose = quoteData.ohlc?.close || quoteData.previous_close || lastPrice;
          const change = lastPrice - prevClose;
          const changePercent = prevClose > 0 ? (change / prevClose) * 100 : 0;

          return {
            data: {
              symbol: indexSymbol,
              security_id: securityId,
              last_price: lastPrice,
              previous_close: prevClose,
              open: quoteData.ohlc?.open || quoteData.open || lastPrice,
              high: quoteData.ohlc?.high || quoteData.high || lastPrice,
              low: quoteData.ohlc?.low || quoteData.low || lastPrice,
              close: prevClose,
              volume: quoteData.volume || 0,
              change: change,
              changePercent: changePercent,
              ohlc: quoteData.ohlc
            }
          };
        }
        
        throw new Error(`Invalid response format for ${indexSymbol}: ${JSON.stringify(result)}`);
      } catch (error) {
        console.error(`Error fetching index data for ${indexSymbol}:`, error);
        return this.buildFallbackQuote(indexSymbol);
      }
    }, 1000);
  }

  // Get futures OI data - REAL DATA (Dhan v2 API)
  async getFuturesOI(symbol) {
    if (this.useFallback()) {
      return this.buildFallbackOI(symbol);
    }

    return this.getCachedOrFetch(`oi_${symbol}`, async () => {
      try {
        // OI data is in quote_data from market quote
        const quote = await this.getMarketQuote(symbol);
        if (quote && quote.data && quote.data.quote_data) {
          return {
            data: {
              oi: quote.data.quote_data.openInterest || 0,
              oi_change: quote.data.quote_data.openInterestChange || 0,
              oi_change_percent: quote.data.quote_data.openInterestChangePercent || 0
            }
          };
        }
        throw new Error(`OI data not available for ${symbol}`);
      } catch (error) {
        console.error(`Error fetching OI for ${symbol}:`, error);
        return this.buildFallbackOI(symbol);
      }
    }, 2000);
  }

  // Get VWAP data - REAL DATA (Dhan v2 API)
  async getVWAP(symbol) {
    if (this.useFallback()) {
      return { data: { vwap: this.getSampleBasePrice(symbol) } };
    }

    return this.getCachedOrFetch(`vwap_${symbol}`, async () => {
      // VWAP is included in market quote data
      const quote = await this.getMarketQuote(symbol);
      if (quote && quote.data && quote.data.quote_data) {
        return {
          data: {
            vwap: quote.data.quote_data.vwap || quote.data.vwap || 0
          }
        };
      }
      throw new Error(`VWAP not available for ${symbol}`);
    }, 1000);
  }

  // Connect WebSocket for real-time data - REAL LIVE DATA (Dhan Live Market Feed)
  // Based on Dhan API v2 documentation
  connectWebSocket() {
    try {
      // Dhan Live Market Feed WebSocket URL with access token and client ID
      // Format: wss://api-feed.dhan.co?version=2&token=ACCESS_TOKEN&clientId=CLIENT_ID&authType=2
      const wsUrl = `${this.wsURL}?version=2&token=${this.accessToken}&clientId=${this.clientId}&authType=2`;
      console.log('Connecting to Dhan Live Market Feed WebSocket...');
      console.log(`WebSocket URL: ${this.wsURL}?version=2&token=***&clientId=${this.clientId}&authType=2`);
      this.ws = new WebSocket(wsUrl);
      this.isAuthorized = false;

      this.ws.on('open', async () => {
        console.log('Dhan WebSocket connected successfully');
        this.isConnected = true;
        
        // Authorize first, then subscribe
        await this.authorizeWebSocket();
      });

      // Handle binary messages (Dhan sends binary, not JSON)
      this.ws.on('message', (data) => {
        try {
          // Dhan sends binary packets, need to parse them
          if (Buffer.isBuffer(data)) {
            this.handleBinaryMessage(data);
          } else {
            console.log('WebSocket text message:', data.toString());
          }
        } catch (error) {
          console.error('WebSocket message parse error:', error);
        }
      });

      // Handle ping from server (keep connection alive)
      this.ws.on('ping', () => {
        this.ws.pong();
      });

      this.ws.on('error', (error) => {
        console.error('WebSocket error:', error);
        this.isConnected = false;
      });

      this.ws.on('close', (code, reason) => {
        console.log(`WebSocket disconnected. Code: ${code}, Reason: ${reason}`);
        this.isConnected = false;
        this.isAuthorized = false;
        // Reconnect after 5 seconds
        setTimeout(() => this.connectWebSocket(), 5000);
      });
    } catch (error) {
      console.error('WebSocket connection error:', error);
      this.isConnected = false;
    }
  }

  // Authorize WebSocket connection (RequestCode 11)
  async authorizeWebSocket() {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      return;
    }

    try {
      // Authorization packet creation (based on Python SDK)
      // RequestCode: 11
      // Payload: access_token (500 bytes padded) + auth_type "2P" (2 bytes)
      // Header: RequestCode (1 byte) + MessageLength (2 bytes) + ClientID (30 bytes) + DhanAuth (50 bytes)
      
      const feedRequestCode = 11;
      const accessToken = Buffer.from(this.accessToken, 'utf-8');
      const paddedToken = Buffer.alloc(500);
      accessToken.copy(paddedToken);
      
      const authType = Buffer.from('2P', 'utf-8');
      const payload = Buffer.concat([paddedToken, authType]);
      
      const messageLength = 83 + paddedToken.length + authType.length;
      const clientId = Buffer.from(this.clientId, 'utf-8');
      const paddedClientId = Buffer.alloc(30);
      clientId.copy(paddedClientId);
      
      const dhanAuth = Buffer.alloc(50, 0);
      
      // Header: <bH30s50s (Little Endian)
      // b = RequestCode (1 byte signed)
      // H = MessageLength (2 bytes unsigned short)
      // 30s = ClientID (30 bytes string)
      // 50s = DhanAuth (50 bytes string)
      const header = Buffer.alloc(83);
      header.writeInt8(feedRequestCode, 0);
      header.writeUInt16LE(messageLength, 1);
      paddedClientId.copy(header, 3);
      dhanAuth.copy(header, 33);
      
      const authorizationPacket = Buffer.concat([header, payload]);
      
      this.ws.send(authorizationPacket);
      console.log('Authorization packet sent');
      
      // Wait a bit for authorization response, then subscribe
      setTimeout(() => {
        if (this.ws && this.ws.readyState === WebSocket.OPEN) {
          this.isAuthorized = true;
          this.subscribeToMarketData();
        }
      }, 1000);
      
    } catch (error) {
      console.error('Authorization failed:', error);
      this.isAuthorized = false;
    }
  }

  subscribeToMarketData() {
    // Subscribe to Nifty, BankNifty - REAL LIVE DATA (Dhan Live Market Feed)
    // Based on Python SDK: RequestCode 15 = Ticker, 17 = Quote, 19 = Depth
    // Exchange Segments: 0=IDX, 1=NSE, 2=NSE_FNO, 4=BSE, 5=MCX, etc.
    
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN || !this.isAuthorized) {
      console.warn('WebSocket not ready for subscription. Authorized:', this.isAuthorized);
      return;
    }

    try {
      // Instruments format: [(exchange_segment, security_id), ...]
      // Based on Python SDK MarketFeed format
      // Exchange segments: 0=IDX, 1=NSE, 2=NSE_FNO, 4=BSE, 5=MCX
      // NIFTY: IDX segment (0), security_id from config
      // BANKNIFTY: IDX segment (0), security_id from config
      const instruments = [
        [0, indexConfig.NIFTY_SECURITY_ID],    // NIFTY - IDX segment (0), security_id from config
        [0, indexConfig.BANKNIFTY_SECURITY_ID]  // BANKNIFTY - IDX segment (0), security_id from config
      ];
      
      console.log(`[WEBSOCKET] Subscribing to indices: NIFTY(${indexConfig.NIFTY_SECURITY_ID}), BANKNIFTY(${indexConfig.BANKNIFTY_SECURITY_ID})`);
      
      // Subscription codes (from Python SDK):
      // 15 = Ticker (RequestCode.Ticker)
      // 17 = Quote (RequestCode.Quote)  
      // 19 = Depth (RequestCode.Depth/Full)
      // Subscribe with Ticker (15) and Quote (17) for real-time data
      const subscriptionCodes = [15, 17]; // Ticker and Quote
      
      subscriptionCodes.forEach(subCode => {
        const packet = this.createSubscriptionPacket(instruments, subCode);
        this.ws.send(packet);
        console.log(`Subscribed with code ${subCode} to:`, instruments.map(i => `Segment${i[0]}:${i[1]}`).join(', '));
      });
      
    } catch (error) {
      console.error('Subscription error:', error);
    }
  }

  // Create subscription packet (based on Python SDK)
  createSubscriptionPacket(instruments, feedRequestCode) {
    const numInstruments = instruments.length;
    
    // Header: RequestCode (1 byte) + MessageLength (2 bytes) + ClientID (30 bytes) + DhanAuth (50 bytes)
    const messageLength = 83 + 4 + (numInstruments * 21);
    const clientId = Buffer.from(this.clientId, 'utf-8');
    const paddedClientId = Buffer.alloc(30);
    clientId.copy(paddedClientId);
    const dhanAuth = Buffer.alloc(50, 0);
    
    const header = Buffer.alloc(83);
    header.writeInt8(feedRequestCode, 0);
    header.writeUInt16LE(messageLength, 1);
    paddedClientId.copy(header, 3);
    dhanAuth.copy(header, 33);
    
    // Number of instruments (4 bytes, Little Endian)
    const numInstrumentsBytes = Buffer.alloc(4);
    numInstrumentsBytes.writeUInt32LE(numInstruments, 0);
    
    // Instrument info: <B20s (1 byte exchange_segment + 20 bytes security_id)
    let instrumentInfo = Buffer.alloc(0);
    for (const [exchangeSegment, securityId] of instruments) {
      const secIdBuffer = Buffer.from(String(securityId), 'utf-8');
      const paddedSecId = Buffer.alloc(20);
      secIdBuffer.copy(paddedSecId);
      
      const instPacket = Buffer.alloc(21);
      instPacket.writeUInt8(exchangeSegment, 0);
      paddedSecId.copy(instPacket, 1);
      instrumentInfo = Buffer.concat([instrumentInfo, instPacket]);
    }
    
    // Pad remaining instruments to 100 (if less than 100)
    const remaining = 100 - numInstruments;
    for (let i = 0; i < remaining; i++) {
      const emptyInst = Buffer.alloc(21);
      emptyInst.writeUInt8(0, 0); // Exchange segment 0
      instrumentInfo = Buffer.concat([instrumentInfo, emptyInst]);
    }
    
    return Buffer.concat([header, numInstrumentsBytes, instrumentInfo]);
  }

  // Parse binary message from Dhan Live Market Feed (based on Python SDK)
  handleBinaryMessage(buffer) {
    if (!this.broadcastCallback || buffer.length < 8) {
      return;
    }

    try {
      // Response Header (8 bytes) - <BHBIf format
      // B = Response Code (1 byte unsigned)
      // H = Message Length (2 bytes unsigned short, Little Endian)
      // B = Exchange Segment (1 byte unsigned)
      // I = Security ID (4 bytes unsigned int, Little Endian)
      // f = Float (4 bytes, Little Endian) - varies by packet type
      
      const responseCode = buffer.readUInt8(0);
      const messageLength = buffer.readUInt16LE(1);
      const exchangeSegment = buffer.readUInt8(2);
      const securityId = buffer.readUInt32LE(3);

      // Map exchange segment codes (based on Python SDK)
      const exchangeMap = {
        0: 'IDX',
        1: 'NSE',
        2: 'NSE_FNO',
        3: 'NSE_CURR',
        4: 'BSE',
        5: 'MCX',
        7: 'BSE_CURR',
        8: 'BSE_FNO'
      };

      const exchangeName = exchangeMap[exchangeSegment] || `UNKNOWN_${exchangeSegment}`;

      let marketData = {
        responseCode,
        exchangeSegment: exchangeName,
        securityId: securityId.toString(),
        timestamp: new Date().toISOString()
      };

      // Response Code meanings (from Python SDK):
      // 2 = Ticker Packet
      // 3 = Market Depth
      // 4 = Quote Packet
      // 5 = OI Data
      // 6 = Prev Close
      // 7 = Status
      // 50 = Disconnect

      if (responseCode === 2) {
        // Ticker Packet: <BHBIfI (16 bytes total)
        // B=code, H=length, B=exchange, I=security_id, f=LTP, I=LTT
        if (buffer.length >= 16) {
          marketData.lastPrice = parseFloat(buffer.readFloatLE(7).toFixed(2));
          const ltt = buffer.readUInt32LE(11);
          marketData.lastTradeTime = new Date(ltt * 1000).toISOString();
          marketData.type = 'ticker';
        }
      } else if (responseCode === 3) {
        // Market Depth: <BHBIf100s (112 bytes)
        // Contains LTP + 5 levels of depth
        if (buffer.length >= 112) {
          marketData.lastPrice = parseFloat(buffer.readFloatLE(7).toFixed(2));
          // Parse 5 levels of depth (20 bytes each, starting at byte 11)
          marketData.marketDepth = [];
          for (let i = 0; i < 5; i++) {
            const offset = 11 + (i * 20);
            marketData.marketDepth.push({
              bidQuantity: buffer.readUInt32LE(offset),
              askQuantity: buffer.readUInt32LE(offset + 4),
              bidOrders: buffer.readUInt16LE(offset + 8),
              askOrders: buffer.readUInt16LE(offset + 10),
              bidPrice: parseFloat(buffer.readFloatLE(offset + 12).toFixed(2)),
              askPrice: parseFloat(buffer.readFloatLE(offset + 16).toFixed(2))
            });
          }
          marketData.type = 'market_depth';
        }
      } else if (responseCode === 4) {
        // Quote Packet: <BHBIfHIfIIIffff (50 bytes)
        // B=code, H=length, B=exchange, I=security_id, f=LTP, H=LTQ, I=LTT, f=avg_price, I=volume, I=total_sell, I=total_buy, f=open, f=close, f=high, f=low
        if (buffer.length >= 50) {
          marketData.lastPrice = parseFloat(buffer.readFloatLE(7).toFixed(2));
          marketData.lastTradedQuantity = buffer.readUInt16LE(11);
          const ltt = buffer.readUInt32LE(13);
          marketData.lastTradeTime = new Date(ltt * 1000).toISOString();
          marketData.averagePrice = parseFloat(buffer.readFloatLE(17).toFixed(2));
          marketData.volume = buffer.readUInt32LE(21);
          marketData.totalSellQuantity = buffer.readUInt32LE(25);
          marketData.totalBuyQuantity = buffer.readUInt32LE(29);
          marketData.open = parseFloat(buffer.readFloatLE(33).toFixed(2));
          marketData.close = parseFloat(buffer.readFloatLE(37).toFixed(2));
          marketData.high = parseFloat(buffer.readFloatLE(41).toFixed(2));
          marketData.low = parseFloat(buffer.readFloatLE(45).toFixed(2));
          marketData.type = 'quote';
        }
      } else if (responseCode === 5) {
        // OI Data: <BHBII (12 bytes)
        // B=code, H=length, B=exchange, I=security_id, I=OI
        if (buffer.length >= 12) {
          marketData.openInterest = buffer.readUInt32LE(7);
          marketData.type = 'oi';
        }
      } else if (responseCode === 6) {
        // Prev Close: <BHBIfI (16 bytes)
        // B=code, H=length, B=exchange, I=security_id, f=prev_close, I=prev_OI
        if (buffer.length >= 16) {
          marketData.previousClose = parseFloat(buffer.readFloatLE(7).toFixed(2));
          marketData.previousOI = buffer.readUInt32LE(11);
          marketData.type = 'prev_close';
        }
      } else if (responseCode === 7) {
        // Status: <BHBI (8 bytes)
        marketData.type = 'status';
        marketData.status = 'Markets Open';
      } else if (responseCode === 50) {
        // Disconnect: <BHBIH (10 bytes)
        // B=code, H=length, B=exchange, I=security_id, H=disconnect_code
        if (buffer.length >= 10) {
          const disconnectCode = buffer.readUInt16LE(7);
          marketData.type = 'disconnect';
          marketData.disconnectCode = disconnectCode;
          
          const disconnectMessages = {
            805: 'No. of active websocket connections exceeded',
            806: 'Subscribe to Data APIs to continue',
            807: 'Access Token is expired',
            808: 'Invalid Client ID',
            809: 'Authentication Failed'
          };
          
          console.warn(`Disconnected: ${disconnectMessages[disconnectCode] || `Code ${disconnectCode}`}`);
          this.isConnected = false;
          this.isAuthorized = false;
        }
      }

      // Broadcast to all connected clients with normalized payload
      const symbol = this.mapSecurityIdToSymbol(securityId);
      const lastPrice = marketData.last_price || marketData.lastPrice;
      const previousClose = marketData.previousClose || marketData.close;

      if (marketData.type && symbol && lastPrice !== undefined && lastPrice !== null) {
        this.broadcastCallback({
          type: 'market_update',
          data: {
            symbol,
            last_price: lastPrice,
            previous_close: previousClose || lastPrice,
            change: previousClose ? lastPrice - previousClose : 0,
            changePercent: previousClose ? ((lastPrice - previousClose) / previousClose) * 100 : 0,
            timestamp: marketData.timestamp
          }
        });
      }

    } catch (error) {
      console.error('Error parsing binary message:', error);
    }
  }

  startRealTimeStream(broadcastCallback) {
    this.broadcastCallback = broadcastCallback;

    // Start demo stream if credentials are missing
    if (!this.isConfigured()) {
      this.startFallbackStream();
    }
  }

  // Get all stocks categorized - REAL DATA (Dhan v2 API)
  async getCategorizedStocks() {
    if (this.useFallback()) {
      return this.getSampleStocks();
    }

    try {
      const [foList, cashList] = await Promise.all([
        this.getFOList(),
        this.getCashList()
      ]);

      // Extract symbols from instrument lists
      const foSymbols = new Set((foList?.data || []).map(s => 
        s.symbol || s.tradingSymbol || s.name
      ));
      
      const cash = (cashList?.data || []).map(s => ({
        symbol: s.symbol || s.tradingSymbol || s.name,
        name: s.name || s.symbol || s.tradingSymbol,
        instrument_key: s.instrumentKey || `NSE_EQ|${s.symbol}`,
        security_id: s.securityId || s.dhanTradingSymbol,
        exchange: s.exchange || 'NSE',
        category: 'CASH'
      })).filter(s => !foSymbols.has(s.symbol));
      
      const futures = (foList?.data || []).map(s => ({
        symbol: s.symbol || s.tradingSymbol || s.name,
        name: s.name || s.symbol || s.tradingSymbol,
        instrument_key: s.instrumentKey || `NSE_FO|${s.symbol}`,
        security_id: s.securityId || s.dhanTradingSymbol,
        exchange: s.exchange || 'NSE',
        category: 'FUTURE'
      }));

      return {
        cash,
        futures
      };
    } catch (error) {
      console.error('Error categorizing stocks:', error);
      return this.getSampleStocks(); // Provide fallback instead of throwing
    }
  }

  // ---------------- Fallback helpers (demo mode) ---------------- //
  getSampleStocks() {
    const sampleCash = [
      { symbol: 'RELIANCE', name: 'Reliance', instrument_key: 'NSE_EQ|RELIANCE', security_id: 2885, securityId: 2885, exchange: 'NSE', category: 'CASH' },
      { symbol: 'TCS', name: 'TCS', instrument_key: 'NSE_EQ|TCS', security_id: 11536, securityId: 11536, exchange: 'NSE', category: 'CASH' },
      { symbol: 'INFY', name: 'Infosys', instrument_key: 'NSE_EQ|INFY', security_id: 1594, securityId: 1594, exchange: 'NSE', category: 'CASH' },
      { symbol: 'HDFCBANK', name: 'HDFC Bank', instrument_key: 'NSE_EQ|HDFCBANK', security_id: 1333, securityId: 1333, exchange: 'NSE', category: 'CASH' },
      { symbol: 'SBIN', name: 'SBI', instrument_key: 'NSE_EQ|SBIN', security_id: 3045, securityId: 3045, exchange: 'NSE', category: 'CASH' }
    ];

    const sampleFutures = [
      { symbol: 'RELIANCE-FUT', name: 'Reliance FUT', instrument_key: 'NSE_FO|RELIANCE', security_id: 72885, securityId: 72885, exchange: 'NSE', category: 'FUTURE' },
      { symbol: 'BANKNIFTY', name: 'BankNifty', instrument_key: 'IDX_I|BANKNIFTY', security_id: parseInt(indexConfig.BANKNIFTY_SECURITY_ID), securityId: parseInt(indexConfig.BANKNIFTY_SECURITY_ID), exchange: 'NSE', category: 'FUTURE' },
      { symbol: 'NIFTY', name: 'Nifty 50', instrument_key: 'IDX_I|NIFTY', security_id: 13, securityId: 13, exchange: 'NSE', category: 'FUTURE' }
    ];

    return { cash: sampleCash, futures: sampleFutures };
  }

  getSampleBasePrice(symbol) {
    const basePrices = {
      NIFTY: 26186.45,
      BANKNIFTY: 47047.44, // BankNifty should be around 47000 (not 1883)
      RELIANCE: 2500,
      'RELIANCE-FUT': 2520,
      TCS: 3500,
      INFY: 1450,
      HDFCBANK: 1650,
      SBIN: 620
    };
    return basePrices[symbol] || 500 + Math.random() * 500;
  }

  buildFallbackQuote(symbol) {
    const marketStatus = this.getMarketStatus();
    const base = this.getSampleBasePrice(symbol);
    
    // If market is closed, return static last closing price (no changes)
    if (!marketStatus.isOpen) {
      return {
        data: {
          symbol,
          security_id: this.mapSecurityIdToSymbol(symbol) || symbol,
          last_price: base, // Static - same as previous close when market closed
          previous_close: base, // Previous day's close
          open: base,
          high: base,
          low: base,
          close: base,
          volume: 0, // No volume when market closed
          change: 0, // No change when market closed
          changePercent: 0 // No change percentage when market closed
        }
      };
    }
    
    // Market is open - generate realistic variations
    const drift = (Math.random() - 0.5) * 0.02 * base;
    const lastPrice = parseFloat((base + drift).toFixed(2));
    const previousClose = parseFloat((base - drift / 2).toFixed(2));
    return {
      data: {
        symbol,
        security_id: this.mapSecurityIdToSymbol(symbol) || symbol,
        last_price: lastPrice,
        previous_close: previousClose,
        open: parseFloat((previousClose * (1 + (Math.random() - 0.5) * 0.01)).toFixed(2)),
        high: parseFloat((Math.max(lastPrice, previousClose) * 1.01).toFixed(2)),
        low: parseFloat((Math.min(lastPrice, previousClose) * 0.99).toFixed(2)),
        close: previousClose,
        volume: Math.floor(500000 + Math.random() * 1000000),
        change: parseFloat((lastPrice - previousClose).toFixed(2)),
        changePercent: ((lastPrice - previousClose) / previousClose) * 100
      }
    };
  }

  buildFallbackInstrumentList() {
    const { cash, futures } = this.getSampleStocks();
    return [...cash, ...futures];
  }

  generateSampleCandles(base, interval) {
    const points = interval === '1DAY' ? 10 : 24;
    const candles = [];
    let price = base;
    for (let i = 0; i < points; i++) {
      const change = (Math.random() - 0.5) * 0.02 * price;
      const open = price;
      const close = price + change;
      const high = parseFloat((Math.max(open, close) * (1 + Math.random() * 0.003)).toFixed(2));
      const low = parseFloat((Math.min(open, close) * (1 - Math.random() * 0.003)).toFixed(2));
      candles.push({
        open: parseFloat(open.toFixed(2)),
        high,
        low,
        close: parseFloat(close.toFixed(2)),
        volume: Math.floor(200000 + Math.random() * 300000)
      });
      price = close;
    }
    return candles;
  }

  buildFallbackOI(symbol) {
    return {
      data: {
        oi: Math.floor(100000 + Math.random() * 50000),
        oi_change: Math.floor(Math.random() * 5000),
        oi_change_percent: parseFloat((Math.random() * 5).toFixed(2)),
        symbol
      }
    };
  }

  mapSecurityIdToSymbol(securityId) {
    const map = {
      [indexConfig.NIFTY_SECURITY_ID]: 'NIFTY',
      [indexConfig.BANKNIFTY_SECURITY_ID]: 'BANKNIFTY',
      [indexConfig.FINNIFTY_SECURITY_ID]: 'FINNIFTY',
      // Legacy mappings for backward compatibility
      '13': 'NIFTY',
      '23': 'BANKNIFTY',
      '26009': 'BANKNIFTY',
      '26000': 'FINNIFTY',
      13: 'NIFTY',
      23: 'BANKNIFTY',
      26009: 'BANKNIFTY',
      26000: 'FINNIFTY'
    };
    return map[securityId] || (typeof securityId === 'string' ? securityId.replace('-FUT', '') : securityId?.toString());
  }

  startFallbackStream() {
    if (this.fallbackInterval || !this.broadcastCallback) return;

    this.isConnected = true;
    this.fallbackInterval = setInterval(() => {
      // Only send updates if market is open
      const marketStatus = this.getMarketStatus();
      if (!marketStatus.isOpen) {
        // Market is closed - don't send changing mock data
        return;
      }

      ['NIFTY', 'BANKNIFTY'].forEach(symbol => {
        const quote = this.buildFallbackQuote(symbol).data;
        this.broadcastCallback({
          type: 'market_update',
          data: {
            symbol,
            last_price: quote.last_price,
            previous_close: quote.previous_close,
            change: quote.last_price - quote.previous_close,
            changePercent: ((quote.last_price - quote.previous_close) / quote.previous_close) * 100,
            timestamp: new Date().toISOString()
          }
        });
      });
    }, 5000);
  }
}

module.exports = new DhanService();

