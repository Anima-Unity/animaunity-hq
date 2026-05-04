// utils/api.ts
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

// Tembak langsung ke IP Termux wlan0 lu
const API_URL = 'http://192.168.1.230:8000/api/v1'; 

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
