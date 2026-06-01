import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/BentoCard';
import BrutalistModal from '@/components/ui/BrutalistModal';
import { useAuthStore } from '@/store/useAuthStore';
import { api } from '@/services/api/client';

export default function VerifyEmailScreen() {
  const { email } = useLocalSearchParams(); 
  
  const [countdown, setCountdown] = useState(60);
  const [isResending, setIsResending] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  
  const [modalVisible, setModalVisible] = useState(false);
  const [modalConfig, setModalConfig] = useState({ 
    title: '', 
    message: '', 
    type: 'info' as 'error' | 'warning' | 'success' | 'info'
  });

  const resendEmailVerification = useAuthStore((state) => state.resendEmailVerification);

  useEffect(() => {
    let timer: any;
    if (countdown > 0 && !isVerified) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [countdown, isVerified]);

  useEffect(() => {
    if (isVerified) return;

    const pollingInterval = setInterval(async () => {
      if (!email) return;

      try {
        const response = await api.get(`/auth/email/check?email=${email}`);
        
        if (response.data?.data?.verified === true) {
          clearInterval(pollingInterval);
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          setIsVerified(true);
        }
      } catch (error) {
        // Silent error
      }
    }, 4000);

    return () => clearInterval(pollingInterval);
  }, [email, isVerified]);

  const showModal = (title: string, message: string, type: 'error' | 'warning' | 'success' | 'info') => {
    setModalConfig({ title, message, type });
    setModalVisible(true);
  };

  const handleResendEmail = async () => {
    if (countdown > 0 || isResending || !email) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsResending(true);

    try {
      await resendEmailVerification(email as string);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      showModal('EMAIL DISPATCHED', 'Tautan verifikasi baru telah dikirim ke email Anda.', 'success');
      setCountdown(60);
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      showModal('SYSTEM ERROR', error?.message || 'Gagal mengirim ulang email.', 'error');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <BrutalistModal
        visible={modalVisible}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
        onClose={() => setModalVisible(false)}
      />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {isVerified ? (
          <View style={styles.fadeContainer}>
            <View style={styles.brandSection}>
              <View style={{ marginBottom: 24, width: 120, height: 120 }}>
                <BentoCard bg={PALETTE.green} shadowBg={PALETTE.ink} radius={32} style={styles.logoBox}>
                  <Ionicons name="shield-checkmark" size={64} color={PALETTE.ink} />
                </BentoCard>
              </View>
              <View style={[styles.sysTag, { transform: [{ rotate: '2deg' }], backgroundColor: PALETTE.green }]}>
                <Text style={styles.sysTagText}>NETWORK SECURED // ONLINE</Text>
              </View>
            </View>

            <View style={styles.titleSection}>
              <Text style={styles.headerTitle}>ACCESS GRANTED</Text>
              <Text style={styles.messageText}>
                Identitas operator <Text style={styles.highlightText}>{email}</Text> berhasil diverifikasi oleh Core Engine. Akun Anda kini aktif penuh dalam jaringan.
              </Text>
            </View>

            <View style={styles.logBox}>
              <Text style={styles.logTitle}>// CREDENTIAL LOGS:</Text>
              <Text style={styles.logText}>&gt; STATUS: IDENTITY_CONFIRMED</Text>
              <Text style={styles.logText}>&gt; NODE  : SYSTEM_VERIFIED_OK</Text>
              <Text style={styles.logText}>&gt; SCOPE : RESCUER_LEVEL_1</Text>
            </View>

            <View style={{ marginBottom: 16 }}>
              <BentoCard 
                bg={PALETTE.green} 
                shadowBg={PALETTE.ink} 
                radius={20} 
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                  router.replace('/(auth)/login');
                }} 
                style={styles.actionBtnContent}
              >
                <Text style={styles.actionBtnText}>ENTER CORE SYSTEM</Text>
                <Ionicons name="log-in" size={24} color={PALETTE.ink} />
              </BentoCard>
            </View>
          </View>
        ) : (
          <View style={styles.fadeContainer}>
            <View style={styles.brandSection}>
              <View style={{ marginBottom: 24, width: 120, height: 120 }}>
                <BentoCard bg={PALETTE.yellow} shadowBg={PALETTE.ink} radius={32} style={styles.logoBox}>
                  <Ionicons name="mail-unread" size={56} color={PALETTE.ink} />
                </BentoCard>
              </View>
              <View style={[styles.sysTag, { transform: [{ rotate: '-3deg' }], backgroundColor: PALETTE.ink }]}>
                {/* 🔥 WARNA TEKS DIPERBAIKI MENJADI KUNING KONTRAS */}
                <Text style={[styles.sysTagText, { color: PALETTE.yellow }]}>AWAITING VERIFICATION</Text>
              </View>
            </View>

            <View style={styles.titleSection}>
              <Text style={styles.headerTitle}>CHECK YOUR INBOX</Text>
              <Text style={styles.messageText}>
                Tautan verifikasi telah dikirimkan ke <Text style={styles.highlightText}>{email || 'email Anda'}</Text>. 
                Silakan periksa folder Inbox atau Spam untuk mengaktifkan akun Anda.
              </Text>
            </View>

            <View style={{ marginBottom: 24 }}>
              <BentoCard 
                bg={countdown > 0 ? PALETTE.gray : PALETTE.purple} 
                shadowBg={PALETTE.ink} 
                radius={20} 
                onPress={handleResendEmail} 
                style={StyleSheet.flatten([styles.actionBtnContent, countdown > 0 && { opacity: 0.7 }])}

              >
                <Text style={[styles.actionBtnText, countdown > 0 && { color: PALETTE.paper }]}>
                  {isResending 
                    ? 'SENDING...' 
                    : countdown > 0 
                      ? `RESEND EMAIL (${countdown}s)` 
                      : 'RESEND EMAIL'}
                </Text>
                {countdown === 0 && !isResending && (
                  <Ionicons name="refresh" size={24} color={PALETTE.ink} />
                )}
              </BentoCard>
            </View>

            <View style={styles.footerSection}>
              <Text style={styles.footerText}>ALREADY VERIFIED?</Text>
              <TouchableOpacity 
                style={styles.toggleBtn} 
                onPress={() => router.replace('/(auth)/login')}
              >
                <Text style={styles.toggleBtnText}>RETURN TO LOGIN</Text>
                <View style={[styles.squiggle, { backgroundColor: PALETTE.yellow }]} />
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  scrollContent: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 60, paddingBottom: 40, justifyContent: 'center' },
  fadeContainer: { width: '100%' },
  brandSection: { alignItems: 'center', marginBottom: 40, position: 'relative' },
  logoBox: { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  sysTag: { position: 'absolute', bottom: -10, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, borderWidth: 2.5, borderColor: PALETTE.ink },
  sysTagText: { color: PALETTE.ink, fontFamily: THEME.font.monoBold, fontSize: 10, letterSpacing: 1 },
  titleSection: { marginBottom: 40, alignItems: 'center' },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 36, color: PALETTE.ink, letterSpacing: -1, marginBottom: 16, textAlign: 'center', lineHeight: 40 },
  messageText: { fontFamily: THEME.font.regular, fontSize: 16, color: PALETTE.gray, textAlign: 'center', lineHeight: 24 },
  highlightText: { fontFamily: THEME.font.bold, color: PALETTE.ink },
  actionBtnContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18 },
  actionBtnText: { fontFamily: THEME.font.bold, fontSize: 16, color: PALETTE.ink, letterSpacing: 1, marginRight: 12 },
  footerSection: { alignItems: 'center', marginTop: 'auto', paddingTop: 40 },
  footerText: { fontFamily: THEME.font.monoBold, fontSize: 12, color: PALETTE.gray, marginBottom: 8 },
  toggleBtn: { position: 'relative', paddingVertical: 4 },
  toggleBtnText: { fontFamily: THEME.font.bold, fontSize: 16, color: PALETTE.ink, letterSpacing: 0.5 },
  squiggle: { position: 'absolute', bottom: 0, left: 0, width: '100%', height: 4, borderRadius: 2, transform: [{ rotate: '-2deg' }] },
  logBox: { backgroundColor: PALETTE.ink, padding: 16, borderRadius: 12, borderLeftWidth: 5, borderLeftColor: PALETTE.green, marginBottom: 32, width: '100%' },
  logTitle: { fontFamily: THEME.font.monoBold, color: PALETTE.green, fontSize: 12, marginBottom: 8, letterSpacing: 1 },
  logText: { fontFamily: THEME.font.mono, color: PALETTE.paper, fontSize: 11, lineHeight: 18, letterSpacing: 0.5 }
});
