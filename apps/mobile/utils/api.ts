// utils/api.ts
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

// Membaca variabel EXPO_PUBLIC_API_URL dari file .env secara otomatis
const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Interceptor untuk menyisipkan JWT Token di setiap request secara otomatis
api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const API_BASE_URL = API_URL;
