import { Redirect } from 'expo-router';
import { useAuthStore } from '@/store/useAuthStore';
import { useSecurityStore } from '@/store/useSecurityStore';

export default function Index() {
  const token       = useAuthStore((state) => state.token);
  const mfaEnabled  = useSecurityStore((state) => state.mfaEnabled);
  const mfaVerified = useSecurityStore((state) => state.mfaVerified);

  // Belum login → onboarding
  if (!token) {
    return <Redirect href="/onboarding" />;
  }

  // ✅ Token ada tapi MFA belum diverifikasi sesi ini
  // → ke login screen (isMfaRequired: true sudah di-set oleh checkAuth)
  if (mfaEnabled && !mfaVerified) {
    return <Redirect href="/(auth)/login" />;
  }

  // Authenticated penuh → tabs
  return <Redirect href="/(tabs)" />;
}