// ===============================
// API HANDLER FOR REACT
// ===============================

const API_BASE_URL = "http://localhost:5000/api";

// Query string helper
export function toQuery(params = {}) {
  const valid = Object.entries(params).filter(
    ([, v]) => v !== undefined && v !== null && v !== ""
  );
  if (!valid.length) return "";
  return "?" + new URLSearchParams(Object.fromEntries(valid)).toString();
}

// Generic API function
export async function apiCall(endpoint, options = {}, defaultValue = null) {
  try {
    const res = await fetch(API_BASE_URL + endpoint, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });

    if (!res.ok) {
      console.error("API ERROR:", endpoint, res.status);
      return defaultValue;
    }

    const data = await res.json();
    return data ?? defaultValue;
  } catch (e) {
    console.error("API FAILED:", endpoint, e);
    return defaultValue;
  }
}

// Specific API functions
export async function loadRealGainers(params = {}) {
  return apiCall(
    `/scanner/real-gainers${toQuery(params)}`,
    {},
    { success: true, data: { all: [] } }
  );
}

export async function loadRealLosers(params = {}) {
  return apiCall(
    `/scanner/real-losers${toQuery(params)}`,
    {},
    { success: true, data: { all: [] } }
  );
}

export async function loadPossibleGainers(params = {}) {
  return apiCall(
    `/scanner/possible-gainers${toQuery(params)}`,
    {},
    { success: true, data: { all: [] } }
  );
}

export async function loadPossibleLosers(params = {}) {
  return apiCall(
    `/scanner/possible-losers${toQuery(params)}`,
    {},
    { success: true, data: { all: [] } }
  );
}

export async function loadHeatmap(params = {}) {
  return apiCall(
    `/heatmap${toQuery(params)}`,
    {},
    { success: true, data: { all: [] } }
  );
}

export async function loadIndices() {
  return apiCall("/indices/all", {}, { success: false, data: { nifty: null, banknifty: null } });
}

export async function loadFuturesOI() {
  return apiCall("/indices/futures-oi", {}, { success: false, data: {} });
}

export async function loadPrivateStrategyPrices() {
  return apiCall("/private-strategy/live-prices", {}, { success: false, prices: [] });
}

export async function loadPrivateStrategyHistory() {
  return apiCall("/private-strategy/history", {}, { success: false, history: [] });
}

export async function apiCallWithUser(endpoint, options = {}) {
  const userId = localStorage.getItem('userId') || `user_${Date.now()}`;
  return apiCall(endpoint, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'user-id': userId,
      ...options.headers
    }
  });
}
