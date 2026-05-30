import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { api } from '@/utils/api';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  email_verified_at: string | null;
  created_at: string;
  avatar_url?: string | null;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;

  // ⚙️ CORE SESSION
  login: (email: string, password: string) => Promise<any>;
  loginWithOAuth: (provider: string, idToken: string) => Promise<any>;
  register: (name: string, email: string, password: string, passwordConfirmation: string) => Promise<any>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  resendEmailVerification: (email: string) => Promise<any>;

  // 🤝 HELPER UNTUK STORE LAIN
  updateUserConfig: (updatedUser: User) => void;
  setAuthSession: (token: string, user: User) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isLoading: false,

  updateUserConfig: (updatedUser) => set({ user: updatedUser }),
  setAuthSession: (token, user) => set({ token, user }),

  login: async (email, password) => {
    set({ isLoading: true });
    
    // ✅ LAZY REQUIRE: Panggil SecurityStore hanya saat fungsi ini dieksekusi
    const { useSecurityStore } = require('./useSecurityStore');
    const securityStore = useSecurityStore.getState();
    securityStore.resetMfaState();

    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, user } = response.data;
      await SecureStore.setItemAsync('auth_token', token);

      const mfaRes = await api.get('/auth/mfa/status');
      
      // Sinkronisasi ke Security Store
      securityStore.setSecurityState({
        mfaEnabled: mfaRes.data.data.enabled,
        mfaVerified: mfaRes.data.data.verified,
      });

      set({ token, user, isLoading: false });
      return { mfaRequired: false };
    } catch (error: any) {
      set({ isLoading: false });
      const errMsg = error.response?.data?.message || error.message;

      if (errMsg && errMsg.toLowerCase().includes('mfa')) {
        // ✅ PASTIKAN SECURITY STORE TERPANGGIL LAGI DI DALAM CATCH
        const { useSecurityStore } = require('./useSecurityStore');
        const securityStore = useSecurityStore.getState();
        securityStore.setSecurityState({ isMfaRequired: true, pendingEmail: email });
        return { mfaRequired: true };
      }
      throw new Error(errMsg || 'Gagal terhubung ke server.');
    }
  },
  
  loginWithOAuth: async (provider, idToken) => {
    set({ isLoading: true });
    
    // ✅ LAZY REQUIRE (Mencegah Require Cycle)
    const { useSecurityStore } = require('./useSecurityStore');
    const securityStore = useSecurityStore.getState();
    securityStore.resetMfaState();

    try {
      // Tembak endpoint yang ada di screenshot lo
      const response = await api.post('/auth/oauth2/login', { 
        provider: provider, 
        id_token: idToken 
      });
      
      const { token, user } = response.data;
      await SecureStore.setItemAsync('auth_token', token);

      // Sinkronisasi status keamanan (Asumsi: Google Auth sudah terverifikasi)
      securityStore.setSecurityState({
        mfaEnabled: false, // Sesuaikan jika backend lo wajibkan MFA setelah Google Login
        mfaVerified: true,
      });

      set({ token, user, isLoading: false });
      return { mfaRequired: false };
    } catch (error: any) {
      set({ isLoading: false });
      throw new Error(error.response?.data?.message || error.message || 'Gagal otentikasi dengan Google.');
    }
  },


  register: async (name, email, password, passwordConfirmation) => {
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/register', { name, email, password, password_confirmation: passwordConfirmation });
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

  logout: async () => {
    // ✅ LAZY REQUIRE
    const { useSecurityStore } = require('./useSecurityStore');
    const securityStore = useSecurityStore.getState();
    
    try { await api.post('/auth/logout'); } catch (e) { console.log('Logout API error'); }
    finally {
      await SecureStore.deleteItemAsync('auth_token');
      set({ token: null, user: null });
      securityStore.setSecurityState({ mfaEnabled: false, mfaVerified: false, isMfaRequired: false, pendingEmail: null });
    }
  },

  checkAuth: async () => {
    set({ isLoading: true });
    const token = await SecureStore.getItemAsync('auth_token');
    
    // ✅ LAZY REQUIRE
    const { useSecurityStore } = require('./useSecurityStore');
    const securityStore = useSecurityStore.getState();

    if (token) {
      try {
        const profileResponse = await api.get('/auth/me');
        const mfaResponse = await api.get('/auth/mfa/status');

        securityStore.setSecurityState({
            mfaEnabled: mfaResponse.data.data.enabled,
            mfaVerified: mfaResponse.data.data.verified,
        });

        set({ token, user: profileResponse.data.user, isLoading: false });
      } catch {
        await SecureStore.deleteItemAsync('auth_token');
        set({ token: null, user: null, isLoading: false });
        securityStore.setSecurityState({ mfaEnabled: false, mfaVerified: false });
      }
    } else {
      set({ isLoading: false });
    }
  },

  resendEmailVerification: async (email: string) => {
    try { const response = await api.post('/auth/email/resend', { email }); return response.data; }
    catch (error: any) { throw new Error(error.response?.data?.message || error.message || 'Gagal mengirim ulang email verifikasi.'); }
  }
}));
