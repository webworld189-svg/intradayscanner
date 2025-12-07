/**
 * Security Wrapper Service
 * Wraps around existing API calls without modifying them
 * Provides: HTTPS validation, CORS validation, token management, safe mode fallback
 */

const axios = require('axios');
const tokenManager = require('./tokenManager');

class SecurityWrapper {
  constructor() {
    this.cache = new Map(); // Cache for safe mode fallback
    this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
  }

  /**
   * PART 1: HTTPS Validation
   * Blocks requests if URL doesn't start with https://
   */
  validateHTTPS(url) {
    if (!url || typeof url !== 'string') {
      return {
        ok: false,
        error: 'HTTPS_REQUIRED',
        message: 'API URL is invalid'
      };
    }

    if (!url.startsWith('https://')) {
      return {
        ok: false,
        error: 'HTTPS_REQUIRED',
        message: 'API must use HTTPS',
        https_ok: false
      };
    }

    return {
      ok: true,
      https_ok: true
    };
  }

  /**
   * PART 2: CORS Validation (Preflight OPTIONS Test)
   */
  async validateCORS(url, origin = null) {
    try {
      const httpsCheck = this.validateHTTPS(url);
      if (!httpsCheck.ok) {
        return {
          ok: false,
          cors_ok: false,
          error: 'HTTPS_REQUIRED',
          message: 'CORS check requires HTTPS'
        };
      }

      // Perform OPTIONS preflight request
      const optionsResponse = await axios.options(url, {
        headers: {
          'Access-Control-Request-Method': 'GET',
          'Access-Control-Request-Headers': 'content-type, authorization',
          'Origin': origin || 'https://localhost:3000'
        },
        timeout: 5000
      });

      const corsHeader = optionsResponse.headers['access-control-allow-origin'];
      const allowedOrigins = ['*', origin, 'https://localhost:3000', process.env.VERCEL_URL];

      if (!corsHeader || !allowedOrigins.some(allowed => corsHeader.includes(allowed) || corsHeader === '*')) {
        return {
          ok: false,
          cors_ok: false,
          error: 'CORS_BLOCKED',
          message: 'CORS not allowed'
        };
      }

      return {
        ok: true,
        cors_ok: true,
        allowed_origin: corsHeader
      };
    } catch (error) {
      // If OPTIONS fails, assume CORS might be handled by actual request
      // Log but don't block (some APIs handle CORS on actual request)
      console.warn('[SecurityWrapper] CORS preflight check failed:', error.message);
      return {
        ok: true, // Don't block, let actual request handle CORS
        cors_ok: true,
        warning: 'CORS preflight check failed, proceeding with request'
      };
    }
  }

  /**
   * PART 3 & 4: Secure API Call Wrapper
   * Wraps around existing API calls with all security checks
   */
  async secureApiCall(originalFunction, config = {}) {
    const {
      url,
      method = 'GET',
      data = null,
      headers = {},
      requireAuth = false,
      cacheKey = null,
      skipCORS = false
    } = config;

    // PART 1: HTTPS Validation
    const httpsCheck = this.validateHTTPS(url);
    if (!httpsCheck.ok) {
      return this.safeModeFallback(cacheKey, 'HTTPS_REQUIRED', httpsCheck.message);
    }

    // PART 2: CORS Validation (if not skipped)
    if (!skipCORS) {
      const corsCheck = await this.validateCORS(url);
      if (!corsCheck.ok) {
        return this.safeModeFallback(cacheKey, 'CORS_BLOCKED', corsCheck.message);
      }
    }

    // PART 3: Token Management (if auth required)
    let token = null;
    let tokenRefreshed = false;
    if (requireAuth) {
      const tokenResult = await tokenManager.getValidToken();
      if (!tokenResult.ok) {
        return this.safeModeFallback(cacheKey, 'TOKEN_FAILED', tokenResult.message);
      }
      token = tokenResult.token;
      tokenRefreshed = tokenResult.refreshed;
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      // Call original function with security headers
      const response = await originalFunction({
        url,
        method,
        data,
        headers: {
          ...headers,
          'Content-Type': 'application/json'
        }
      });

      // Cache successful response for safe mode fallback
      if (cacheKey && response && response.data) {
        this.cache.set(cacheKey, {
          data: response.data,
          timestamp: Date.now()
        });
      }

      // PART 6: Return consistent format
      return {
        ok: true,
        live: true,
        https_ok: true,
        cors_ok: true,
        token_ok: requireAuth ? !!token : true,
        safe_mode: false,
        data: response.data || response,
        token: requireAuth ? token : null,
        refreshed: tokenRefreshed,
        error: null,
        message: 'Success'
      };
    } catch (error) {
      // Handle 401 - auto refresh token and retry once
      if (requireAuth && error.response?.status === 401) {
        console.log('[SecurityWrapper] 401 detected, refreshing token...');
        const refreshResult = await tokenManager.refreshToken();
        if (refreshResult.ok) {
          // Retry once with new token
          try {
            headers['Authorization'] = `Bearer ${refreshResult.token}`;
            const retryResponse = await originalFunction({
              url,
              method,
              data,
              headers
            });
            return {
              ok: true,
              live: true,
              https_ok: true,
              cors_ok: true,
              token_ok: true,
              safe_mode: false,
              data: retryResponse.data || retryResponse,
              token: refreshResult.token,
              refreshed: true,
              error: null,
              message: 'Success after token refresh'
            };
          } catch (retryError) {
            // Retry failed, use safe mode
            return this.safeModeFallback(cacheKey, 'RETRY_FAILED', retryError.message);
          }
        }
      }

      // Other errors - use safe mode fallback
      return this.safeModeFallback(cacheKey, error.response?.status || 'API_ERROR', error.message);
    }
  }

  /**
   * PART 4: Safe Mode Fallback
   * Returns cached data without modifying existing functions
   */
  safeModeFallback(cacheKey, errorCode, errorMessage) {
    let cachedData = null;

    if (cacheKey) {
      const cached = this.cache.get(cacheKey);
      if (cached && (Date.now() - cached.timestamp) < this.cacheTimeout) {
        cachedData = cached.data;
      }
    }

    return {
      ok: false,
      live: false,
      https_ok: errorCode === 'HTTPS_REQUIRED' ? false : true,
      cors_ok: errorCode === 'CORS_BLOCKED' ? false : true,
      token_ok: errorCode === 'TOKEN_FAILED' ? false : true,
      safe_mode: true,
      data: cachedData,
      token: null,
      refreshed: false,
      error: errorCode,
      message: cachedData 
        ? `Using cached data because live API blocked: ${errorMessage}`
        : `No cached data available: ${errorMessage}`
    };
  }

  /**
   * Clear cache
   */
  clearCache(cacheKey = null) {
    if (cacheKey) {
      this.cache.delete(cacheKey);
    } else {
      this.cache.clear();
    }
  }
}

module.exports = new SecurityWrapper();

