import { useEffect } from 'react';
import { router, Href } from 'expo-router'; // ✅ Href ditambahkan di sini bersama router
import * as Haptics from 'expo-haptics';
import { useAuthStore } from '@/store/useAuthStore';
import { useProfileStore } from '@/store/useProfileStore';
import { useSecurityStore } from '@/store/useSecurityStore';
import { ProfileDisplayData } from '../types';

export function useProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const mfaEnabled = useSecurityStore((state) => state.mfaEnabled);
  
  const fetchCurrentUserProfile = useProfileStore((state) => state.fetchCurrentUserProfile);
  const currentUserProfile = useProfileStore((state) => state.currentUserProfile);
  const isFetchingMe = useProfileStore((state) => state.isFetchingMe);

  useEffect(() => { fetchCurrentUserProfile(); }, [fetchCurrentUserProfile]);

  const displayData = (currentUserProfile || user) as ProfileDisplayData;

  const handleLogout = async () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    try {
      await logout();
      router.replace('/(auth)/login' as Href); // ✅ Ditambahkan as Href
    } catch (error) {
      console.error('LOGOUT_ERROR:', error);
    }
  };

  const handleMfaMenuPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push((mfaEnabled ? '/profile/settings/mfa-disable' : '/profile/settings/mfa-setup') as Href); // ✅ Ditambahkan as Href
  };

  const handleSettingsPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push('/profile/settings' as Href); // ✅ Ditambahkan as Href
  };

  return {
    displayData,
    isFetchingMe,
    mfaEnabled,
    handleLogout,
    handleMfaMenuPress,
    handleSettingsPress,
  };
}
