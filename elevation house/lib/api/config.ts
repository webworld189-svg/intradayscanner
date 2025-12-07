// API Configuration
// Add your actual API endpoints here

export const API_CONFIG = {
  // Base URL for all API calls
  BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.houseplan.com',
  
  // API Endpoints
  ENDPOINTS: {
    // 2D Floor Plan Generation
    FLOOR_PLAN_2D: '/api/v1/floor-plan/2d',
    
    // 3D Model Generation
    MODEL_3D: '/api/v1/model/3d',
    
    // 3D Elevation Generation
    ELEVATION_3D: '/api/v1/elevation/3d',
    
    // Photo to 3D Elevation
    PHOTO_TO_ELEVATION: '/api/v1/elevation/photo',
    
    // AutoCAD Export
    AUTOCAD_EXPORT: '/api/v1/export/autocad',
    
    // Payment Gateway
    PAYMENT: '/api/v1/payment/process',
  },
  
  // API Keys (Add your actual keys)
  API_KEY: process.env.NEXT_PUBLIC_API_KEY || '',
  
  // Timeout settings
  TIMEOUT: 30000, // 30 seconds
};

// Helper function to make API calls
export async function apiCall(
  endpoint: string,
  options: RequestInit = {}
): Promise<Response> {
  const url = `${API_CONFIG.BASE_URL}${endpoint}`;
  
  const defaultHeaders: HeadersInit = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${API_CONFIG.API_KEY}`,
  };
  
  const response = await fetch(url, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
    signal: AbortSignal.timeout(API_CONFIG.TIMEOUT),
  });
  
  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }
  
  return response;
}

// Example usage:
// const response = await apiCall(API_CONFIG.ENDPOINTS.FLOOR_PLAN_2D, {
//   method: 'POST',
//   body: JSON.stringify(data),
// });

