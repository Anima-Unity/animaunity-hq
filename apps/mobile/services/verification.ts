// services/verification.ts
import { api } from '@/utils/api';

/**
 * Verification Service
 * Handle email verification flow untuk mobile app
 */

interface VerificationStatus {
  id: string;
  email: string;
  is_verified: boolean;
  verified_at: string | null;
}

interface VerificationResponse {
  success: boolean;
  message: string;
  data?: {
    user: {
      id: string;
      name: string;
      email: string;
      email_verified_at: string | null;
    };
    needs_verification: boolean;
  };
}

/**
 * Cek status verifikasi email user
 * POST /api/v1/verification-status
 */
export const checkVerificationStatus = async (userId?: string, email?: string): Promise<VerificationStatus> => {
  const payload: { user_id?: string; email?: string } = {};
  
  if (userId) payload.user_id = userId;
  if (email) payload.email = email;

  const response = await api.post('/verification-status', payload);
  return response.data.data;
};

/**
 * Resend verification email
 * POST /api/v1/verification-resend
 */
export const resendVerificationEmail = async (): Promise<void> => {
  await api.post('/verification-resend');
};

/**
 * Verify email dengan hash token
 * POST /api/v1/verify-email
 */
export const verifyEmail = async (userId: string, hash: string): Promise<VerificationResponse> => {
  const response = await api.post('/verify-email', {
    id: userId,
    hash: hash,
  });
  return response.data;
};

/**
 * Ambil info verifikasi untuk user yang login
 * GET /api/v1/verification-notice
 */
export const getVerificationNotice = async (): Promise<{ user: any; needs_verification: boolean }> => {
  const response = await api.get('/verification-notice');
  return response.data.data;
};