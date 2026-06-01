import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '@/services/api/client';
import { useAuthStore } from './useAuthStore';

// ─────────────────────────────────────────────
// INTERFACES (Sesuai Payload Riil Backend Anima Unity)
// ─────────────────────────────────────────────
export interface CurrentUserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  email_verified_at: string | null;
  bio: string | null;
  phone: string | null;
  date_of_birth: string | null;
  gender: string | null;
  city: string | null;
  country: string | null;
  avatar_url: string | null;
  profile_version: number;
  created_at: string;
  deleted_at: string | null;
}

export interface PublicProfile {
  id: string;
  name: string;
  avatar_url: string | null;
  city: string | null;
  country: string | null;
}

interface UpdateProfilePayload {
  name?: string;
  bio?: string;
  phone?: string;
  date_of_birth?: string | null;
  dateOfBirth?: string | null;
  gender?: string;
  city?: string;
  country?: string;
  profile_version: number; // Wajib dikirim dari UI untuk Optimistic Locking
}

interface ProfileState {
  // States
  isLoading: boolean;
  isFetchingMe: boolean;
  isFetchingPublic: boolean;
  currentUserProfile: CurrentUserProfile | null;
  publicProfile: PublicProfile | null;
  error: string | null;

  // Actions
  updateAvatar: (imageUri: string) => Promise<void>;
  fetchCurrentUserProfile: () => Promise<void>;
  updateProfile: (payload: UpdateProfilePayload) => Promise<void>;
  deactivateAccount: (password: string) => Promise<void>;
  fetchPublicProfile: (userId: string) => Promise<void>;
  clearProfiles: () => void;
}

// ─────────────────────────────────────────────
// ZUSTAND STORE
// ─────────────────────────────────────────────
export const useProfileStore = create<ProfileState>((set, get) => ({
  isLoading: false,
  isFetchingMe: false,
  isFetchingPublic: false,
  currentUserProfile: null,
  publicProfile: null,
  error: null,


  // 1. UPLOAD AVATAR
  updateAvatar: async (imageUri: string) => {
    set({ isLoading: true, error: null });
    try {
      const filename = imageUri.split('/').pop() || 'avatar.jpg';
      const match = /\.(\w+)$/.exec(filename);
      const type = match ? `image/${match[1]}` : 'image/jpeg';

      const formData = new FormData();
      // 👇 UBAH KEY DARI 'avatar' MENJADI 'file' SESUAI EXPECTATION SPRING BOOT
      formData.append('file', {
        uri: imageUri,
        name: filename,
        type: type,
      } as any);

      // 👇 UBAH ENDPOINT DARI '/auth/me/avatar' MENJADI '/users/me/avatar'
      const response = await api.post('/users/me/avatar', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const newAvatarUrl = response.data.avatar_url || response.data.data?.avatar_url;
      
      const authStore = useAuthStore.getState();
      if (authStore.user && newAvatarUrl) {
        authStore.updateUserConfig({ ...authStore.user, avatar_url: newAvatarUrl });
      }
      
      // Sinkronisasi ulang data profile lokal setelah avatar berubah
      await get().fetchCurrentUserProfile();
      
      set({ isLoading: false });
    } catch (error: any) {
      set({ isLoading: false });
      throw new Error(error.response?.data?.message || error.message || 'Gagal mengunggah foto profil.');
    }
  },


  // 2. GET Current User -> GET /api/v1/users/me/profile
  fetchCurrentUserProfile: async () => {
    set({ isFetchingMe: true, error: null });
    try {
      const response = await api.get('/users/me/profile');
      // Unwrap dari properti response.data.data sesuai Screenshot_2026-05-31-19-53-51-162_apitester.org.jpg
      set({ currentUserProfile: response.data.data, isFetchingMe: false });
    } catch (error: any) {
      console.error('[PROFILE STORE] Fetch Current User Failed:', error);
      set({ 
        error: error.response?.data?.detail || 'Gagal memuat data profil saya.', 
        isFetchingMe: false 
      });
    }
  },

  // 3. PUT Update User -> PUT /api/v1/users/me/profile
  updateProfile: async (payload: UpdateProfilePayload) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.put('/users/me/profile', payload);
      
      // Update state lokal dengan object data terbaru yang di-return backend
      set({ currentUserProfile: response.data.data, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false });
      // Di-throw balik agar UI (Screen Form/Toast) bisa menangkap pesan spesifik (misal: HTTP 409 Conflict)
      throw new Error(error.response?.data?.detail || 'Gagal memperbarui data profil.');
    }
  },

  // 4. POST Soft Delete -> POST /api/v1/users/me/account/deactivate
  deactivateAccount: async (password: string) => {
    set({ isLoading: true, error: null });
    try {
      await api.post('/users/me/account/deactivate', { password });
      
      set({ isLoading: false });
      
      // Otomatis bersihkan sesi otentikasi global setelah akun dimatikan
      const authStore = useAuthStore.getState();
      await authStore.logout();
    } catch (error: any) {
      set({ isLoading: false });
      throw new Error(error.response?.data?.detail || 'Gagal menonaktifkan akun. Periksa kredensial Anda.');
    }
  },

  // 5. GET User by ID (Public Profile) -> GET /api/v1/users/{id}/profile
  fetchPublicProfile: async (userId: string) => {
    set({ isFetchingPublic: true, error: null });
    try {
      const response = await api.get(`/users/${userId}/profile`);
      set({ publicProfile: response.data.data, isFetchingPublic: false });
    } catch (error: any) {
      console.error('[PROFILE STORE] Fetch Public Profile Failed:', error);
      set({ 
        error: error.response?.data?.detail || 'Gagal memuat data dossier publik.', 
        isFetchingPublic: false 
      });
    }
  },

  // Utility reset state ketika user logout / session terminate
  clearProfiles: () => set({ 
    currentUserProfile: null, 
    publicProfile: null, 
    error: null 
  }),
}));
