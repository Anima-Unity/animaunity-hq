import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import * as Haptics from 'expo-haptics';
import * as Linking from 'expo-linking';
import { Ionicons } from '@expo/vector-icons';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/BentoCard';
import { useVerificationStore } from '@/store/useVerificationStore';
import { useAuthStore } from '@/store/useAuthStore';

/**
 * Deep Link Verification Screen
 * 
 * Handle incoming deep link: animaunitymobile://verify-email?id=xxx&hash=xxx&expires=xxx&signature=xxx
 * 
 * Flow:
 * 1. Get params from deep link
 * 2. Call POST /verify-email with id & hash
 * 3. On success → navigate to home
 * 4. On error → show error and redirect to verification screen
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
  const [processing, setProcessing] = useState(true);
  const [message, setMessage] = useState('Memproses verifikasi...');
  
  const { verify, isVerified, isLoading } = useVerificationStore();
  const { checkAuth } = useAuthStore();

  useEffect(() => {
    // Handle redirect status from API
    if (status === 'success') {
      handleSuccess();
    } else if (status === 'already_verified') {
      setMessage('Email sudah terverifikasi sebelumnya');
      setProcessing(false);
      setTimeout(() => router.replace('/(tabs)'), 1500);
    } else if (error) {
      setMessage(`Error: ${error}`);
      setProcessing(false);
      setTimeout(() => router.replace('/(auth)/verification'), 2000);
    } else if (id && hash) {
      // Process verification
      handleVerification(id, hash);
    } else {
      // No params, redirect to verification screen
      setMessage('Parameter tidak lengkap');
      setProcessing(false);
      setTimeout(() => router.replace('/(auth)/verification'), 1500);
    }
  }, [id, hash, status, error]);

  const handleVerification = async (userId: string, verificationHash: string) => {
    try {
      setProcessing(true);
      setMessage('Memverifikasi email...');
      
      const success = await verify(userId, verificationHash);
      
      if (success) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setMessage('Email berhasil diverifikasi!');
        
        // Refresh auth state
        await checkAuth();
        
        setTimeout(() => router.replace('/(tabs)'), 1500);
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        setMessage('Verifikasi gagal. Silakan coba lagi.');
        setProcessing(false);
        setTimeout(() => router.replace('/(auth)/verification'), 2000);
      }
    } catch (err: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setMessage(err?.message || 'Terjadi kesalahan saat verifikasi.');
      setProcessing(false);
      setTimeout(() => router.replace('/(auth)/verification'), 2000);
    }
  };

  const handleSuccess = async () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setMessage('Email berhasil diverifikasi!');
    
    // Refresh auth state
    await checkAuth();
    
    setTimeout(() => router.replace('/(tabs)'), 1500);
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.content}>
        <BentoCard 
          bg={processing ? PALETTE.yellow : PALETTE.green} 
          shadowBg={PALETTE.ink} 
          radius={48} 
          style={styles.iconBox}
        >
          {processing ? (
            <ActivityIndicator size="large" color={PALETTE.ink} />
          ) : (
            <Ionicons name="checkmark-circle" size={56} color={PALETTE.ink} />
          )}
        </BentoCard>

        <Text style={styles.message}>{message}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PALETTE.paper,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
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
    fontSize: 18,
    color: PALETTE.ink,
    textAlign: 'center',
  },
});