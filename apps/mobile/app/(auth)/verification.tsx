import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams, Stack } from 'expo-router';
import * as Haptics from 'expo-haptics';
import * as Linking from 'expo-linking';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/BentoCard';
import BrutalistModal from '@/components/ui/BrutalistModal';
import { useAuthStore } from '@/store/useAuthStore';
import { useVerificationStore } from '@/store/useVerificationStore';

export default function VerificationScreen() {
  const { email } = useLocalSearchParams<{ email: string }>();
  
  const [modalVisible, setModalVisible] = useState(false);
  const [modalConfig, setModalConfig] = useState({ title: '', message: '', type: 'error' as any });

  const user = useAuthStore((state) => state.user);
  const { isVerified, isLoading, isResending, error, checkStatus, resendEmail, reset } = useVerificationStore();

  const userEmail = email || user?.email || '';
  const userId = user?.id || '';

  const showModal = (title: string, message: string, type: any = 'error') => {
    setModalConfig({ title, message, type });
    setModalVisible(true);
  };

  // Cek status verifikasi saat screen mount
  useEffect(() => {
    if (userId) {
      checkStatus(userId);
    }
  }, [userId]);

  // Navigate ke home jika sudah terverifikasi
  useEffect(() => {
    if (isVerified === true) {
      router.replace('/(tabs)');
    }
  }, [isVerified]);

  const handleResendEmail = async () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      await resendEmail();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      showModal('EMAIL SENT', 'Link verifikasi telah dikirim ulang ke email kamu.', 'success');
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      showModal('SEND FAILED', typeof error === 'string' ? error : 'Gagal kirim email verifikasi.', 'error');
    }
  };

  const handleCheckNow = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await checkStatus(userId);
  };

  const handleGoToLogin = () => {
    reset();
    useAuthStore.getState().logout();
    router.replace('/(auth)/login');
  };

  // Handle deep link dari email verification
  useEffect(() => {
    const handleDeepLink = async (event: { url: string }) => {
      const url = event.url;
      // Parse URL untuk get hash
      // Format: appschema://verify-email?userId=xxx&hash=xxx
      const parsed = Linking.parse(url);
      if (parsed.queryParams?.hash && parsed.queryParams?.userId) {
        const { userId: uid, hash } = parsed.queryParams as { userId: string; hash: string };
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        // Trigger verification
      }
    };

    const subscription = Linking.addEventListener('url', handleDeepLink);
    return () => subscription.remove();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <BrutalistModal
        visible={modalVisible}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
        onClose={() => setModalVisible(false)}
      />

      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.content}>
        {/* ICON */}
        <View style={styles.iconSection}>
          <BentoCard bg={PALETTE.yellow} shadowBg={PALETTE.coral} radius={48} style={styles.iconBox}>
            <Ionicons name="mail-unlock" size={56} color={PALETTE.ink} />
          </BentoCard>
        </View>

        {/* TITLES */}
        <View style={styles.titleSection}>
          <Text style={styles.headerTitle}>VERIFY EMAIL</Text>
          <Text style={styles.headerSub}>CHECK YOUR INBOX</Text>
        </View>

        {/* MESSAGE */}
        <View style={styles.messageSection}>
          <Text style={styles.messageText}>
            Kami telah mengirim link verifikasi ke:
          </Text>
          <Text style={styles.emailText}>{userEmail}</Text>
          <Text style={styles.messageText}>
            Klik link tersebut untuk aktivasi akun.
          </Text>
        </View>

        {/* ACTIONS */}
        <View style={styles.actionSection}>
          {/* Resend Button */}
          <BentoCard 
            bg={PALETTE.card} 
            shadowBg={PALETTE.teal} 
            radius={20} 
            onPress={handleResendEmail}
            style={styles.actionBtn}
          >
            {isResending ? (
              <Text style={styles.actionBtnText}>SENDING...</Text>
            ) : (
              <>
                <Ionicons name="refresh" size={20} color={PALETTE.ink} style={{ marginRight: 8 }} />
                <Text style={styles.actionBtnText}>RESEND EMAIL</Text>
              </>
            )}
          </BentoCard>

          {/* Check Status Button */}
          <BentoCard 
            bg={PALETTE.secondary} 
            shadowBg={PALETTE.ink} 
            radius={20} 
            onPress={handleCheckNow}
            style={styles.actionBtn}
          >
            {isLoading ? (
              <Text style={styles.actionBtnText}>CHECKING...</Text>
            ) : (
              <>
                <Ionicons name="checkmark-circle" size={20} color={PALETTE.ink} style={{ marginRight: 8 }} />
                <Text style={styles.actionBtnText}>CHECK STATUS</Text>
              </>
            )}
          </BentoCard>
        </View>

        {/* ERROR MESSAGE */}
        {error && (
          <View style={styles.errorSection}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}
      </View>

      {/* FOOTER */}
      <View style={styles.footerSection}>
        <TouchableOpacity style={styles.linkBtn} onPress={handleGoToLogin}>
          <Text style={styles.linkBtnText}>GANTI AKUN</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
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
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  iconSection: { marginBottom: 32 },
  iconBox: { 
    width: 120, 
    height: 120, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  titleSection: { alignItems: 'center', marginBottom: 32 },
  headerTitle: { 
    fontFamily: THEME.font.bold, 
    fontSize: 32, 
    color: PALETTE.ink, 
    letterSpacing: -1, 
    marginBottom: 8 
  },
  headerSub: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 12, 
    color: PALETTE.gray, 
    letterSpacing: 1.5 
  },
  messageSection: { alignItems: 'center', marginBottom: 40 },
  messageText: { 
    fontFamily: THEME.font.sans, 
    fontSize: 16, 
    color: PALETTE.ink, 
    textAlign: 'center',
    marginBottom: 8
  },
  emailText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 18, 
    color: PALETTE.teal,
    marginBottom: 16
  },
  actionSection: { width: '100%', gap: 16 },
  actionBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    paddingVertical: 16 
  },
  actionBtnText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 14, 
    color: PALETTE.ink, 
    letterSpacing: 1 
  },
  errorSection: { 
    marginTop: 16, 
    padding: 12, 
    backgroundColor: PALETTE.coral, 
    borderRadius: 12,
    borderWidth: 2,
    borderColor: PALETTE.ink
  },
  errorText: { 
    fontFamily: THEME.font.mono, 
    fontSize: 12, 
    color: PALETTE.ink,
    textAlign: 'center'
  },
  footerSection: { alignItems: 'center', marginTop: 24 },
  linkBtn: { paddingVertical: 8 },
  linkBtnText: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 14, 
    color: PALETTE.gray,
    textDecorationLine: 'underline'
  },
});