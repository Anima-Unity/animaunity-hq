import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { api } from '@/utils/api';
import { checkVerificationStatus } from '@/services/verification';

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
  isEmailVerified: boolean | null;
  login: (email: string, password: string) => Promise<{ needsVerification: boolean }>;
  register: (name: string, email: string, password: string, passwordConfirmation: string) => Promise<{ needsVerification: boolean }>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  checkEmailVerification: () => Promise<boolean>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isLoading: false,
  isEmailVerified: null,

  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const response = await api.post('/login', { email, password });
      const { token, user } = response.data;

      await SecureStore.setItemAsync('auth_token', token);
      set({ token, user, isLoading: false });

      // Cek apakah email sudah terverifikasi
      const isVerified = user.email_verified_at ? true : false;
      set({ isEmailVerified: isVerified });

      return { needsVerification: !isVerified };
    } catch (error: any) {
      set({ isLoading: false });
      throw error.response?.data?.message || 'Gagal terhubung ke server.';
    }
  },

  // Register action — konsisten dengan login, pakai set() dari dalam store
  register: async (name, email, password, passwordConfirmation) => {
    set({ isLoading: true });
    try {
      const response = await api.post('/register', {
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
      });
      const { token, user } = response.data;

      await SecureStore.setItemAsync('auth_token', token);
      set({ token, user, isLoading: false, isEmailVerified: false });

      // Setelah register, email belum terverifikasi
      return { needsVerification: true };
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
        const user = response.data.user;
        const isVerified = user.email_verified_at ? true : false;
        set({ token, user, isLoading: false, isEmailVerified: isVerified });
      } catch {
        // Token invalid atau expired
        await SecureStore.deleteItemAsync('auth_token');
        set({ token: null, user: null, isLoading: false, isEmailVerified: null });
      }
    } else {
      set({ isLoading: false });
    }
  },

  checkEmailVerification: async () => {
    try {
      const response = await api.get('/verification-notice');
      const data = response.data.data;
      const isVerified = !data.needs_verification;
      set({ isEmailVerified: isVerified, user: data.user });
      return isVerified;
    } catch (error) {
      return false;
    }
  },
}));
