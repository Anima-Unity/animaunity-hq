import { ProfileDisplayData } from './types';

export function resolveAvatarUri(user: ProfileDisplayData | null): string {
  if (user?.avatar_url && user.avatar_url.trim() !== '') return user.avatar_url;
  const seed = encodeURIComponent(user?.name || 'Anima');
  return `https://api.dicebear.com/7.x/avataaars/png?seed=${seed}&backgroundColor=FFD166`;
}