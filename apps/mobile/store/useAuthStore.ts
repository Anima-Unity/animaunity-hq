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
  avatar_url?: string | null;
}

interface MfaSetupResponse {
  secret: string;
  qr_code_url: string;
  enabled: boolean;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;

  mfaEnabled: boolean;
  mfaVerified: boolean;
  isMfaRequired: boolean;
  pendingEmail: string | null;

  resetMfaState: () => void;
  login: (email: string, password: string) => Promise<any>;
  register: (name: string, email: string, password: string, passwordConfirmation: string) => Promise<any>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  updateAvatar: (imageUri: string) => Promise<void>;
  
  // 🔑 PASSWORD RECOVERY MODULE
  forgotPassword: (email: string) => Promise<any>;
  resetPassword: (token: string, newPassword: string, newPasswordConfirmation: string) => Promise<any>;

  setupMfa: () => Promise<MfaSetupResponse>;
  verifyMfa: (arg1: string, arg2?: string, arg3?: string) => Promise<any>;
  resendEmailVerification: (email: string) => Promise<any>;
  requestMfaReset: () => Promise<any>;
  verifyMfaReset: (otpCode: string) => Promise<any>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isLoading: false,
  mfaEnabled: false,
  mfaVerified: false,
  isMfaRequired: false,
  pendingEmail: null,

  resetMfaState: () => set({ isMfaRequired: false, pendingEmail: null }),

  login: async (email, password) => {
    set({ isLoading: true, isMfaRequired: false, pendingEmail: null });
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, user } = response.data;
      await SecureStore.setItemAsync('auth_token', token);

      const mfaRes = await api.get('/auth/mfa/status');
      set({
        token,
        user,
        mfaEnabled: mfaRes.data.data.enabled,
        mfaVerified: mfaRes.data.data.verified,
        isLoading: false
      });

      return { mfaRequired: false };
    } catch (error: any) {
      set({ isLoading: false });
      const errMsg = error.response?.data?.message || error.message;

      if (errMsg && errMsg.toLowerCase().includes('mfa')) {
        set({ isMfaRequired: true, pendingEmail: email });
        return { mfaRequired: true };
      }
      throw new Error(errMsg || 'Gagal terhubung ke server.');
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
    try { await api.post('/auth/logout'); } catch (e) { console.log('Logout API error'); }
    finally {
      await SecureStore.deleteItemAsync('auth_token');
      set({ token: null, user: null, mfaEnabled: false, mfaVerified: false, isMfaRequired: false, pendingEmail: null });
    }
  },

  checkAuth: async () => {
    set({ isLoading: true });
    const token = await SecureStore.getItemAsync('auth_token');
    if (token) {
      try {
        const profileResponse = await api.get('/auth/me');
        const mfaResponse = await api.get('/auth/mfa/status');
        set({ 
            token, 
            user: profileResponse.data.user, 
            mfaEnabled: mfaResponse.data.data.enabled, 
            mfaVerified: mfaResponse.data.data.verified, 
            isLoading: false 
        });
      } catch {
        await SecureStore.deleteItemAsync('auth_token');
        set({ token: null, user: null, mfaEnabled: false, mfaVerified: false, isLoading: false });
      }
    } else {
      set({ isLoading: false });
    }
  },

  updateAvatar: async (imageUri: string) => {
    set({ isLoading: true });
    try {
      const filename = imageUri.split('/').pop() || 'avatar.jpg';
      const match = /\.(\w+)$/.exec(filename);
      const type = match ? `image/${match[1]}` : 'image/jpeg';

      const formData = new FormData();
      formData.append('avatar', {
        uri: imageUri,
        name: filename,
        type: type,
      } as any);

      const response = await api.post('/auth/me/avatar', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const newAvatarUrl = response.data.avatar_url || response.data.data?.avatar_url;
      
      const currentUser = get().user;
      if (currentUser && newAvatarUrl) {
        set({ user: { ...currentUser, avatar_url: newAvatarUrl }, isLoading: false });
      } else {
        set({ isLoading: false });
      }
    } catch (error: any) {
      set({ isLoading: false });
      throw new Error(error.response?.data?.message || error.message || 'Gagal mengunggah foto profil.');
    }
  },

  // 🔑 PASSWORD RECOVERY IMPLEMENTATION
  forgotPassword: async (email: string) => {
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/password/forgot', { email });
      set({ isLoading: false });
      return response.data;
    } catch (error: any) {
      set({ isLoading: false });
      throw new Error(error.response?.data?.detail || error.message || 'Gagal mengirim email reset password.');
    }
  },

  resetPassword: async (token: string, newPassword: string, newPasswordConfirmation: string) => {
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/password/reset', { 
          token, 
          new_password: newPassword, 
          new_password_confirmation: newPasswordConfirmation 
      });
      set({ isLoading: false });
      return response.data;
    } catch (error: any) {
      set({ isLoading: false });
      
      // Handle standard Spring Boot validation errors format
      if (error.response?.data?.errors) {
        const firstKey = Object.keys(error.response.data.errors)[0];
        throw new Error(error.response.data.errors[firstKey][0]);
      }
      
      // Handle custom RFC 7807 ErrorDetail format
      throw new Error(error.response?.data?.detail || 'Gagal mereset kata sandi.');
    }
  },

  setupMfa: async () => {
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/mfa/setup');
      const targetData = response.data.data ? response.data.data : response.data;
      if (!targetData || !targetData.secret || !targetData.qr_code_url) throw new Error('Struktur payload error.');
      set({ isLoading: false });
      return { secret: targetData.secret, qr_code_url: targetData.qr_code_url, enabled: targetData.enabled ?? false };
    } catch (error: any) {
      set({ isLoading: false });
      throw new Error(error.response?.data?.message || error.response?.data?.error || 'Gagal memicu jabat tangan MFA.');
    }
  },

  verifyMfa: async (arg1, arg2, arg3) => {
    set({ isLoading: true });
    try {
      if (arg2 && arg3) {
        const response = await api.post('/auth/login', { email: arg1, password: arg2, code: arg3, mfa_code: arg3 });
        const { token, user } = response.data;
        await SecureStore.setItemAsync('auth_token', token);
        const mfaRes = await api.get('/auth/mfa/status');
        set({ token, user, mfaEnabled: mfaRes.data.data.enabled, mfaVerified: mfaRes.data.data.verified, isMfaRequired: false, isLoading: false });
        return response.data;
      } else {
        const response = await api.post('/auth/mfa/verify', { code: arg1 });
        set({ isLoading: false, mfaEnabled: true, mfaVerified: true });
        return response.data;
      }
    } catch (error: any) {
      set({ isLoading: false });
      throw new Error(error.response?.data?.message || error.message || 'Kode otentikasi tidak valid.');
    }
  },

  requestMfaReset: async () => {
    const email = get().pendingEmail;
    if (!email) throw new Error("Email sesi tidak ditemukan. Harap login ulang.");
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/mfa/reset-request', { email });
      set({ isLoading: false });
      return response.data;
    } catch (error: any) {
      set({ isLoading: false });
      throw new Error(error.response?.data?.message || 'Gagal mengirim OTP ke email server.');
    }
  },

  verifyMfaReset: async (otpCode: string) => {
    const email = get().pendingEmail;
    if (!email) throw new Error("Email sesi tidak ditemukan. Harap login ulang.");
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/mfa/reset-verify', { email, otp_code: otpCode });
      set({ isLoading: false, mfaVerified: true, isMfaRequired: false });
      return response.data;
    } catch (error: any) {
      set({ isLoading: false });
      throw new Error(error.response?.data?.message || 'OTP tidak valid atau sudah hangus.');
    }
  },

  resendEmailVerification: async (email: string) => {
    try { const response = await api.post('/auth/email/resend', { email }); return response.data; }
    catch (error: any) { throw new Error(error.response?.data?.message || error.message || 'Gagal mengirim ulang email verifikasi.'); }
  }
}));
