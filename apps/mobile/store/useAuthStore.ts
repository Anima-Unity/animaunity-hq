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

interface MfaSetupResponse {
  secret: string;
  qr_code_url: string;
  enabled: boolean;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  
  // STATUS MFA DARI SERVER
  mfaEnabled: boolean;  
  mfaVerified: boolean; 
  
  // STATE UI UNTUK LAYAR LOGIN
  isMfaRequired: boolean;
  resetMfaState: () => void;

  // FUNGSI AKSI UTAMA
  login: (email: string, password: string) => Promise<any>;
  register: (name: string, email: string, password: string, passwordConfirmation: string) => Promise<any>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  setupMfa: () => Promise<MfaSetupResponse>;
  
  // verifyMfa BISA MENERIMA 1 ARGUMEN (SETUP) ATAU 3 ARGUMEN (LOGIN)
  verifyMfa: (arg1: string, arg2?: string, arg3?: string) => Promise<any>;

  // RESEND EMAIL VERIFICATION
  resendEmailVerification: (email: string) => Promise<any>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isLoading: false,
  
  mfaEnabled: false,
  mfaVerified: false,
  isMfaRequired: false,

  // 0. RESET STATE UI MFA LOGIN
  resetMfaState: () => set({ isMfaRequired: false }),

  // 1. LOGIN FLOW
  login: async (email, password) => {
    set({ isLoading: true, isMfaRequired: false });
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, user } = response.data;

      await SecureStore.setItemAsync('auth_token', token);
      
      // Ambil data status MFA dari server setelah sukses memegang token login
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

      // CEKATAN: Jika error mengandung indikasi MFA, ganti mode UI, jangan lempar crash!
      if (errMsg && errMsg.toLowerCase().includes('mfa')) {
        set({ isMfaRequired: true });
        return { mfaRequired: true };
      }

      // Lempar error jika masalahnya hal lain (password salah, dll)
      throw new Error(errMsg || 'Gagal terhubung ke server.');
    }
  },

  // 2. REGISTER FLOW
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

  // 3. LOGOUT FLOW
  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (e) {
      console.log('Logout API error, cleaning local storage anyway.');
    } finally {
      await SecureStore.deleteItemAsync('auth_token');
      set({ 
        token: null, 
        user: null, 
        mfaEnabled: false, 
        mfaVerified: false,
        isMfaRequired: false 
      });
    }
  },

  // 4. CHECK AUTH SESSION (Dijalankan saat awal booting aplikasi)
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

  // 5. MFA SETUP FLOW (ADAPTIF PAYLOAD EXTRACTION)
  setupMfa: async () => {
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/mfa/setup');
      
      const resBody = response.data;
      const targetData = resBody.data ? resBody.data : resBody;

      if (!targetData || !targetData.secret || !targetData.qr_code_url) {
        throw new Error('Struktur payload dari backend tidak sesuai ekspektasi.');
      }

      set({ isLoading: false });
      return {
        secret: targetData.secret,
        qr_code_url: targetData.qr_code_url,
        enabled: targetData.enabled ?? false
      };
    } catch (error: any) {
      set({ isLoading: false });
      const backendMessage = error.response?.data?.message || error.response?.data?.error;
      throw new Error(backendMessage || error.message || 'Gagal memicu jabat tangan MFA.');
    }
  },

  // 6. MFA VERIFY FLOW (FUNGSI GANDA: SETUP & LOGIN)
  verifyMfa: async (arg1, arg2, arg3) => {
    set({ isLoading: true });
    try {
      // MODE A: JIKA ADA 3 ARGUMEN (EMAIL, PASSWORD, CODE) -> FLOW LOGIN
      if (arg2 && arg3) { 
        const response = await api.post('/auth/login', {
          email: arg1,
          password: arg2,
          code: arg3,      // Tetap dikirim untuk jaga-gaga
          mfa_code: arg3   // Tambahkan ini karena backend minta "mfa_code"
        });

        const { token, user } = response.data;
        await SecureStore.setItemAsync('auth_token', token);

        const mfaRes = await api.get('/auth/mfa/status');
        set({ 
          token, 
          user,
          mfaEnabled: mfaRes.data.data.enabled, 
          mfaVerified: mfaRes.data.data.verified, 
          isMfaRequired: false, 
          isLoading: false 
        });
        return response.data;
        
      } else {
        // MODE B: JIKA HANYA 1 ARGUMEN (CODE) -> FLOW SETUP DARI PROFIL
        const response = await api.post('/auth/mfa/verify', { code: arg1 });
        set({ 
          isLoading: false,
          mfaEnabled: true,
          mfaVerified: true 
        });
        return response.data;
      }
    } catch (error: any) {
      set({ isLoading: false });
      throw new Error(error.response?.data?.message || error.message || 'Kode otentikasi tidak valid.');
    }
  },

  // 7. RESEND EMAIL VERIFICATION FLOW
  resendEmailVerification: async (email: string) => {
    // Tidak set isLoading global agar tidak mengganggu UI lain jika dibutuhkan,
    // biarkan UI verify-email.tsx yang mengatur loading isResending-nya.
    try {
      const response = await api.post('/auth/email/resend', { email });
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || error.message || 'Gagal mengirim ulang email verifikasi.');
    }
  },
  
  // 8. FORGOT PASSWORD FLOW
  forgotPassword: async (email: string) => {
    set({ isLoading: true });
    try {
      // Nembak endpoint POST /api/v1/auth/password/forgot
      const response = await api.post('/auth/password/forgot', { email });
      set({ isLoading: false });
      return response.data;
    } catch (error: any) {
      set({ isLoading: false });
      // Karena backend di set selalu balikin 200 (mencegah enumerasi),
      // catch block ini cuma jalan kalau server bener-bener mati/timeout
      throw new Error(error.response?.data?.message || error.message || 'Gagal menghubungi server.');
    }
  },

  // 9. RESET PASSWORD FLOW
  resetPassword: async (payload: { token: string; new_password: string; new_password_confirmation: string }) => {
    set({ isLoading: true });
    try {
      // Nembak endpoint POST /api/v1/auth/password/reset
      const response = await api.post('/auth/password/reset', payload);
      set({ isLoading: false });
      return response.data;
    } catch (error: any) {
      set({ isLoading: false });
      // Menangkap error 422 Unprocessable Entity dari controller
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail);
      }
      throw new Error(error.response?.data?.message || error.message || 'Gagal mengeksekusi override password.');
    }
  },

}));
