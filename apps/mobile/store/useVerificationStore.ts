import { create } from 'zustand';
import { verifyEmail, checkVerificationStatus, resendVerificationEmailByEmail } from '@/services/verification';

interface VerificationState {
  isVerified: boolean | null;
  isLoading: boolean;
  isResending: boolean;
  error: string | null;
  
  // Actions
  checkStatus: (userId?: string) => Promise<boolean>;
  verify: (userId: string, hash: string) => Promise<boolean>;
  resendEmail: (email?: string) => Promise<void>;
  reset: () => void;
}

export const useVerificationStore = create<VerificationState>((set) => ({
  isVerified: null,
  isLoading: false,
  isResending: false,
  error: null,

  // Cek status verifikasi
  checkStatus: async (userId?: string) => {
    set({ isLoading: true, error: null });
    try {
      const status = await checkVerificationStatus(userId);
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

  // Verifikasi email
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

  // Resend verification email (public - tanpa auth)
  resendEmail: async (email?: string) => {
    set({ isResending: true, error: null });
    try {
      if (email) {
        await resendVerificationEmailByEmail(email);
      } else {
        // Jika tidak ada email, coba dari auth store
        throw new Error('Email diperlukan untuk pengiriman ulang');
      }
      set({ isResending: false });
    } catch (error: any) {
      set({ 
        isResending: false, 
        error: error.response?.data?.message || 'Gagal kirim ulang email' 
      });
      throw error;
    }
  },

  // Reset state
  reset: () => {
    set({ isVerified: null, isLoading: false, isResending: false, error: null });
  },
}));