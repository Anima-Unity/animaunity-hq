import { useState } from 'react';
import { router } from 'expo-router';
import { useSecurityStore } from '@/store/useSecurityStore';
import { useAlertStore } from '@/store/useAlertStore';

export function useChangePasswordForm() {
  const { changePassword, isLoading } = useSecurityStore();
  const showAlert = useAlertStore((state) => state.showAlert);
  // 1. Ekstrak fungsi hideAlert dari store
  const hideAlert = useAlertStore((state) => state.hideAlert);

  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async () => {
    // Validasi lokal (Basic)
    if (!oldPassword || !newPassword || !confirmPassword) {
      showAlert({
        type: 'ERROR',
        title: 'Validasi Gagal',
        message: 'Semua kolom kata sandi wajib diisi.'
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      showAlert({
        type: 'ERROR',
        title: 'Validasi Gagal',
        message: 'Kata sandi baru dan konfirmasi tidak cocok.'
      });
      return;
    }

    try {
      const res = await changePassword(oldPassword, newPassword, confirmPassword);
      
      showAlert({
        type: 'SUCCESS',
        title: 'Berhasil',
        message: res.data?.message || 'Kata sandi berhasil diperbarui.',
        buttons: [
          {
            text: 'Mengerti',
            style: 'default',
            onPress: () => {
              // 2. Tutup alert terlebih dahulu
              hideAlert();
              
              // 3. Kosongkan form
              setOldPassword('');
              setNewPassword('');
              setConfirmPassword('');
              
              // 4. Navigasi kembali dengan aman (mencegah error GO_BACK)
              if (router.canGoBack()) {
                router.back();
              } else {
                router.replace('/profile/settings');
              }
            }
          }
        ]
      });
    } catch (error: any) {
      // Pesan error dari backend
      showAlert({
        type: 'ERROR',
        title: 'Gagal',
        message: error.message
      });
    }
  };

  return {
    oldPassword,
    setOldPassword,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    isLoading,
    handleSubmit,
  };
}
