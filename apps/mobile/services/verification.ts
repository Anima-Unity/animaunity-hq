import axios from 'axios';

/**
 * Verification Service
 * Handle email verification flow untuk mobile app
 */

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || 'https://b0c0-118-137-136-25.ngrok-free.app/api/v1',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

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
 * Cek status verifikasi email user (public - tanpa auth)
 */
export const checkVerificationStatus = async (userId?: string, email?: string): Promise<VerificationStatus> => {
  const payload: { user_id?: string; email?: string } = {};
  
  if (userId) payload.user_id = userId;
  if (email) payload.email = email;

  const response = await api.post('/verification-status', payload);
  return response.data.data;
};

/**
 * Verify email dengan hash token (tanpa auth - dari deep link)
 */
export const verifyEmail = async (userId: string, hash: string): Promise<VerificationResponse> => {
  const response = await api.post('/verify-email', {
    id: userId,
    hash: hash,
  });
  return response.data;
};

/**
 * Resend verification email (tanpa auth - public)
 */
export const resendVerificationEmail = async (): Promise<void> => {
  const response = await api.post('/verification-resend');
  return response.data;
};

/**
 * Resend verification email by email (tanpa auth - public)
 */
export const resendVerificationEmailByEmail = async (email: string): Promise<void> => {
  const response = await api.post('/verification-resend', { email });
  return response.data;
};