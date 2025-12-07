/**
 * Data Health Service
 * Validates stock snapshots to ensure no missing critical data
 */

/**
 * Validate snapshot - ensures no placeholder/dummy data
 */
function validateSnapshot(snapshot) {
  if (!snapshot) {
    return {
      isValid: false,
      missingFields: ['snapshot'],
      reason: 'Snapshot is null or undefined'
    };
  }

  const requiredKeys = [
    'ltp',
    'previousClose',
    'open',
    'gapPercent',
    'ema200',
    'vwap',
    'oiChangePercent', // Can be null for non-FNO stocks
    'pivotR4',
    'pivotS4',
    'firstCandle1Color',
    'firstCandle2Color',
    'volumeSpikeMultiple',
    'deliveryTrend',
    'lastWeekStructure',
    'sectorStrength',
    'newsSentiment'
  ];

  const missing = [];

  requiredKeys.forEach(key => {
    const value = snapshot[key];
    
    // Check for null, undefined, or invalid values
    if (value === null || value === undefined) {
      // Special case: oiChangePercent can be null for non-FNO stocks
      if (key === 'oiChangePercent') {
        // Allow null for non-FNO stocks
        return;
      }
      missing.push(key);
    }
    
    // Check for NaN
    if (typeof value === 'number' && isNaN(value)) {
      missing.push(key);
    }
  });

  return {
    isValid: missing.length === 0,
    missingFields: missing,
    reason: missing.length > 0 
      ? `Missing or invalid fields: ${missing.join(', ')}`
      : 'All required fields present'
  };
}

module.exports = {
  validateSnapshot
};

