import { useEffect } from 'react';
import { Stack, usePathname, Href } from 'expo-router'; // ✅ Tambahkan Href untuk type-safety replace
import { router } from 'expo-router';
import { useAuthStore } from '@/store/useAuthStore';
import { useSecurityStore } from '@/store/useSecurityStore';

// ✅ Diperbarui untuk mendeteksi rute baru di folder profile/settings
const MFA_MANAGEMENT_SCREENS = ['/profile/settings/mfa-setup', '/profile/settings/mfa-disable'];

export default function AuthLayout() {
  const token       = useAuthStore((state) => state.token);
  const mfaEnabled  = useSecurityStore((state) => state.mfaEnabled);
  const mfaVerified = useSecurityStore((state) => state.mfaVerified);
  const pathname    = usePathname();

  useEffect(() => {
    if (!token) return;

    // ✅ Tetap skip redirect jika user sedang manage MFA dari setting profile
    if (MFA_MANAGEMENT_SCREENS.some(s => pathname.includes(s))) return;

    // User sudah auth penuh — tendang ke tabs
    if (!mfaEnabled || mfaVerified) {
      router.replace('/(tabs)' as Href);
    }
  }, [token, mfaEnabled, mfaVerified, pathname]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="forgot-password" />
      <Stack.Screen name="reset-password" />
      <Stack.Screen name="mfa-recovery" />
      
      {/* Hapus mfa-setup, mfa-disable, dan verify-email dari sini 
        karena filenya sudah tidak berada di bawah folder (auth)
      */}
    </Stack>
  );
}
