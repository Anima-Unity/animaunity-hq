import { useState } from 'react';
import { Alert } from 'react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useSecurityStore } from '@/store/useSecurityStore';

export interface MfaRecoveryModalConfig {
  title: string;
  message: string;
  type: 'error' | 'warning' | 'success' | 'info';
}

export function useMfaRecoveryForm() {
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  
  const [modalVisible, setModalVisible] = useState(false);
  const [modalConfig, setModalConfig] = useState<MfaRecoveryModalConfig>({
    title: '',
    message: '',
    type: 'error',
  });

  const requestMfaReset = useSecurityStore((state) => state.requestMfaReset);
  const verifyMfaReset = useSecurityStore((state) => state.verifyMfaReset);
  const isLoading = useSecurityStore((state) => state.isLoading);

  const showModal = (title: string, message: string, type: MfaRecoveryModalConfig['type'] = 'error') => {
    setModalConfig({ title, message, type });
    setModalVisible(true);
  };

  const handleCloseModal = () => setModalVisible(false);

  const handleRequestOtp = async () => {
    if (isLoading) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    try {
      await requestMfaReset();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setOtpSent(true);
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      showModal('TRANSMISSION FAILED', error?.message || "Gagal menghubungi mail server.", 'error');
    }
  };

  const handleVerifyOtp = async () => {
    if (isLoading) return;

    if (!otpCode.trim() || otpCode.length < 6) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showModal('SYSTEM HALTED', 'Masukkan 6-digit OTP dengan lengkap, Commander.', 'warning');
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

    try {
      await verifyMfaReset(otpCode.trim());
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      Alert.alert(
        'OVERRIDE SUCCESS 🔥',
        'Gembok 2FA berhasil dihancurkan secara permanen. Sistem akan mengarahkan Anda kembali ke Gateway untuk mengambil token otorisasi baru.',
        [
          {
            text: 'ACKNOWLEDGE',
            onPress: () => {
              router.back();
            }
          }
        ]
      );
      
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      showModal('ACCESS DENIED', error?.message || "Kode OTP tidak valid atau hangus.", 'error');
    }
  };

  const handleOtpChange = (text: string) => {
    setOtpCode(text.replace(/[^0-9]/g, ''));
  };

  return {
    otpCode,
    otpSent,
    modalVisible,
    modalConfig,
    handleCloseModal,
    isLoading,
    handleRequestOtp,
    handleVerifyOtp,
    handleOtpChange,
  };
}
