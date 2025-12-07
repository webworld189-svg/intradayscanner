/**
 * Vercel Deployment Compatibility Checker
 * PART 5: Vercel Deployment Compatibility Check
 */

const securityWrapper = require('./securityWrapper');
const tokenManager = require('./tokenManager');
const fs = require('fs').promises;
const path = require('path');

class VercelCompatibilityChecker {
  constructor() {
    this.apiUrls = [];
    this.envVars = {};
  }

  /**
   * Check all requirements before deployment
   */
  async checkCompatibility() {
    const results = {
      vercel_ready: true,
      https_ok: true,
      cors_ok: true,
      token_ok: true,
      required_action: [],
      details: {}
    };

    // 1. Check all API URLs are HTTPS
    await this.collectApiUrls();
    const httpsResults = this.checkAllHTTPS();
    results.https_ok = httpsResults.all_ok;
    results.details.https = httpsResults;
    if (!httpsResults.all_ok) {
      results.vercel_ready = false;
      results.required_action.push('Fix HTTP URLs to use HTTPS');
    }

    // 2. Check CORS support
    const corsResults = await this.checkCORS();
    results.cors_ok = corsResults.all_ok;
    results.details.cors = corsResults;
    if (!corsResults.all_ok) {
      results.vercel_ready = false;
      results.required_action.push('Enable CORS or use safe mode');
    }

    // 3. Check token endpoint
    const tokenResults = await this.checkTokenEndpoint();
    results.token_ok = tokenResults.ok;
    results.details.token = tokenResults;
    if (!tokenResults.ok) {
      results.vercel_ready = false;
      results.required_action.push('Fix token endpoint to use HTTPS');
    }

    // 4. Check environment variables
    const envResults = this.checkEnvironmentVariables();
    results.details.env = envResults;
    if (!envResults.valid) {
      results.required_action.push('Review environment variable naming (NEXT_PUBLIC_* for client)');
    }

    return results;
  }

  /**
   * Collect all API URLs from codebase
   */
  async collectApiUrls() {
    const urls = new Set();

    // Check .env files
    try {
      const envContent = await fs.readFile(path.join(__dirname, '../.env'), 'utf8');
      const envLines = envContent.split('\n');
      envLines.forEach(line => {
        if (line.includes('URL') || line.includes('ENDPOINT') || line.includes('API')) {
          const match = line.match(/https?:\/\/[^\s]+/);
          if (match) urls.add(match[0]);
        }
      });
    } catch (error) {
      // .env might not exist
    }

    // Check server/.env
    try {
      const serverEnvContent = await fs.readFile(path.join(__dirname, '../server/.env'), 'utf8');
      const envLines = serverEnvContent.split('\n');
      envLines.forEach(line => {
        if (line.includes('URL') || line.includes('ENDPOINT') || line.includes('API')) {
          const match = line.match(/https?:\/\/[^\s]+/);
          if (match) urls.add(match[0]);
        }
      });
    } catch (error) {
      // server/.env might not exist
    }

    // Add known Dhan API URLs
    urls.add(process.env.DHAN_API_BASE_URL || 'https://api.dhan.co/v2');
    urls.add(process.env.DHAN_AUTH_ENDPOINT || 'https://api.dhan.co/v2/auth/token');

    this.apiUrls = Array.from(urls).filter(Boolean);
  }

  /**
   * Check all URLs are HTTPS
   */
  checkAllHTTPS() {
    const results = {
      all_ok: true,
      urls: []
    };

    this.apiUrls.forEach(url => {
      const httpsCheck = securityWrapper.validateHTTPS(url);
      results.urls.push({
        url,
        https_ok: httpsCheck.ok,
        error: httpsCheck.error
      });
      if (!httpsCheck.ok) {
        results.all_ok = false;
      }
    });

    return results;
  }

  /**
   * Check CORS support
   */
  async checkCORS() {
    const results = {
      all_ok: true,
      checks: []
    };

    // Check main API base URL
    const mainUrl = process.env.DHAN_API_BASE_URL || 'https://api.dhan.co/v2';
    const corsCheck = await securityWrapper.validateCORS(mainUrl);
    
    results.checks.push({
      url: mainUrl,
      cors_ok: corsCheck.ok,
      error: corsCheck.error
    });

    if (!corsCheck.ok) {
      results.all_ok = false;
    }

    return results;
  }

  /**
   * Check token endpoint
   */
  async checkTokenEndpoint() {
    const tokenEndpoint = process.env.DHAN_AUTH_ENDPOINT || 'https://api.dhan.co/v2/auth/token';
    const httpsCheck = securityWrapper.validateHTTPS(tokenEndpoint);

    if (!httpsCheck.ok) {
      return {
        ok: false,
        error: 'HTTPS_REQUIRED',
        message: 'Token endpoint must use HTTPS'
      };
    }

    // Try to get token to verify endpoint works
    const tokenResult = await tokenManager.getValidToken();
    return {
      ok: tokenResult.ok,
      error: tokenResult.error,
      message: tokenResult.message
    };
  }

  /**
   * Check environment variables naming
   */
  checkEnvironmentVariables() {
    const results = {
      valid: true,
      client_vars: [],
      server_vars: [],
      issues: []
    };

    // This is a placeholder - actual check would scan .env files
    // For now, return valid structure
    return results;
  }
}

module.exports = new VercelCompatibilityChecker();

