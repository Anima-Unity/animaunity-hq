import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

// 🔥 IMPORT THEME ENGINE & AXIOS API
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, BrutalistModal } from '@/components/ui';
import { api } from '@/services/api/client';

export default function VerifyEmailTokenScreen() {
  // 1. Ekstrak token dari URL secara otomatis (Deep Link)
  const { token } = useLocalSearchParams();
  
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('DECRYPTING CREDENTIALS...');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setMessage('NO TOKEN DETECTED IN TRANSMISSION.');
      return;
    }

    const verifyToken = async () => {
      try {
        // ✅ REVISI: Tembak menggunakan instance API terpusat, bukan fetch raw
        const response = await api.post('/auth/email/verify', { token });

        if (response.status === 200 || response.data) {
          setStatus('success');
          setMessage('IDENTITY CONFIRMED. WELCOME TO ANIMA UNITY.');
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
      } catch (error: any) {
        setStatus('error');
        // Tangkap pesan error dari backend jika token expired
        setMessage(error.response?.data?.message || error.message || 'INVALID OR EXPIRED TOKEN.');
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
    };

    verifyToken();
  }, [token]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.centerWrapper}>
        
        {/* Dark Bento Box Style Terintegrasi */}
        <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={24} style={styles.bentoBox}>
          <View style={styles.header}>
            <Ionicons 
              name={status === 'loading' ? 'sync' : status === 'success' ? 'checkmark-circle' : 'warning'} 
              size={32} 
              color={status === 'success' ? PALETTE.green : status === 'error' ? PALETTE.coral : PALETTE.ink} 
            />
            <Text style={styles.headerText}>SYSTEM VERIFICATION</Text>
          </View>
          
          <View style={styles.content}>
            {status === 'loading' && <ActivityIndicator size="large" color={PALETTE.ink} />}
            <Text style={styles.statusText}>{message}</Text>
          </View>

          {status !== 'loading' && (
            <BentoCard 
              bg={status === 'success' ? PALETTE.green : PALETTE.coral} 
              shadowBg={PALETTE.ink} 
              radius={16} 
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                router.replace('/(auth)/login');
              }} 
              style={styles.actionBtn}
            >
              <Text style={styles.buttonText}>
                {status === 'success' ? 'PROCEED TO LOGIN' : 'BACK TO SAFETY'}
              </Text>
            </BentoCard>
          )}
        </BentoCard>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  centerWrapper: { flex: 1, justifyContent: 'center', padding: 24 },
  bentoBox: { padding: 24, borderWidth: 3, borderColor: PALETTE.ink },
  header: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 2, borderColor: PALETTE.ink, paddingBottom: 16, marginBottom: 24, gap: 12 },
  headerText: { fontFamily: THEME.font.bold, color: PALETTE.ink, fontSize: 18, letterSpacing: 1 },
  content: { minHeight: 120, justifyContent: 'center', alignItems: 'center', gap: 20 },
  statusText: { fontFamily: THEME.font.monoBold, color: PALETTE.gray, fontSize: 12, textAlign: 'center', letterSpacing: 1, lineHeight: 20 },
  actionBtn: { paddingVertical: 16, alignItems: 'center', marginTop: 12 },
  buttonText: { fontFamily: THEME.font.bold, color: PALETTE.ink, fontSize: 14, letterSpacing: 1 }
});
