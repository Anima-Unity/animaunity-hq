import { useEffect } from 'react';
import { Stack, usePathname } from 'expo-router';
import { router } from 'expo-router';
import { useAuthStore } from '@/store/useAuthStore';
import { useSecurityStore } from '@/store/useSecurityStore';

const MFA_MANAGEMENT_SCREENS = ['mfa-setup', 'mfa-disable'];

export default function AuthLayout() {
  const token       = useAuthStore((state) => state.token);
  const mfaEnabled  = useSecurityStore((state) => state.mfaEnabled);
  const mfaVerified = useSecurityStore((state) => state.mfaVerified);
  const pathname    = usePathname();

  useEffect(() => {
    if (!token) return;

    // ✅ Skip redirect jika user sedang manage MFA dari profile
    if (MFA_MANAGEMENT_SCREENS.some(s => pathname.includes(s))) return;

    // User sudah auth penuh — tendang ke tabs
    if (!mfaEnabled || mfaVerified) {
      router.replace('/(tabs)');
    }
  }, [token, mfaEnabled, mfaVerified, pathname]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="forgot-password" />
      <Stack.Screen name="reset-password" />
      <Stack.Screen name="mfa-setup" />
      <Stack.Screen name="mfa-recovery" />
      <Stack.Screen name="mfa-disable" />
      <Stack.Screen name="verify-email" />
    </Stack>
  );
}