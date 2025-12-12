// API utility สำหรับเรียก backend APIs พร้อม token
export async function apiCall(endpoint: string, options: RequestInit = {}) {
  const token = document.cookie
    .split('; ')
    .find(row => row.startsWith('backend_token='))
    ?.split('=')[1];

  const config: RequestInit = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    },
  };

  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${endpoint}`, config);
  
  if (!response.ok) {
    throw new Error(`API call failed: ${response.statusText}`);
  }
  
  return response.json();
}

// Helper functions
export const api = {
  get: (endpoint: string) => apiCall(endpoint, { method: 'GET' }),
  post: (endpoint: string, data: any) => apiCall(endpoint, { 
    method: 'POST', 
    body: JSON.stringify(data) 
  }),
  put: (endpoint: string, data: any) => apiCall(endpoint, { 
    method: 'PUT', 
    body: JSON.stringify(data) 
  }),
  delete: (endpoint: string) => apiCall(endpoint, { method: 'DELETE' }),
};