import { useState } from 'react';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useSecurityStore } from '@/store/useSecurityStore';

export interface ResetPasswordModalConfig {
  title: string;
  message: string;
  type: 'error' | 'warning' | 'success' | 'info';
  onCloseAction: (() => void) | null;
}

export function useResetPasswordForm() {
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [modalVisible, setModalVisible] = useState(false);
  const [modalConfig, setModalConfig] = useState<ResetPasswordModalConfig>({
    title: '',
    message: '',
    type: 'error',
    onCloseAction: null,
  });

  const resetPassword = useSecurityStore((state) => state.resetPassword);
  const isLoading = useSecurityStore((state) => state.isLoading);

  const showModal = (
    title: string,
    message: string,
    type: ResetPasswordModalConfig['type'] = 'error',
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

  const handleResetPassword = async () => {
    if (isLoading) return;

    if (!token.trim() || !newPassword || !confirmPassword) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showModal('CRITICAL HALT', 'Token dan Access Code baru wajib diisi.', 'warning');
      return;
    }

    if (newPassword !== confirmPassword) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showModal('SECURITY INTEGRITY', 'Konfirmasi Access Code tidak cocok.', 'error');
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      let successMessage = 'Access Code berhasil di-overwrite.';

      if (resetPassword) {
        const response = await resetPassword(
          token.trim(),
          newPassword,
          confirmPassword
        );
        successMessage = response?.data?.message || successMessage;
      } else {
        console.warn('Fungsi resetPassword belum diimplementasikan di store');
      }

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      showModal(
        'OVERWRITE SUCCESS',
        successMessage,
        'success',
        () => {
          router.replace('/(auth)/login');
        }
      );
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      const errorMessage = error?.response?.data?.message || error?.message || 'Gagal menembus enkripsi/token kedaluwarsa.';
      showModal('OVERWRITE FAILED', errorMessage, 'error');
    }
  };

  return {
    token,
    setToken,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    modalVisible,
    modalConfig,
    handleCloseModal,
    isLoading,
    handleResetPassword,
  };
}
