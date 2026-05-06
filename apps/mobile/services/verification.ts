// services/verification.ts
import axios from 'axios';

/**
 * Verification Service
 * Handle email verification flow untuk mobile app
 * 
 * Note: Beberapa endpoint tidak memerlukan auth token karena
 * user belum login saat klik link verifikasi
 */

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || 'https://b0c0-118-137-136-25.ngrok-free.app/api/v1',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  // Tidak ada auth token - verification bisa dilakukan tanpa login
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

interface UserResponse {
  user: {
    id: string;
    name: string;
    email: string;
    email_verified_at: string | null;
    role: string;
  };
}

/**
 * Cek status verifikasi email user menggunakan /me endpoint
 * MEMERLUKAN auth token
 */
export const checkVerificationStatusByMe = async (): Promise<VerificationStatus> => {
  const response = await api.get<UserResponse>('/me');
  const user = response.data.user;
  
  return {
    id: user.id,
    email: user.email,
    is_verified: !!user.email_verified_at,
    verified_at: user.email_verified_at,
  };
};

/**
 * Cek status verifikasi email user (public - tanpa auth)
 * GUNAKAN INI untuk verifikasi dari deep link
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
 * MEMERLUKAN auth token
 */
export const resendVerificationEmail = async (): Promise<void> => {
  await api.post('/verification-resend');
};

/**
 * Verify email dengan hash token (tanpa auth - dari deep link)
 * GUNAKAN INI untuk verifikasi dari deep link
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
 * MEMERLUKAN auth token
 */
export const getVerificationNotice = async (): Promise<{ user: any; needs_verification: boolean }> => {
  const response = await api.get('/verification-notice');
  return response.data.data;
};