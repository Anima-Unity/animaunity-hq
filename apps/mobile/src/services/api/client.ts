import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// ─────────────────────────────────────────────
// REQUEST INTERCEPTOR — inject JWT token
// ─────────────────────────────────────────────
api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ─────────────────────────────────────────────
// RESPONSE INTERCEPTOR — silent refresh on 401/403
// ─────────────────────────────────────────────
let isRefreshing = false;
let failedQueue: Array<{ resolve: Function; reject: Function }> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) reject(error);
    else resolve(token);
  });
  failedQueue = [];
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;
    const data = error.response?.data;
    
    // ─────────────────────────────────────────────
    // NEW: Handle RFC 7807 & Optimistic Locking (HTTP 409)
    // ─────────────────────────────────────────────
    if (status === 409) {
      console.warn('// CONFLICT DETECTED:', data?.detail || 'Data has been modified by another request.');
      // Opsi: Nanti bisa lempar event trigger untuk menampilkan BrutalistModal di UI
    }

    if (data && data.type && data.title) {
      console.error(`[API ERROR] ${data.title}: ${data.detail}`);
    }
    // ─────────────────────────────────────────────


    const isAuthEndpoint =
      originalRequest?.url?.includes('/auth/login') ||
      originalRequest?.url?.includes('/auth/refresh') ||
      originalRequest?.url?.includes('/auth/oauth2');

    if ((status !== 401 && status !== 403) || originalRequest._retry || isAuthEndpoint) {
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      })
        .then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        })
        .catch((err) => Promise.reject(err));
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      console.log('🔄 TOKEN EXPIRED — attempting silent refresh...');

      const refreshToken = await SecureStore.getItemAsync('refresh_token');
      console.log('📦 REFRESH TOKEN:', refreshToken ? 'EXISTS' : 'NULL');

      if (!refreshToken) throw new Error('No refresh token available');

      // ✅ snake_case sesuai @JsonProperty backend
      const response = await axios.post(`${API_URL}/auth/refresh`, {
        refresh_token: refreshToken,
      });

      // ✅ snake_case sesuai response backend
      const { access_token, refresh_token: new_refresh_token } = response.data.data;

      await SecureStore.setItemAsync('auth_token', access_token);

      // ✅ Hanya update jika backend return refresh token baru (token rotation)
      if (new_refresh_token) {
        await SecureStore.setItemAsync('refresh_token', new_refresh_token);
      }

      const { useAuthStore } = require('@/store/useAuthStore');
      useAuthStore.getState().setToken(access_token);

      console.log('✅ TOKEN REFRESHED — retrying original request');
      processQueue(null, access_token);
      originalRequest.headers.Authorization = `Bearer ${access_token}`;
      return api(originalRequest);
    } catch (refreshError: any) {
      console.log('❌ REFRESH FAILED —', refreshError?.message);
      processQueue(refreshError, null);

      const { useAuthStore } = require('@/store/useAuthStore');
      await useAuthStore.getState().logout();

      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);

export const API_BASE_URL = API_URL;