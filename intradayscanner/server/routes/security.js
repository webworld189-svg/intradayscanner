/**
 * Security Routes
 * Provides security validation endpoints and deployment checks
 */

const express = require('express');
const router = express.Router();
const securityWrapper = require('../services/securityWrapper');
const tokenManager = require('../services/tokenManager');
const vercelChecker = require('../services/vercelCompatibilityChecker');

/**
 * GET /api/security/check
 * Check security status
 */
router.get('/check', async (req, res) => {
  try {
    const url = req.query.url || process.env.DHAN_API_BASE_URL || 'https://api.dhan.co/v2';
    
    const httpsCheck = securityWrapper.validateHTTPS(url);
    const corsCheck = await securityWrapper.validateCORS(url);
    const tokenInfo = tokenManager.getTokenInfo();

    res.json({
      ok: httpsCheck.ok && corsCheck.ok && tokenInfo.has_token,
      https_ok: httpsCheck.ok,
      cors_ok: corsCheck.ok,
      token_ok: tokenInfo.has_token && !tokenInfo.is_expired,
      url: url,
      token_info: {
        has_token: tokenInfo.has_token,
        is_expired: tokenInfo.is_expired,
        auto_generated: tokenInfo.auto_generated
      }
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error: error.message
    });
  }
});

/**
 * GET /api/security/vercel-check
 * Check Vercel deployment compatibility
 */
router.get('/vercel-check', async (req, res) => {
  try {
    const results = await vercelChecker.checkCompatibility();
    res.json(results);
  } catch (error) {
    res.status(500).json({
      vercel_ready: false,
      error: error.message
    });
  }
});

/**
 * GET /api/security/token-info
 * Get token info (without exposing actual token)
 */
router.get('/token-info', (req, res) => {
  const info = tokenManager.getTokenInfo();
  res.json({
    ok: true,
    ...info
  });
});

module.exports = router;

