// store/useAuthStore.ts
import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { api } from '@/utils/api';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  email_verified_at: string | null;
  created_at: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  // Mengembalikan Promise<any> agar data response sukses bisa dibaca di UI RegisterScreen
  register: (name: string, email: string, password: string, passwordConfirmation: string) => Promise<any>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isLoading: false,

  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, user } = response.data;

      await SecureStore.setItemAsync('auth_token', token);
      set({ token, user, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false });
      throw error.response?.data?.message || error.message || 'Gagal terhubung ke server.';
    }
  },

  register: async (name, email, password, passwordConfirmation) => {
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/register', {
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
      });

      // FIX: Jangan coba-coba ambil token atau set SecureStore di sini!
      // Response register saat ini tidak memberikan token karena status akun pending verification.
      
      set({ isLoading: false });
      
      // Kembalikan data response (termasuk message sukses backend) ke UI Screen
      return response.data; 
    } catch (error: any) {
      set({ isLoading: false });

      if (error.response?.data?.errors) {
        const firstKey = Object.keys(error.response.data.errors)[0];
        throw new Error(error.response.data.errors[firstKey][0]);
      }
      
      // Bungkus dengan instance Error yang konsisten
      throw new Error(error.response?.data?.message || error.message || 'Gagal terhubung ke server.');
    }
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (e) {
      console.log('Logout API error, cleaning local storage anyway.');
    } finally {
      await SecureStore.deleteItemAsync('auth_token');
      set({ token: null, user: null });
    }
  },

  checkAuth: async () => {
    set({ isLoading: true });
    const token = await SecureStore.getItemAsync('auth_token');
    if (token) {
      try {
        const response = await api.get('/auth/me');
        set({ token, user: response.data.user, isLoading: false });
      } catch {
        await SecureStore.deleteItemAsync('auth_token');
        set({ token: null, user: null, isLoading: false });
      }
    } else {
      set({ isLoading: false });
    }
  },
}));
