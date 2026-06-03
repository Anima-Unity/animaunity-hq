import { useEffect } from 'react';
import { Stack, usePathname, Href } from 'expo-router';
import { router } from 'expo-router';
import { useAuthStore } from '@/store/useAuthStore';
import { useSecurityStore } from '@/store/useSecurityStore';

const MFA_MANAGEMENT_SCREENS = ['/profile/settings/mfa-setup', '/profile/settings/mfa-disable'];

export default function AuthLayout() {
  const token      = useAuthStore((state) => state.token);
  const isLoading  = useAuthStore((state) => state.isLoading);
  const mfaEnabled  = useSecurityStore((state) => state.mfaEnabled);
  const mfaVerified = useSecurityStore((state) => state.mfaVerified);
  const pathname    = usePathname();

  useEffect(() => {
    // ← Gate: tunggu auth state settle dulu
    // Ini mencegah flash redirect saat logout/deactivate sedang proses
    if (isLoading) return;

    if (!token) return;

    if (MFA_MANAGEMENT_SCREENS.some(s => pathname.includes(s))) return;

    if (!mfaEnabled || mfaVerified) {
      router.replace('/(tabs)' as Href);
    }
  }, [token, isLoading, mfaEnabled, mfaVerified, pathname]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="forgot-password" />
      <Stack.Screen name="reset-password" />
      <Stack.Screen name="mfa-recovery" />
    </Stack>
  );
}
