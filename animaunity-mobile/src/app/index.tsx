import { Redirect, Href } from 'expo-router'; // 1. Impor Href di sini
import { useAuthStore } from '@/store/useAuthStore';
import { useSecurityStore } from '@/store/useSecurityStore';

export default function Index() {
  const token       = useAuthStore((state) => state.token);
  const mfaEnabled  = useSecurityStore((state) => state.mfaEnabled);
  const mfaVerified = useSecurityStore((state) => state.mfaVerified);

  // Belum login → onboarding
  if (!token) {
    return <Redirect href={"/onboarding" as Href} />; // 2. Tambahkan as Href
  }

  // ✅ Token ada tapi MFA belum diverifikasi sesi ini
  // → ke login screen (isMfaRequired: true sudah di-set oleh checkAuth)
  if (mfaEnabled && !mfaVerified) {
    return <Redirect href={"/(auth)/login" as Href} />; // 3. Tambahkan as Href
  }

  // Authenticated penuh → tabs
  return <Redirect href={"/(tabs)" as Href} />; // 4. Tambahkan as Href
}
