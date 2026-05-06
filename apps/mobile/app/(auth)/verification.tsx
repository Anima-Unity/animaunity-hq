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
  const { 
    email, 
    userId: urlUserId, 
    hash: urlHash, 
    status: urlStatus,
    error: urlError 
  } = useLocalSearchParams<{ 
    email?: string; 
    userId?: string; 
    hash?: string; 
    status?: string;
    error?: string;
  }>();
  
  const [modalVisible, setModalVisible] = useState(false);
  const [modalConfig, setModalConfig] = useState({ title: '', message: '', type: 'error' as any });

  const user = useAuthStore((state) => state.user);
  const { isVerified, isLoading, isResending, error, checkStatus, resendEmail, verify, reset } = useVerificationStore();

  const userEmail = email || user?.email || '';
  const userId = user?.id || urlUserId || '';

  const showModal = (title: string, message: string, type: any = 'error') => {
    setModalConfig({ title, message, type });
    setModalVisible(true);
  };

  // Handle URL params (from deep link)
  useEffect(() => {
    // Handle status from deep link redirect
    if (urlStatus === 'success') {
      showModal('SUCCESS', 'Email berhasil diverifikasi!', 'success');
      setTimeout(() => router.replace('/(tabs)'), 1500);
    } else if (urlStatus === 'already_verified') {
      showModal('INFO', 'Email sudah terverifikasi sebelumnya.', 'success');
    } else if (urlError) {
      showModal('ERROR', `Verifikasi gagal: ${urlError}`, 'error');
    }
  }, [urlStatus, urlError]);

  // Handle deep link params (id & hash)
  useEffect(() => {
    if (urlHash && urlUserId) {
      handleVerification(urlUserId, urlHash);
    }
  }, [urlHash, urlUserId]);

  // Cek status verifikasi saat screen mount
  useEffect(() => {
    if (userId) {
      checkStatus();
    }
  }, [userId]);

  // Navigate ke home jika sudah terverifikasi
  useEffect(() => {
    if (isVerified === true) {
      router.replace('/(tabs)');
    }
  }, [isVerified]);

  const handleVerification = async (uid: string, hash: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const success = await verify(uid, hash);
    
    if (success) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      showModal('SUCCESS', 'Email berhasil diverifikasi!', 'success');
      setTimeout(() => router.replace('/(tabs)'), 1500);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      showModal('FAILED', 'Verifikasi gagal. Silakan coba lagi.', 'error');
    }
  };

  const handleResendEmail = async () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      await resendEmail();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      showModal('EMAIL SENT', 'Link verifikasi telah dikirim ulang ke email kamu.\n\nCek inbox atau folder spam.', 'success');
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      showModal('SEND FAILED', typeof error === 'string' ? error : 'Gagal kirim email verifikasi.\n\nPastikan kamu sudah login.', 'error');
    }
  };

  const handleCheckNow = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await checkStatus();
  };

  const handleGoToLogin = () => {
    reset();
    useAuthStore.getState().logout();
    router.replace('/(auth)/login');
  };

  // Default icon: PENDING (mail-unlock) - bukan checklist
  // Hanya ganti ke CHECKLIST kalau isVerified = true
  const displayIcon = isVerified === true ? 'checkmark-circle' : 'mail-unlock';
  const iconColor = isVerified === true ? PALETTE.green : PALETTE.yellow;
  const iconBg = isVerified === true ? PALETTE.green : PALETTE.yellow;
  const iconShadow = isVerified === true ? PALETTE.ink : PALETTE.coral;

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
        {/* ICON - Default PENDING, only CHECKLIST when verified */}
        <View style={styles.iconSection}>
          <BentoCard 
            bg={iconBg} 
            shadowBg={iconShadow} 
            radius={48} 
            style={styles.iconBox}
          >
            <Ionicons name={displayIcon as any} size={56} color={PALETTE.ink} />
          </BentoCard>
        </View>

        {/* TITLES */}
        <View style={styles.titleSection}>
          {isVerified === true ? (
            <>
              <Text style={styles.headerTitle}>VERIFIED!</Text>
              <Text style={styles.headerSub}>EMAIL AKTIF</Text>
            </>
          ) : (
            <>
              <Text style={styles.headerTitle}>VERIFY EMAIL</Text>
              <Text style={styles.headerSub}>CHECK YOUR INBOX</Text>
            </>
          )}
        </View>

        {/* MESSAGE */}
        <View style={styles.messageSection}>
          {isVerified === true ? (
            <Text style={styles.successText}>
              Email kamu sudah terverifikasi!
            </Text>
          ) : (
            <>
              <Text style={styles.messageText}>
                Kami telah mengirim link verifikasi ke:
              </Text>
              <Text style={styles.emailText}>{userEmail}</Text>
              <Text style={styles.messageText}>
                Klik link tersebut untuk aktivasi akun.
              </Text>
            </>
          )}
        </View>

        {/* ACTIONS */}
        {isVerified !== true && (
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
                  <Ionicons name="refresh-circle" size={20} color={PALETTE.ink} style={{ marginRight: 8 }} />
                  <Text style={styles.actionBtnText}>CHECK STATUS</Text>
                </>
              )}
            </BentoCard>
          </View>
        )}

        {/* ERROR MESSAGE */}
        {error && (
          <View style={styles.errorSection}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {/* STATUS INDICATOR */}
        {isVerified === false && (
          <View style={styles.statusSection}>
            <Ionicons name="alert-circle" size={16} color={PALETTE.ink} />
            <Text style={styles.statusText}>Email belum terverifikasi</Text>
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
  successText: {
    fontFamily: THEME.font.bold,
    fontSize: 18,
    color: PALETTE.green,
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
  statusSection: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    backgroundColor: PALETTE.yellow,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: PALETTE.ink
  },
  statusText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 12,
    color: PALETTE.ink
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