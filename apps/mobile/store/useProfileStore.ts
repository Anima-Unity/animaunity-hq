import { create } from 'zustand';
import { api } from '@/utils/api';
import { useAuthStore } from './useAuthStore';

interface ProfileState {
  isLoading: boolean;
  updateAvatar: (imageUri: string) => Promise<void>;
}

export const useProfileStore = create<ProfileState>((set) => ({
  isLoading: false,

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
      
      // Memanggil method helper dari useAuthStore untuk sinkronisasi state global
      const authStore = useAuthStore.getState();
      if (authStore.user && newAvatarUrl) {
        authStore.updateUserConfig({ ...authStore.user, avatar_url: newAvatarUrl });
      }
      
      set({ isLoading: false });
    } catch (error: any) {
      set({ isLoading: false });
      throw new Error(error.response?.data?.message || error.message || 'Gagal mengunggah foto profil.');
    }
  },
}));
