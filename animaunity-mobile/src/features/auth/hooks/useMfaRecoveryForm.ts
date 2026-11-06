import { useState } from 'react';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useSecurityStore } from '@/store/useSecurityStore';
import { useAlertStore } from '@/store/useAlertStore';

export function useMfaRecoveryForm() {
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const requestMfaReset = useSecurityStore((state) => state.requestMfaReset);
  const verifyMfaReset = useSecurityStore((state) => state.verifyMfaReset);
  const isLoading = useSecurityStore((state) => state.isLoading);
  
  const showAlert = useAlertStore((state) => state.showAlert);
  const hideAlert = useAlertStore((state) => state.hideAlert);

  const handleRequestOtp = async () => {
    if (isLoading) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    try {
      await requestMfaReset();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setOtpSent(true);
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      
      const rawMessage = error?.message || '';
      let refinedMessage = 'CRITICAL: Failed to establish handshake with the central mail server.';

      if (rawMessage.toLowerCase().includes('sesi') || rawMessage.toLowerCase().includes('tidak ditemukan')) {
        refinedMessage = 'SESSION_ERROR: Active email session could not be resolved. Please re-authenticate at Gateway.';
      }

      showAlert({
        type: 'ERROR',
        title: 'TRANSMISSION_FAILED',
        message: refinedMessage,
        buttons: [{ text: 'ACKNOWLEDGE', onPress: () => hideAlert() }]
      });
    }
  };

  const handleVerifyOtp = async () => {
    if (isLoading) return;

    if (!otpCode.trim() || otpCode.length < 6) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      
      showAlert({
        type: 'ERROR',
        title: 'SYSTEM_HALTED',
        message: 'SECURITY_ALERT: Complete 6-digit OTP configuration is required to initiate bypass protocol, Commander.',
        buttons: [{ text: 'ACKNOWLEDGE', onPress: () => hideAlert() }]
      });
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

    try {
      await verifyMfaReset(otpCode.trim());
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      showAlert({
        type: 'SUCCESS',
        title: 'OVERRIDE_SUCCESS',
        message: 'MFA protocol overridden permanently. System will re-route nodes back to Gateway to acquire new security clearance tokens.',
        buttons: [
          {
            text: 'ACKNOWLEDGE_PROMPT',
            onPress: () => {
              hideAlert();
              router.back();
            }
          }
        ]
      });
      
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      
      showAlert({
        type: 'ERROR',
        title: 'ACCESS_DENIED',
        message: error?.message || 'CRITICAL_AUTH: Provided OTP code sequence is invalid or has expired.',
        buttons: [{ text: 'ACKNOWLEDGE', onPress: () => hideAlert() }]
      });
    }
  };

  const handleOtpChange = (text: string) => {
    setOtpCode(text.replace(/[^0-9]/g, ''));
  };

  return {
    otpCode,
    otpSent,
    isLoading,
    handleRequestOtp,
    handleVerifyOtp,
    handleOtpChange,
  };
}
