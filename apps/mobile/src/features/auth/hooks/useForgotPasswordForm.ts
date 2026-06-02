import { useState } from 'react';
import { router, Href } from 'expo-router'; // ✅ Href ditambahkan di sini bersama router
import * as Haptics from 'expo-haptics';
import { useSecurityStore } from '@/store/useSecurityStore';

export interface ForgotPasswordModalConfig {
  title: string;
  message: string;
  type: 'error' | 'warning' | 'success' | 'info';
  onCloseAction: (() => void) | null;
}

export function useForgotPasswordForm() {
  const [email, setEmail] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [modalConfig, setModalConfig] = useState<ForgotPasswordModalConfig>({
    title: '',
    message: '',
    type: 'error',
    onCloseAction: null,
  });

  const forgotPassword = useSecurityStore((state) => state.forgotPassword);
  const isLoading = useSecurityStore((state) => state.isLoading);

  const showModal = (
    title: string,
    message: string,
    type: ForgotPasswordModalConfig['type'] = 'error',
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

  const handleRequestReset = async () => {
    if (isLoading) return;

    if (!email.trim()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showModal('SYSTEM HALTED', 'Masukkan EMAIL ID terminal Anda, Commander.', 'warning');
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      let successMessage = 'Transmisi pemulihan berhasil dikirim.';
      
      if (forgotPassword) {
        const response = await forgotPassword(email.trim());
        successMessage = response?.data?.message || successMessage;
      } else {
        console.warn('Fungsi forgotPassword belum diimplementasikan di store');
      }
      
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      showModal(
        'SIGNAL TRANSMITTED',
        successMessage,
        'success',
        () => {
          router.push('/reset-password' as Href); // ✅ Ditambahkan as Href
        }
      );
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      const errorMessage = error?.response?.data?.message || error?.message || 'Gagal mengirimkan transmisi pemulihan.';
      showModal('TRANSMISSION FAILED', errorMessage, 'error');
    }
  };

  return {
    email,
    setEmail,
    modalVisible,
    modalConfig,
    handleCloseModal,
    isLoading,
    handleRequestReset,
  };
}
