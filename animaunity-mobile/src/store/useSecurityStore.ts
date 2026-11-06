import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { api } from '@/services/api/client';


interface MfaSetupResponse {
  secret: string;
  qr_code_url: string;
  enabled: boolean;
}

interface SecurityState {
  isLoading: boolean;
  mfaEnabled: boolean;
  mfaVerified: boolean;
  isMfaRequired: boolean;
  pendingEmail: string | null;

  // Setters
  setSecurityState: (state: Partial<SecurityState>) => void;
  resetMfaState: () => void;

  // Password Recovery
  forgotPassword: (email: string) => Promise<any>;
  resetPassword: (token: string, newPassword: string, newPasswordConfirmation: string) => Promise<any>;
  changePassword: (oldPassword: string, newPassword: string, confirmPassword: string) => Promise<any>;

  // MFA Operations
  setupMfa: () => Promise<MfaSetupResponse>;
  verifyMfa: (arg1: string, arg2?: string, arg3?: string) => Promise<any>;
  requestMfaReset: () => Promise<any>;
  verifyMfaReset: (otpCode: string) => Promise<any>;
}

export const useSecurityStore = create<SecurityState>((set, get) => ({
  isLoading: false,
  mfaEnabled: false,
  mfaVerified: false,
  isMfaRequired: false,
  pendingEmail: null,

  setSecurityState: (newState) => set((state) => ({ ...state, ...newState })),
  resetMfaState: () => set({ isMfaRequired: false, pendingEmail: null }),

  forgotPassword: async (email: string) => {
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/password/forgot', { email });
      set({ isLoading: false });
      return response.data;
    } catch (error: any) {
      set({ isLoading: false });
      throw new Error(
        error.response?.data?.detail || error.message || 'Gagal mengirim email reset password.'
      );
    }
  },

  resetPassword: async (token: string, newPassword: string, newPasswordConfirmation: string) => {
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/password/reset', {
        token,
        new_password: newPassword,
        new_password_confirmation: newPasswordConfirmation,
      });
      set({ isLoading: false });
      return response.data;
    } catch (error: any) {
      set({ isLoading: false });
      if (error.response?.data?.errors) {
        const firstKey = Object.keys(error.response.data.errors)[0];
        throw new Error(error.response.data.errors[firstKey][0]);
      }
      throw new Error(error.response?.data?.detail || 'Gagal mereset kata sandi.');
    }
  },
  
  changePassword: async (oldPassword: string, newPassword: string, confirmPassword: string) => {
    set({ isLoading: true });
    try {
      // Menembak endpoint PUT yang baru kita buat di backend
      const response = await api.put('/users/me/account/password', {
        old_password: oldPassword,
        new_password: newPassword,
        confirm_password: confirmPassword,
      });
      set({ isLoading: false });
      return response.data;
    } catch (error: any) {
      set({ isLoading: false });
      // Menangkap error validasi dari GlobalExceptionHandler (422)
      if (error.response?.data?.errors) {
        const firstKey = Object.keys(error.response.data.errors)[0];
        throw new Error(error.response.data.errors[firstKey][0]);
      }
      // Menangkap error logic (400, 401)
      throw new Error(error.response?.data?.detail || error.response?.data?.message || 'Gagal mengubah kata sandi.');
    }
  },


  setupMfa: async () => {
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/mfa/setup');
      const targetData = response.data.data ? response.data.data : response.data;
      if (!targetData || !targetData.secret || !targetData.qr_code_url)
        throw new Error('Struktur payload error.');
      set({ isLoading: false });
      return {
        secret: targetData.secret,
        qr_code_url: targetData.qr_code_url,
        enabled: targetData.enabled ?? false,
      };
    } catch (error: any) {
      set({ isLoading: false });
      throw new Error(
        error.response?.data?.message ||
        error.response?.data?.error ||
        'Gagal memicu jabat tangan MFA.'
      );
    }
  },

  verifyMfa: async (arg1, arg2, arg3) => {
    set({ isLoading: true });
    try {
      if (arg2 && arg3) {
        // ✅ JALUR 1: LOGIN + VERIFIKASI MFA (email user)
        const response = await api.post('/auth/login', {
          email: arg1,
          password: arg2,
          code: arg3,
          mfa_code: arg3,
        });

        const { token, refresh_token, user } = response.data;

        if (token && user) {
          await SecureStore.setItemAsync('auth_token', token);
          await SecureStore.setItemAsync('refresh_token', refresh_token); // ✅
          await SecureStore.setItemAsync('mfa_session_verified', 'true');

          const { useAuthStore } = require('./useAuthStore');
          useAuthStore.getState().setAuthSession(token, user);
        }

        set({ mfaEnabled: true, mfaVerified: true, isMfaRequired: false, isLoading: false });
        return response.data;
      } else {
        // ✅ JALUR 2: AKTIVASI / VERIFY MFA DI DALAM APP (OAuth user)
        const response = await api.post('/auth/mfa/verify', { code: arg1 });
        await SecureStore.setItemAsync('mfa_session_verified', 'true'); // ✅
        set({ isLoading: false, mfaEnabled: true, mfaVerified: true });
        return response.data;
      }
    } catch (error: any) {
      set({ isLoading: false });
      throw new Error(
        error.response?.data?.message || error.message || 'Kode otentikasi tidak valid.'
      );
    }
  },

  requestMfaReset: async () => {
    const email = get().pendingEmail;
    if (!email) throw new Error('Email sesi tidak ditemukan. Harap login ulang.');
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/mfa/reset-request', { email });
      set({ isLoading: false });
      return response.data;
    } catch (error: any) {
      set({ isLoading: false });
      throw new Error(
        error.response?.data?.message || 'Gagal mengirim OTP ke email server.'
      );
    }
  },

  verifyMfaReset: async (otpCode: string) => {
    const email = get().pendingEmail;
    if (!email) throw new Error('Email sesi tidak ditemukan. Harap login ulang.');
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/mfa/reset-verify', { email, otp_code: otpCode });
      set({ isLoading: false, mfaVerified: true, isMfaRequired: false });
      return response.data;
    } catch (error: any) {
      set({ isLoading: false });
      throw new Error(
        error.response?.data?.message || 'OTP tidak valid atau sudah hangus.'
      );
    }
  },
}));