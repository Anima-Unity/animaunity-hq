import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/BentoCard';
import { useVerificationStore } from '@/store/useVerificationStore';

/**
 * Deep Link Verification Screen
 * 
 * Handle incoming universal link: 
 * https://b0c0-118-137-136-25.ngrok-free.app/verify-email?id=xxx&hash=xxx
 * 
 * Flow:
 * 1. Get params from URL (id, hash dari email link)
 * 2. Call POST /verify-email with id & hash (tanpa auth)
 * 3. On success → navigate to home
 * 4. On error → show error + resend button
 * 
 * PENTING: Verifikasi dilakukan berdasarkan id & hash dari URL,
 * bukan berdasarkan user yang sedang login di app.
 */
export default function VerifyEmailScreen() {
  const { id, hash, expires, signature, status, error } = useLocalSearchParams<{
    id?: string;
    hash?: string;
    expires?: string;
    signature?: string;
    status?: string;
    error?: string;
  }>();
  
  const router = useRouter();
  const [message, setMessage] = useState('Memproses verifikasi...');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  const { verify, isLoading } = useVerificationStore();

  const isProcessing = !status && !error && id && hash;

  useEffect(() => {
    // Handle redirect status dari API (dari __invoke method)
    if (status === 'success') {
      handleSuccess();
    } else if (status === 'already_verified') {
      setMessage('Email sudah terverifikasi sebelumnya');
      setTimeout(() => router.replace('/(tabs)'), 1500);
    } else if (status === 'expired') {
      setMessage('Link verifikasi sudah expired');
      setErrorMsg('Silakan klik "Kirim Ulang" untuk mendapat link baru');
    } else if (error) {
      setMessage(`Error: ${error}`);
      setErrorMsg(error);
    } else if (id && hash) {
      // Process verification - menggunakan id & hash dari URL (bukan dari user login)
      handleVerification(id, hash);
    } else {
      // No params, redirect to verification screen
      setMessage('Parameter tidak lengkap');
      setErrorMsg('Silakan verifikasi melalui aplikasi');
      setTimeout(() => router.replace('/(auth)/verification'), 2000);
    }
  }, [id, hash, status, error]);

  /**
   * Verifikasi email berdasarkan id & hash dari URL
   * 
   * PENTING: Ini adalah verifikasi untuk user YANG BARU (belum login)
   * bukan user yang sedang aktif di app. Kita tidak memanggil checkAuth()
   * karena itu akan menghasilkan user yang salah.
   */
  const handleVerification = async (userId: string, verificationHash: string) => {
    try {
      setMessage('Memverifikasi email...');
      setErrorMsg(null);
      
      // Panggil API verifikasi dengan id & hash dari URL
      const success = await verify(userId, verificationHash);
      
      if (success) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setMessage('Email berhasil diverifikasi!');
        
        // TIDAK memanggil checkAuth() karena:
        // - User yang diverifikasi mungkin berbeda dengan user yang login
        // - checkAuth() akan mengambil user dari token yang tersimpan
        // - Ini menyebabkan bug "user sebelumnya" yang dimaksud
        
        // Langsung navigate ke tabs - jika perlu login ulang, akan di-handle oleh app
        setTimeout(() => router.replace('/(tabs)'), 1500);
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        setMessage('Verifikasi gagal');
        setErrorMsg('Silakan coba lagi atau klik "Kirim Ulang"');
      }
    } catch (err: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setMessage('Terjadi kesalahan');
      setErrorMsg(err?.message || 'Silakan coba lagi');
    }
  };

  const handleSuccess = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setMessage('Email berhasil diverifikasi!');
    setTimeout(() => router.replace('/(tabs)'), 1500);
  };

  const handleResend = () => {
    router.replace('/(auth)/verification');
  };

  const handleGoHome = () => {
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.content}>
        {/* ICON */}
        <BentoCard 
          bg={isProcessing ? PALETTE.yellow : errorMsg ? PALETTE.coral : PALETTE.green} 
          shadowBg={PALETTE.ink} 
          radius={48} 
          style={styles.iconBox}
        >
          {isProcessing ? (
            <ActivityIndicator size="large" color={PALETTE.ink} />
          ) : errorMsg ? (
            <Ionicons name="close-circle" size={56} color={PALETTE.ink} />
          ) : (
            <Ionicons name="checkmark-circle" size={56} color={PALETTE.ink} />
          )}
        </BentoCard>

        {/* MESSAGE */}
        <Text style={styles.message}>{message}</Text>

        {/* ERROR */}
        {errorMsg && (
          <Text style={styles.errorText}>{errorMsg}</Text>
        )}

        {/* ACTIONS */}
        {errorMsg && (
          <View style={styles.actions}>
            <BentoCard 
              bg={PALETTE.teal} 
              shadowBg={PALETTE.ink} 
              radius={20} 
              onPress={handleResend}
              style={styles.actionBtn}
            >
              <Ionicons name="refresh" size={20} color={PALETTE.ink} style={{ marginRight: 8 }} />
              <Text style={styles.actionBtnText}>KIRIM ULANG</Text>
            </BentoCard>

            <BentoCard 
              bg={PALETTE.card} 
              shadowBg={PALETTE.gray} 
              radius={20} 
              onPress={handleGoHome}
              style={styles.actionBtn}
            >
              <Text style={styles.actionBtnText}>KE HALAMAN UTAMA</Text>
            </BentoCard>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PALETTE.paper,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconBox: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  message: {
    fontFamily: THEME.font.bold,
    fontSize: 24,
    color: PALETTE.ink,
    textAlign: 'center',
    marginBottom: 16,
  },
  errorText: {
    fontFamily: THEME.font.sans,
    fontSize: 14,
    color: PALETTE.gray,
    textAlign: 'center',
    marginBottom: 24,
  },
  actions: {
    width: '100%',
    gap: 16,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  actionBtnText: {
    fontFamily: THEME.font.bold,
    fontSize: 14,
    color: PALETTE.ink,
    letterSpacing: 1,
  },
});