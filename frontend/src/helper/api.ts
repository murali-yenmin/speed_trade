import axios from 'axios';

const BASE_URL = process.env.REACT_APP_BASE_URL || 'http://localhost:3000/api/v1/';

// Create axios instance with baseURL
const api = axios.create({
  baseURL: BASE_URL,  // <- automatically prepends this to all requests
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      switch (error.response.status) {
        case 401:
          console.error('Unauthorized, redirecting to login...');
          break;
        case 403:
          console.error('Forbidden: You do not have permission.');
          break;
        case 404:
          console.error('Not Found: The requested resource was not found.');
          break;
        case 500:
          console.error('Internal Server Error.');
          break;
        default:
          console.error(`API Error: ${error.response.status} - ${error.response.data?.message || error.message}`);
      }
    } else if (error.request) {
      console.error('No response received from server.');
    } else {
      console.error('Error setting up API request:', error.message);
    }
    return Promise.reject(error);
  }
);

// Reusable API methods
export const get = (url: string, params?: object) => api.get(url, { params });
export const post = (url: string, data?: object) => api.post(url, data);
export const put = (url: string, data?: object) => api.put(url, data);
export const del = (url: string, params?: object) => api.delete(url, { params });

export default api;