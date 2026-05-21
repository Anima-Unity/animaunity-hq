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

interface ResetPasswordPayload {
  token: string;
  new_password: string;
  new_password_confirmation: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isMfaRequired: boolean;
  login: (email: string, password: string) => Promise<{ mfaRequired: boolean }>;
  verifyMfa: (email: string, password: string, mfaCode: string) => Promise<void>;
  resetMfaState: () => void;
  register: (name: string, email: string, password: string, passwordConfirmation: string) => Promise<any>;
  forgotPassword: (email: string) => Promise<any>;
  resetPassword: (payload: ResetPasswordPayload) => Promise<any>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isLoading: false,
  isMfaRequired: false,

  login: async (email, password) => {
    set({ isLoading: true, isMfaRequired: false });
    try {
      const response = await api.post('/auth/login', { email, password });
      
      // Jika user tidak mengaktifkan MFA, backend langsung return token
      const { token, user } = response.data;
      await SecureStore.setItemAsync('auth_token', token);
      set({ token, user, isLoading: false, isMfaRequired: false });
      
      return { mfaRequired: false };
    } catch (error: any) {
      set({ isLoading: false });
      
      const errorMessage = error.response?.data?.message || error.message || '';
      if (errorMessage.toLowerCase().includes('mfa code required') || error.response?.status === 428) {
        set({ isMfaRequired: true });
        return { mfaRequired: true };
      }
      
      throw errorMessage || 'Gagal terhubung ke server.';
    }
  },

  verifyMfa: async (email, password, mfaCode) => {
    set({ isLoading: true });
    try {
      // Mengirimkan full payload: email, password, dan mfa_code sesuai spec backend
      const response = await api.post('/auth/login', { 
        email, 
        password, 
        mfa_code: mfaCode 
      });
      
      // Response terurai langsung di root object sesuai json yang kamu kirim
      const { token, user } = response.data;

      await SecureStore.setItemAsync('auth_token', token);
      set({ token, user, isLoading: false, isMfaRequired: false });
    } catch (error: any) {
      set({ isLoading: false });
      throw error.response?.data?.message || error.message || 'Kode MFA tidak valid.';
    }
  },

  resetMfaState: () => {
    set({ isMfaRequired: false });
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
      set({ isLoading: false });
      return response.data; 
    } catch (error: any) {
      set({ isLoading: false });
      if (error.response?.data?.errors) {
        const firstKey = Object.keys(error.response.data.errors)[0];
        throw new Error(error.response.data.errors[firstKey][0]);
      }
      throw new Error(error.response?.data?.message || error.message || 'Gagal terhubung ke server.');
    }
  },

  forgotPassword: async (email) => {
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/password/forgot', { email });
      set({ isLoading: false });
      return response.data;
    } catch (error: any) {
      set({ isLoading: false });
      throw new Error(error.response?.data?.message || error.message || 'Gagal mengirim sinyal pemulihan.');
    }
  },

  resetPassword: async (payload) => {
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/password/reset', payload);
      set({ isLoading: false });
      return response.data;
    } catch (error: any) {
      set({ isLoading: false });
      throw new Error(error.response?.data?.message || error.message || 'Gagal memperbarui access code.');
    }
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (e) {
      console.log('Logout API error, cleaning local storage anyway.');
    } finally {
      await SecureStore.deleteItemAsync('auth_token');
      set({ token: null, user: null, isMfaRequired: false });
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
