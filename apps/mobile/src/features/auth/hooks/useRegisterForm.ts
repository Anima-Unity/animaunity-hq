// apps/mobile/src/features/auth/hooks/useRegisterForm.ts
import { useState, useEffect } from 'react';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { useAuthStore } from '@/store/useAuthStore';
import { useAlertStore } from '@/store/useAlertStore';

export interface RegisterModalConfig {
  title: string;
  message: string;
  type: 'error' | 'warning' | 'success' | 'info';
  onCloseAction: (() => void) | null;
}

export function useRegisterForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const register = useAuthStore((state) => state.register);
  const loginWithOAuth = useAuthStore((state) => state.loginWithOAuth);
  const isAuthLoading = useAuthStore((state) => state.isLoading);
  const isLoading = isAuthLoading || isGoogleLoading;

  const showAlert = useAlertStore((state) => state.showAlert);
  const hideAlert = useAlertStore((state) => state.hideAlert);

  useEffect(() => {
    const clientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
    GoogleSignin.configure({
      webClientId: clientId || '',
      offlineAccess: true,
      scopes: ['profile', 'email'],
    });
  }, []);

  // Helper: mapping type lama → format AlertStore baru
  const mapType = (type: RegisterModalConfig['type']): 'SUCCESS' | 'ERROR' | 'SYSTEM' => {
    if (type === 'success') return 'SUCCESS';
    if (type === 'error' || type === 'warning') return 'ERROR';
    return 'SYSTEM';
  };

  const showModal = (
    title: string,
    message: string,
    type: RegisterModalConfig['type'] = 'error',
    onCloseAction: (() => void) | null = null
  ) => {
    showAlert({
      type: mapType(type),
      title,
      message,
      buttons: onCloseAction
        ? [
            {
              text: 'ACKNOWLEDGE',
              onPress: () => {
                hideAlert();
                onCloseAction();
              },
            },
          ]
        : [], // fallback button otomatis ditangani GlobalAlertModal
    });
  };

  // Dummy — dipertahankan agar RegisterForm.tsx tidak perlu diubah
  const modalVisible = false;
  const modalConfig: RegisterModalConfig = {
    title: '',
    message: '',
    type: 'error',
    onCloseAction: null,
  };
  const handleCloseModal = () => {};

  const handleRegister = async () => {
    if (isLoading) return;

    if (!name.trim() || !email.trim() || !password || !passwordConfirm) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showModal('SYSTEM HALTED', 'Semua form registrasi wajib diisi, Rekrut.', 'warning');
      return;
    }

    if (password !== passwordConfirm) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showModal('SECURITY ALERT', 'Access Code dan konfirmasi tidak cocok.', 'error');
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      const response = await register(name, email, password, passwordConfirm);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      const successMessage =
        response?.message ||
        'Registration successful. Please check your email to verify your account.';

      showModal(
        'REGISTRATION SUCCESS',
        successMessage,
        'success',
        () => {
          router.replace({
            pathname: '/verify-email' as any,
            params: { email: email.trim() },
          });
        }
      );
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      const errorMessage =
        error?.message ||
        (typeof error === 'string' ? error : 'Gagal terhubung ke Core Engine.');
      showModal('REGISTRATION FAILED', errorMessage, 'error');
    }
  };

  const handleGoogleRegister = async () => {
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
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      if (result?.mfaRequired) {
        router.replace('/(auth)/login' as any);
        return;
      }

      router.replace('/(tabs)');
    } catch (error: any) {
      if (error.code === 'ASYNC_OP_IN_PROGRESS') return;
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      showModal(
        'GOOGLE AUTH FAILED',
        error?.message || 'Gagal terhubung ke akun Google.',
        'error'
      );
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return {
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    passwordConfirm,
    setPasswordConfirm,
    modalVisible,
    modalConfig,
    handleCloseModal,
    isLoading,
    isGoogleLoading,
    handleRegister,
    handleGoogleRegister,
  };
}