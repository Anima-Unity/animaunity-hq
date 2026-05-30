import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { router } from 'expo-router';
import { useAuthStore } from '@/store/useAuthStore';
import { useSecurityStore } from '@/store/useSecurityStore';

export default function AuthLayout() {
  const token       = useAuthStore((state) => state.token);
  const mfaEnabled  = useSecurityStore((state) => state.mfaEnabled);
  const mfaVerified = useSecurityStore((state) => state.mfaVerified);

  useEffect(() => {
    if (!token) return;
    // User sudah auth penuh — tendang ke tabs
    if (!mfaEnabled || mfaVerified) {
      router.replace('/(tabs)');
    }
  }, [token, mfaEnabled, mfaVerified]);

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