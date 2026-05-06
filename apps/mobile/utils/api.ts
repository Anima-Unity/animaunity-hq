// utils/api.ts
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import Constants from 'expo-constants';

// Ambil API URL dari app.json (extra.apiUrl)
// Fallback ke localhost untuk development
const API_URL = Constants.expoConfig?.extra?.apiUrl || 'http://localhost:8000/api/v1';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Export API_URL untuk use di komponen lain jika needed
export const API_BASE_URL = API_URL;