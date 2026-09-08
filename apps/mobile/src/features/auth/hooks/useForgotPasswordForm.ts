import { useState } from 'react';
import { router, Href } from 'expo-router'; // ✅ Tetap aman bersama router
import * as Haptics from 'expo-haptics';
import { useSecurityStore } from '@/store/useSecurityStore';
import { useAlertStore } from '@/store/useAlertStore';

export interface ForgotPasswordModalConfig {
  title: string;
  message: string;
  type: 'error' | 'warning' | 'success' | 'info';
  onCloseAction: (() => void) | null;
}

export function useForgotPasswordForm() {
  const [email, setEmail] = useState('');
  
  // State lokal tetap dipertahankan demi kecocokan struktur data komponen luar
  const [modalVisible, setModalVisible] = useState(false);
  const [modalConfig, setModalConfig] = useState<ForgotPasswordModalConfig>({
    title: '',
    message: '',
    type: 'error',
    onCloseAction: null,
  });

  const forgotPassword = useSecurityStore((state) => state.forgotPassword);
  const isLoading = useSecurityStore((state) => state.isLoading);
  const showAlert = useAlertStore((state) => state.showAlert);

  const showModal = (
    title: string,
    message: string,
    type: ForgotPasswordModalConfig['type'] = 'error',
    onCloseAction: (() => void) | null = null
  ) => {
    setModalConfig({ title, message, type: 'SUCCESS', onCloseAction });
    setModalVisible(true);

    // Kirim data ke global alert store
    showAlert({
      title,
      message,
      type: 'SUCCESS',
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

  const handleRequestReset = async () => {
    if (isLoading) return;

    if (!email.trim()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showModal(
        'SYSTEM_HALTED', 
        'CRITICAL: Target terminal routing address (EMAIL_ID) cannot be null.', 
        'warning'
      );
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      let successMessage = 'Identity patch override packets successfully dispatched to destination node.';
      
      if (forgotPassword) {
        const response = await forgotPassword(email.trim());
        successMessage = response?.data?.message || successMessage;
      } else {
        console.warn('Fungsi forgotPassword belum diimplementasikan di store');
      }
      
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      // 1. Tampilkan notifikasi sukses ke global alert
      showAlert({
        title: 'LINK_OVERRIDE_DISPATCHED',
        message: successMessage,
        type: 'SUCCESS',
        onCloseAction: () => {
          setModalVisible(false);
        }
      });

      // 2. SINKRONISASI LOKAL: Tetap update state lokal agar kompatibilitas terjaga
      setModalConfig({
        title: 'LINK_OVERRIDE_DISPATCHED',
        message: successMessage,
        type: 'SUCCESS',
        onCloseAction: null
      });
      setModalVisible(true);

      // 3. JALUR AMAN NAVIGASI: Pindahkan router keluar dari callback store global.
      // Memberikan jeda mikro agar pengguna sempat melihat feedback sukses, lalu langsung redirect otomatis.
      setTimeout(() => {
        router.push('/reset-password' as Href);
      }, 800);

    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      const errorMessage = 
        error?.response?.data?.message || 
        error?.message || 
        'TRANSMISSION_ERROR: Secure handshake rejected by network auth server.';
        
      showModal('OVERRIDE_FAILED', errorMessage, 'error');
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
