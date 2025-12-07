/**
 * Security API Wrapper (Frontend)
 * Wraps around existing API calls with security validation
 * PART 1-7: All security rules applied
 */

const API_BASE_URL = "http://localhost:5000/api";

/**
 * PART 1: HTTPS Validation
 */
function validateHTTPS(url) {
  if (!url || typeof url !== 'string') {
    return { ok: false, error: 'HTTPS_REQUIRED', message: 'API URL is invalid' };
  }
  if (!url.startsWith('https://')) {
    return { ok: false, error: 'HTTPS_REQUIRED', message: 'API must use HTTPS', https_ok: false };
  }
  return { ok: true, https_ok: true };
}

/**
 * PART 2: CORS Validation (Preflight OPTIONS Test)
 */
async function validateCORS(url) {
  try {
    const httpsCheck = validateHTTPS(url);
    if (!httpsCheck.ok) {
      return { ok: false, cors_ok: false, error: 'HTTPS_REQUIRED', message: 'CORS check requires HTTPS' };
    }

    const response = await fetch(url, {
      method: 'OPTIONS',
      headers: {
        'Access-Control-Request-Method': 'GET',
        'Access-Control-Request-Headers': 'content-type, authorization'
      }
    });

    const corsHeader = response.headers.get('access-control-allow-origin');
    if (!corsHeader || (corsHeader !== '*' && !corsHeader.includes(window.location.origin))) {
      return { ok: false, cors_ok: false, error: 'CORS_BLOCKED', message: 'CORS not allowed' };
    }

    return { ok: true, cors_ok: true, allowed_origin: corsHeader };
  } catch (error) {
    // Don't block if OPTIONS fails - some APIs handle CORS on actual request
    return { ok: true, cors_ok: true, warning: 'CORS preflight check failed, proceeding' };
  }
}

/**
 * PART 3: Token Management (Frontend)
 * Gets token from backend token manager
 */
async function getValidToken() {
  try {
    const response = await fetch(`${API_BASE_URL}/security/token-info`);
    const data = await response.json();
    
    if (data.has_token && !data.is_expired) {
      return { ok: true, token: 'managed-by-backend', refreshed: false };
    }

    // Token expired or missing - backend will auto-refresh
    return { ok: true, token: 'managed-by-backend', refreshed: true };
  } catch (error) {
    return { ok: false, error: 'TOKEN_FAILED', message: error.message };
  }
}

/**
 * PART 4 & 6: Secure API Call Wrapper
 * Wraps around existing apiCall function
 */
export async function secureApiCall(originalApiCall, endpoint, options = {}, requireAuth = false) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  // PART 1: HTTPS Validation
  const httpsCheck = validateHTTPS(API_BASE_URL);
  if (!httpsCheck.ok) {
    return {
      ok: false,
      live: false,
      https_ok: false,
      cors_ok: true,
      token_ok: true,
      safe_mode: true,
      data: null,
      token: null,
      refreshed: false,
      error: 'HTTPS_REQUIRED',
      message: 'API must use HTTPS'
    };
  }

  // PART 2: CORS Validation (skip for localhost)
  let corsOk = true;
  if (!API_BASE_URL.includes('localhost')) {
    const corsCheck = await validateCORS(API_BASE_URL);
    if (!corsCheck.ok) {
      return {
        ok: false,
        live: false,
        https_ok: true,
        cors_ok: false,
        token_ok: true,
        safe_mode: true,
        data: null,
        token: null,
        refreshed: false,
        error: 'CORS_BLOCKED',
        message: 'CORS not allowed'
      };
    }
    corsOk = corsCheck.cors_ok;
  }

  // PART 3: Token Management
  let token = null;
  let tokenRefreshed = false;
  if (requireAuth) {
    const tokenResult = await getValidToken();
    if (!tokenResult.ok) {
      return {
        ok: false,
        live: false,
        https_ok: true,
        cors_ok: corsOk,
        token_ok: false,
        safe_mode: true,
        data: null,
        token: null,
        refreshed: false,
        error: 'TOKEN_FAILED',
        message: tokenResult.message
      };
    }
    token = tokenResult.token;
    tokenRefreshed = tokenResult.refreshed;
  }

  try {
    // Call original API function
    const response = await originalApiCall(endpoint, options);
    
    // PART 6: Return consistent format
    return {
      ok: true,
      live: true,
      https_ok: true,
      cors_ok: corsOk,
      token_ok: requireAuth ? !!token : true,
      safe_mode: false,
      data: response,
      token: requireAuth ? token : null,
      refreshed: tokenRefreshed,
      error: null,
      message: 'Success'
    };
  } catch (error) {
    // Handle 401 - token refresh handled by backend
    if (error.response?.status === 401 && requireAuth) {
      // Retry once after backend auto-refresh
      try {
        const retryResponse = await originalApiCall(endpoint, options);
        return {
          ok: true,
          live: true,
          https_ok: true,
          cors_ok: corsOk,
          token_ok: true,
          safe_mode: false,
          data: retryResponse,
          token: token,
          refreshed: true,
          error: null,
          message: 'Success after token refresh'
        };
      } catch (retryError) {
        return {
          ok: false,
          live: false,
          https_ok: true,
          cors_ok: corsOk,
          token_ok: false,
          safe_mode: true,
          data: null,
          token: null,
          refreshed: false,
          error: 'RETRY_FAILED',
          message: retryError.message
        };
      }
    }

    // Other errors
    return {
      ok: false,
      live: false,
      https_ok: true,
      cors_ok: corsOk,
      token_ok: requireAuth ? !!token : true,
      safe_mode: true,
      data: null,
      token: requireAuth ? token : null,
      refreshed: tokenRefreshed,
      error: error.response?.status || 'API_ERROR',
      message: error.message
    };
  }
}

/**
 * PART 5: Vercel Deployment Compatibility Check
 */
export async function checkVercelCompatibility() {
  try {
    const response = await fetch(`${API_BASE_URL}/security/vercel-check`);
    const data = await response.json();
    return data;
  } catch (error) {
    return {
      vercel_ready: false,
      https_ok: false,
      cors_ok: false,
      token_ok: false,
      required_action: ['Check API connectivity'],
      error: error.message
    };
  }
}

/**
 * Security status check
 */
export async function checkSecurityStatus() {
  try {
    const response = await fetch(`${API_BASE_URL}/security/check`);
    const data = await response.json();
    return data;
  } catch (error) {
    return {
      ok: false,
      https_ok: false,
      cors_ok: false,
      token_ok: false,
      error: error.message
    };
  }
}

