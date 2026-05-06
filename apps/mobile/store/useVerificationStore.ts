// store/useVerificationStore.ts
import { create } from 'zustand';
import { checkVerificationStatusByMe, resendVerificationEmail, verifyEmail, checkVerificationStatus } from '@/services/verification';

interface VerificationState {
  isVerified: boolean | null;
  isLoading: boolean;
  isResending: boolean;
  error: string | null;
  
  // Actions
  checkStatus: () => Promise<boolean>;
  checkStatusById: (userId?: string, email?: string) => Promise<boolean>;
  resendEmail: () => Promise<void>;
  verify: (userId: string, hash: string) => Promise<boolean>;
  reset: () => void;
}

export const useVerificationStore = create<VerificationState>((set) => ({
  isVerified: null,
  isLoading: false,
  isResending: false,
  error: null,

  // Cek status verifikasi menggunakan /me endpoint
  checkStatus: async () => {
    set({ isLoading: true, error: null });
    try {
      const status = await checkVerificationStatusByMe();
      set({ isVerified: status.is_verified, isLoading: false });
      return status.is_verified;
    } catch (error: any) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Gagal cek status verifikasi' 
      });
      return false;
    }
  },

  // Cek status menggunakan public endpoint
  checkStatusById: async (userId?: string, email?: string) => {
    set({ isLoading: true, error: null });
    try {
      const status = await checkVerificationStatus(userId, email);
      set({ isVerified: status.is_verified, isLoading: false });
      return status.is_verified;
    } catch (error: any) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Gagal cek status verifikasi' 
      });
      return false;
    }
  },

  resendEmail: async () => {
    set({ isResending: true, error: null });
    try {
      await resendVerificationEmail();
      set({ isResending: false });
    } catch (error: any) {
      set({ 
        isResending: false, 
        error: error.response?.data?.message || 'Gagal kirim ulang email' 
      });
      throw error;
    }
  },

  verify: async (userId: string, hash: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await verifyEmail(userId, hash);
      
      if (response.success) {
        set({ isVerified: true, isLoading: false });
      } else {
        set({ isVerified: false, isLoading: false, error: response.message });
      }
      
      return response.success;
    } catch (error: any) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Gagal verifikasi email' 
      });
      return false;
    }
  },

  reset: () => {
    set({ isVerified: null, isLoading: false, isResending: false, error: null });
  },
}));