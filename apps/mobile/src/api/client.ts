import axios from 'axios';
import { API_BASE_URL } from '../config';
import { secureStorage } from '../services/secureStorage';
import { useAuthStore } from '../store/authStore';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15_000,
});

apiClient.interceptors.request.use(async (config) => {
  const token = await secureStorage.getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await secureStorage.clearToken();
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);
