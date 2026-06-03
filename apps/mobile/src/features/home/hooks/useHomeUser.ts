import { useEffect } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { useProfileStore } from '@/store/useProfileStore';

function resolveAvatarUri(
  user: { name?: string | null; avatar_url?: string | null } | null
): string {
  if (user?.avatar_url && user.avatar_url.trim() !== '') {
    return user.avatar_url;
  }
  const seed = encodeURIComponent(user?.name || 'Member');
  return `https://api.dicebear.com/7.x/avataaars/png?seed=${seed}&backgroundColor=FFD166`;
}

export function useHomeUser() {
  const authUser = useAuthStore((state) => state.user);
  const profileUser = useProfileStore((state) => state.currentUserProfile);
  const fetchCurrentUserProfile = useProfileStore((state) => state.fetchCurrentUserProfile);

  useEffect(() => {
    // ✅ Selalu fetch ulang setiap authUser?.id berubah (login akun berbeda)
    // Guard !profileUser dihapus — penyebab data lama tidak ter-replace
    if (authUser?.id) fetchCurrentUserProfile();
  }, [authUser?.id]);

  const activeUser = profileUser ?? authUser;
  const avatarUri = resolveAvatarUri(activeUser);

  return { activeUser, avatarUri };
}
