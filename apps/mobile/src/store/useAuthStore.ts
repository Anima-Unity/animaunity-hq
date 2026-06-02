import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { api } from '@/services/api/client';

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
  authProvider: string | null;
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
  setToken: (token: string) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  authProvider: null,
  isLoading: false,

  updateUserConfig: (updatedUser) => set({ user: updatedUser }),
  setAuthSession: (token, user) => set({ token, user }),
  setToken: (token) => set({ token }),

  login: async (email, password) => {
    set({ isLoading: true });

    const { useSecurityStore } = require('./useSecurityStore');
    const securityStore = useSecurityStore.getState();
    securityStore.resetMfaState();

    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, refresh_token, user } = response.data;

      await SecureStore.setItemAsync('auth_token', token);
      await SecureStore.setItemAsync('refresh_token', refresh_token);

      const mfaRes = await api.get('/auth/mfa/status');

      securityStore.setSecurityState({
        mfaEnabled: mfaRes.data.data.enabled,
        mfaVerified: mfaRes.data.data.verified,
      });

      set({ token, user, authProvider: 'email', isLoading: false });
      return { mfaRequired: false };
    } catch (error: any) {
      set({ isLoading: false });
      const errMsg = error.response?.data?.message || error.message;

      if (errMsg && errMsg.toLowerCase().includes('mfa')) {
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

    const { useSecurityStore } = require('./useSecurityStore');
    const securityStore = useSecurityStore.getState();
    securityStore.resetMfaState();

    try {
      const response = await api.post('/auth/oauth2/login', {
        provider,
        id_token: idToken,
      });

      const { token, refresh_token } = response.data;

      await SecureStore.setItemAsync('auth_token', token);
      await SecureStore.setItemAsync('refresh_token', refresh_token);
      await SecureStore.setItemAsync('auth_provider', provider);

      // ✅ GANTI: pakai /users/me/profile untuk dapat avatar_url
      const profileResponse = await api.get('/users/me/profile');
      const user = profileResponse.data.data;

      const mfaResponse = await api.get('/auth/mfa/status');
      const mfaEnabled = mfaResponse.data.data.enabled;

      securityStore.setSecurityState({
        mfaEnabled,
        mfaVerified: false,
      });

      if (mfaEnabled) {
        await SecureStore.deleteItemAsync('mfa_session_verified');
        set({ token, user, authProvider: provider, isLoading: false });
        securityStore.setSecurityState({ isMfaRequired: true });
        return { mfaRequired: true };
      }

      set({ token, user, authProvider: provider, isLoading: false });
      return { mfaRequired: false };
    } catch (error: any) {
      set({ isLoading: false });
      throw new Error(
        error.response?.data?.message || error.message || 'Gagal otentikasi dengan Google.'
      );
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
      set({ isLoading: false });
      return response.data;
    } catch (error: any) {
      set({ isLoading: false });
      if (error.response?.data?.errors) {
        const firstKey = Object.keys(error.response.data.errors)[0];
        throw new Error(error.response.data.errors[firstKey][0]);
      }
      throw new Error(
        error.response?.data?.message || error.message || 'Gagal terhubung ke server.'
      );
    }
  },

  logout: async () => {
    const { useSecurityStore } = require('./useSecurityStore');
    const securityStore = useSecurityStore.getState();

    try {
      const refreshToken = await SecureStore.getItemAsync('refresh_token');
      if (refreshToken) {
        await api.post('/auth/revoke', { refreshToken });
      }
      await api.post('/auth/logout');
    } catch (e) {
      // ✅ Ubah console.log menjadi console.warn agar lebih informatif tanpa menghentikan alur aplikasi
      console.warn('Logout session invalidated on client, server token clearance skipped.');
    } finally {
      // ✅ Status lokal dipastikan HILANG MUTLAK, sehingga user aman & sukses ter-logout secara visual
      await SecureStore.deleteItemAsync('auth_token');
      await SecureStore.deleteItemAsync('refresh_token');
      await SecureStore.deleteItemAsync('mfa_session_verified');
      await SecureStore.deleteItemAsync('auth_provider');
      set({ token: null, user: null, authProvider: null });
      securityStore.setSecurityState({
        mfaEnabled: false,
        mfaVerified: false,
        isMfaRequired: false,
        pendingEmail: null,
      });
    }
  },

  checkAuth: async () => {
    set({ isLoading: true });
    const token = await SecureStore.getItemAsync('auth_token');

    const { useSecurityStore } = require('./useSecurityStore');
    const securityStore = useSecurityStore.getState();

    if (token) {
      try {
        // ✅ GANTI: pakai /users/me/profile → response.data.data (ada avatar_url)
        const profileResponse = await api.get('/users/me/profile');
        const user = profileResponse.data.data;

        const mfaResponse = await api.get('/auth/mfa/status');
        const mfaEnabled = mfaResponse.data.data.enabled;
        const authProvider = await SecureStore.getItemAsync('auth_provider');

        let mfaVerified = false;
        if (mfaEnabled) {
          const localFlag = await SecureStore.getItemAsync('mfa_session_verified');
          mfaVerified = localFlag === 'true';

          if (!mfaVerified) {
            securityStore.setSecurityState({ isMfaRequired: true });
          }
        }

        securityStore.setSecurityState({ mfaEnabled, mfaVerified });
        set({ token, user, authProvider, isLoading: false });
      } catch {
        await SecureStore.deleteItemAsync('auth_token');
        await SecureStore.deleteItemAsync('refresh_token');
        await SecureStore.deleteItemAsync('mfa_session_verified');
        await SecureStore.deleteItemAsync('auth_provider');
        set({ token: null, user: null, authProvider: null, isLoading: false });
        securityStore.setSecurityState({ mfaEnabled: false, mfaVerified: false });
      }
    } else {
      set({ isLoading: false });
    }
  },

  resendEmailVerification: async (email: string) => {
    try {
      const response = await api.post('/auth/email/resend', { email });
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || error.message || 'Gagal mengirim ulang email verifikasi.'
      );
    }
  },
}));
