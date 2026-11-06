// apps/mobile/src/features/auth/hooks/useLoginForm.ts
import { useState, useEffect } from 'react';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useAuthStore } from '@/store/useAuthStore';
import { useSecurityStore } from '@/store/useSecurityStore';
import { useAlertStore } from '@/store/useAlertStore';

export interface ModalConfig {
  title: string;
  message: string;
  type: 'error' | 'warning' | 'success' | 'info';
}

export function useLoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mfaCode, setMfaCode] = useState('');
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isOAuthMfa, setIsOAuthMfa] = useState(false);

  const login = useAuthStore((state) => state.login);
  const loginWithOAuth = useAuthStore((state) => state.loginWithOAuth);
  const isAuthLoading = useAuthStore((state) => state.isLoading);
  const authProvider = useAuthStore((state) => state.authProvider);

  const isMfaRequired = useSecurityStore((state) => state.isMfaRequired);
  const verifyMfa = useSecurityStore((state) => state.verifyMfa);
  const resetMfaState = useSecurityStore((state) => state.resetMfaState);
  const isSecurityLoading = useSecurityStore((state) => state.isLoading);

  const showAlert = useAlertStore((state) => state.showAlert);
  const hideAlert = useAlertStore((state) => state.hideAlert);

  const isLoading = isAuthLoading || isSecurityLoading || isGoogleLoading;

  // Helper mapping tipe lama -> GlobalAlertModal type baru
  const mapType = (type: ModalConfig['type']): 'SUCCESS' | 'ERROR' | 'SYSTEM' => {
    if (type === 'success') return 'SUCCESS';
    if (type === 'error' || type === 'warning') return 'ERROR';
    return 'SYSTEM';
  };

  const showModal = (title: string, message: string, type: ModalConfig['type'] = 'error') => {
    showAlert({
      type: mapType(type),
      title,
      message,
    });
  };

  // Dummy - dipertahankan agar destructuring di LoginForm.tsx tidak rusak
  const modalVisible = false;
  const modalConfig: ModalConfig = { title: '', message: '', type: 'error' };
  const handleCloseModal = () => hideAlert();

  useEffect(() => {
    const clientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
    if (!clientId) {
      console.warn('SYSTEM WARNING: EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID tidak ditemukan di .env');
    }
    GoogleSignin.configure({
      webClientId: clientId || '',
      offlineAccess: true,
      scopes: ['profile', 'email'],
    });
  }, []);

  const handleLogin = async () => {
    if (isLoading) return;

    if (isMfaRequired) {
      if (!mfaCode.trim()) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        showModal('MFA VERIFICATION', 'Masukkan kode MFA valid terminal Anda.', 'warning');
        return;
      }
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      try {
        const isOAuthFlow = isOAuthMfa || authProvider === 'google';

        if (isOAuthFlow) {
          await verifyMfa(mfaCode.trim());
        } else {
          // Type casting safety fallback based on standard credentials
          await (verifyMfa as any)(email.trim(), password, mfaCode.trim());
        }
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.replace('/(tabs)');
      } catch (error: any) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        showModal('VERIFICATION FAILED', error?.message || 'MFA token verification failed.', 'error');
      }
      return;
    }

    if (!email || !password) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showModal('SYSTEM HALTED', 'Email dan Password wajib diisi, Commander.', 'warning');
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      const result = await login(email.trim(), password);
      if (result?.mfaRequired) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.replace('/(tabs)');
      }
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      showModal('ACCESS DENIED', error?.message || 'Invalid credentials or node access rejected.', 'error');
    }
  };

  const handleGoogleLogin = async () => {
    if (isLoading) return;
    setIsGoogleLoading(true);

    try {
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

      try {
        await GoogleSignin.signOut();
      } catch (_) {}

      await GoogleSignin.signIn();
      const tokens = await GoogleSignin.getTokens();

      if (!tokens.idToken) {
        showModal('TOKEN ERROR', 'ID Token tidak ditemukan dari Google.', 'error');
        return;
      }

      const result = await loginWithOAuth('google', tokens.idToken);

      if (result?.mfaRequired) {
        setIsOAuthMfa(true);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        return;
      }

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.replace('/(tabs)');
    } catch (error: any) {
      if (error.code === 'ASYNC_OP_IN_PROGRESS') return;
      showModal('GOOGLE AUTH FAILED', error?.message || 'Gagal terhubung ke akun Google.', 'error');
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleResetMfa = () => {
    resetMfaState();
    setIsOAuthMfa(false);
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    mfaCode,
    setMfaCode,
    modalVisible,
    modalConfig,
    handleCloseModal,
    isLoading,
    isGoogleLoading,
    isMfaRequired,
    handleLogin,
    handleGoogleLogin,
    handleResetMfa,
  };
}
