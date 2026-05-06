import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { router } from 'expo-router';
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
  register: (name: string, email: string, password: string, passwordConfirmation: string) => Promise<void>;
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
      const response = await api.post('/login', { email, password });
      const { token, user } = response.data;

      await SecureStore.setItemAsync('auth_token', token);
      set({ token, user, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false });
      
      // Cek jika error karena belum verifikasi email
      const responseData = error.response?.data;
      if (responseData?.success === false && responseData?.data?.needs_verification === true) {
        // Redirect ke verification screen dengan user_id
        const userId = responseData.data.user_id;
        throw { 
          needsVerification: true, 
          userId: userId,
          message: responseData?.message || 'Email belum terverifikasi'
        };
      }
      
      // Ambil pesan error pertama dari Laravel Validator
      if (error.response?.data?.errors) {
        const firstKey = Object.keys(error.response.data.errors)[0];
        throw error.response.data.errors[firstKey][0];
      }
      throw error.response?.data?.message || 'Gagal terhubung ke server.';
    }
  },

  // Register action
  register: async (name, email, password, passwordConfirmation) => {
    set({ isLoading: true });
    try {
      const response = await api.post('/register', {
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
      });
      const { token, user, data } = response.data;

      // Simpan token DAN user ke store
      // User bisa akses verification screen meski belum verified
      await SecureStore.setItemAsync('auth_token', token);
      set({ token, user, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false });

      // Ambil pesan error pertama dari Laravel Validator
      if (error.response?.data?.errors) {
        const firstKey = Object.keys(error.response.data.errors)[0];
        throw error.response.data.errors[firstKey][0];
      }
      throw error.response?.data?.message || 'Gagal terhubung ke server.';
    }
  },

  logout: async () => {
    try {
      await api.post('/logout');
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
        const response = await api.get('/me');
        set({ token, user: response.data.user, isLoading: false });
      } catch {
        // Token invalid atau expired
        await SecureStore.deleteItemAsync('auth_token');
        set({ token: null, user: null, isLoading: false });
      }
    } else {
      set({ isLoading: false });
    }
  },
}));