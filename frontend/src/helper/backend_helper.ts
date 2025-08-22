import { get, post, put, del } from './api';
import { API_ENDPOINTS } from './backend_url';

// Example API functions
export const auth = {
  login: (credentials: object) => post(API_ENDPOINTS.LOGIN, credentials),
  register: (userData: object) => post(API_ENDPOINTS.REGISTER, userData),
};

export const users = {
  getAllUsers: () => get(API_ENDPOINTS.GET_USERS),
  getUserById: (id: string) => get(`${API_ENDPOINTS.GET_USERS}/${id}`),
  createUser: (userData: object) => post(API_ENDPOINTS.GET_USERS, userData),
  updateUser: (id: string, userData: object) => put(`${API_ENDPOINTS.GET_USERS}/${id}`, userData),
  deleteUser: (id: string) => del(`${API_ENDPOINTS.GET_USERS}/${id}`),
};

// Add more categories of API functions as needed (e.g., products, orders)