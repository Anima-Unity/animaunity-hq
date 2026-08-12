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
// RESPONSE INTERCEPTOR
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

// ─── Helper: force logout + redirect ke onboarding ───
const forceLogoutDeactivated = async () => {
  await SecureStore.deleteItemAsync('auth_token');
  await SecureStore.deleteItemAsync('refresh_token');
  await SecureStore.deleteItemAsync('mfa_session_verified');
  await SecureStore.deleteItemAsync('auth_provider');

  // Lazy import untuk hindari circular dependency
  const { useAuthStore } = require('@/store/useAuthStore');
  useAuthStore.setState({ token: null, user: null, authProvider: null });

  const { router } = require('expo-router');
  router.replace({
    pathname: '/onboarding',
    params: { reason: 'deactivated' },
  });
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;
    const data = error.response?.data;

    // ─── RFC 7807 error logging ───
    if (data && data.type && data.title) {
      console.error(`[API ERROR] ${data.title}: ${data.detail}`);
    }

    // ─── HTTP 409 Optimistic Locking ───
    if (status === 409) {
      console.warn('// CONFLICT DETECTED:', data?.detail || 'Data modified by another request.');
    }

    // ─────────────────────────────────────────────
    // ✅ ENTERPRISE: Handle akun deactivated (401)
    // Cek SEBELUM refresh token flow
    // ─────────────────────────────────────────────
    const isDeactivated =
      status === 401 &&
      (data?.error?.toLowerCase().includes('deactivated') ||
        data?.detail?.toLowerCase().includes('deactivated') ||
        data?.message?.toLowerCase().includes('deactivated'));

    if (isDeactivated) {
      console.warn('🚫 ACCOUNT DEACTIVATED — force logout');
      processQueue(error, null);
      isRefreshing = false;
      await forceLogoutDeactivated();
      return Promise.reject(error);
    }

    // ─────────────────────────────────────────────
    // Skip refresh untuk auth endpoints (TAMBAHKAN LOGOUT DISINI)
    // ─────────────────────────────────────────────
    const isAuthEndpoint =
      originalRequest?.url?.includes('/auth/login') ||
      originalRequest?.url?.includes('/auth/refresh') ||
      originalRequest?.url?.includes('/auth/oauth2') ||
      originalRequest?.url?.includes('/auth/logout'); // <-- TAMBAHKAN INI

    if ((status !== 401 && status !== 403) || originalRequest._retry || isAuthEndpoint) {
      return Promise.reject(error);
    }

    // ─────────────────────────────────────────────
    // Silent token refresh
    // ─────────────────────────────────────────────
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

      // Memanggil Axios global tanpa interceptor untuk refresh
      const response = await axios.post(`${API_URL}/auth/refresh`, {
        refresh_token: refreshToken,
      });

      const { access_token, refresh_token: new_refresh_token } = response.data.data;

      await SecureStore.setItemAsync('auth_token', access_token);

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

      // Eksekusi logout untuk hapus semua state & storage lokal
      const { useAuthStore } = require('@/store/useAuthStore');
      await useAuthStore.getState().logout();

      // PENTING: Redirect user ke halaman login / onboarding secara paksa
      const { router } = require('expo-router');
      setTimeout(() => {
        // Sesuaikan '/login' atau '/(auth)/login' sesuai dengan struktur route Expo Router Anda
        router.replace('/login'); 
      }, 0);

      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }

    
    
    
    
    
  }
);

export const API_BASE_URL = API_URL;
