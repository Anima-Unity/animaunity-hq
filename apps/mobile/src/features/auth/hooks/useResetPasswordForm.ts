import { useState } from 'react';
import { router, Href } from 'expo-router'; 
import * as Haptics from 'expo-haptics';
import { useSecurityStore } from '@/store/useSecurityStore';
import { useAlertStore } from '@/store/useAlertStore'; 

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
  const showAlert = useAlertStore((state) => state.showAlert); 

  // 👇 FIX MAPPING: Menerjemahkan type huruf kecil ke UPPERCASE standar GlobalAlertModal
  const mapAlertType = (type: ResetPasswordModalConfig['type']): 'SUCCESS' | 'ERROR' | 'WARNING' | 'SYSTEM' => {
    if (type === 'success') return 'SUCCESS';
    if (type === 'error') return 'ERROR';
    if (type === 'warning') return 'WARNING';
    return 'SYSTEM';
  };

  const showModal = (
    title: string,
    message: string,
    type: ResetPasswordModalConfig['type'] = 'error',
    onCloseAction: (() => void) | null = null
  ) => {
    setModalConfig({ title, message, type, onCloseAction });
    setModalVisible(true);

    showAlert({
      title,
      message,
      type: mapAlertType(type), // 🔥 Disuntikkan type mapper disini
      onCloseAction: () => {
        setModalVisible(false);
        if (onCloseAction) onCloseAction();
      }
    });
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
      showModal(
        'CRITICAL_HALT', 
        'CRITICAL: Token sequence and new structural access codes cannot be null.', 
        'warning'
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showModal(
        'SECURITY_INTEGRITY_VIOLATION', 
        'ERROR: Password verification mismatch. Access code strings must be identical.', 
        'error'
      );
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      let successMessage = 'Credential database override successful. Access code has been rewritten.';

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

      showAlert({
        title: 'OVERWRITE_SUCCESSFUL',
        message: successMessage,
        type: 'SUCCESS', // 🔥 Kirim UPPERCASE secara langsung disini
        onCloseAction: () => {
          setModalVisible(false);
        }
      });

      setModalConfig({
        title: 'OVERWRITE_SUCCESSFUL',
        message: successMessage,
        type: 'success',
        onCloseAction: null
      });
      setModalVisible(true);

      setTimeout(() => {
        router.replace('/(auth)/login' as Href);
      }, 800);

    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      const errorMessage = 
        error?.response?.data?.message || 
        error?.message || 
        'OVERWRITE_FAILED: Security handshake rejected. Token expired or cryptography signature is invalid.';
        
      showModal('OVERWRITE_FAILED', errorMessage, 'error');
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
