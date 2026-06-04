import { useState, useEffect } from 'react';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { useAuthStore } from '@/store/useAuthStore';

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
  const [modalVisible, setModalVisible] = useState(false);
  const [modalConfig, setModalConfig] = useState<RegisterModalConfig>({
    title: '',
    message: '',
    type: 'error',
    onCloseAction: null,
  });

  const register = useAuthStore((state) => state.register);
  const loginWithOAuth = useAuthStore((state) => state.loginWithOAuth);
  const isAuthLoading = useAuthStore((state) => state.isLoading);
  const isLoading = isAuthLoading || isGoogleLoading;

  useEffect(() => {
    const clientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
    GoogleSignin.configure({
      webClientId: clientId || '',
      offlineAccess: true,
      scopes: ['profile', 'email'],
    });
  }, []);

  const showModal = (
    title: string,
    message: string,
    type: RegisterModalConfig['type'] = 'error',
    onCloseAction: (() => void) | null = null
  ) => {
    setModalConfig({ title, message, type, onCloseAction });
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    if (modalConfig.onCloseAction) {
      modalConfig.onCloseAction();
    }
  };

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

      const successMessage = response?.message || 'Registration successful. Please check your email to verify your account.';

      showModal(
        'REGISTRATION SUCCESS',
        successMessage,
        'success',
        () => {
          router.replace({
            pathname: '/verify-email' as any,
            params: { email: email.trim() }
          });
        }
      );
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      const errorMessage = error?.message || (typeof error === 'string' ? error : 'Gagal terhubung ke Core Engine.');
      showModal('REGISTRATION FAILED', errorMessage, 'error');
    }
  };

  const handleGoogleRegister = async () => {
    if (isLoading) return;
    setIsGoogleLoading(true);

    try {
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
      try { await GoogleSignin.signOut(); } catch (_) {}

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
      showModal('GOOGLE AUTH FAILED', error?.message || 'Gagal terhubung ke akun Google.', 'error');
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
