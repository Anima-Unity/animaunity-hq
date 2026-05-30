import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import * as Clipboard from 'expo-clipboard';
import QRCode from 'react-native-qrcode-svg';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/BentoCard';
import BrutalistInput from '@/components/ui/BrutalistInput';
import BrutalistModal from '@/components/ui/BrutalistModal';

import { useAuthStore } from '@/store/useAuthStore';
import { useSecurityStore } from '@/store/useSecurityStore';

export default function MfaSetupScreen() {
  const setupMfa          = useSecurityStore((state) => state.setupMfa);
  const verifyMfa         = useSecurityStore((state) => state.verifyMfa);
  const mfaEnabled        = useSecurityStore((state) => state.mfaEnabled);
  const isSecurityLoading = useSecurityStore((state) => state.isLoading);

  const checkAuth     = useAuthStore((state) => state.checkAuth);
  const isAuthLoading = useAuthStore((state) => state.isLoading);

  const isLoadingStore = isSecurityLoading || isAuthLoading;

  const [qrUrl, setQrUrl]               = useState('');
  const [secretCode, setSecretCode]     = useState('');
  const [otpToken, setOtpToken]         = useState('');
  const [isInitializing, setIsInitializing] = useState(true);
  const [shouldNavigate, setShouldNavigate] = useState(false);

  // ✅ Modal state — ganti semua Alert
  const [modalVisible, setModalVisible] = useState(false);
  const [modalConfig, setModalConfig]   = useState({ title: '', message: '', type: 'error' as any });

  const showModal = (title: string, message: string, type: any = 'error') => {
    setModalConfig({ title, message, type });
    setModalVisible(true);
  };

  // ✅ Navigasi aman — tidak dari dalam Alert/async callback
  useEffect(() => {
    if (shouldNavigate) {
      router.replace('/(tabs)');
    }
  }, [shouldNavigate]);

  // Init MFA setup
  useEffect(() => {
    let isMounted = true;

    const initializeProtocol = async () => {
      if (useSecurityStore.getState().mfaEnabled) {
        setIsInitializing(false);
        showModal('SECURITY ALERT', 'Multi-Factor Authentication sudah aktif pada akun ini.', 'warning');
        return;
      }

      try {
        const data = await setupMfa();
        if (isMounted) {
          setQrUrl(data.qr_code_url);
          setSecretCode(data.secret);
        }
      } catch (error: any) {
        if (isMounted) {
          showModal('PROTOCOL ERROR', error.message || 'Gagal memicu jabat tangan MFA.', 'error');
        }
      } finally {
        if (isMounted) setIsInitializing(false);
      }
    };

    initializeProtocol();
    return () => { isMounted = false; };
  }, []);

  const handleCopySecret = async () => {
    if (!secretCode) return;
    await Clipboard.setStringAsync(secretCode);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    showModal('MATRIX COPIED', 'Kunci rahasia manual berhasil disalin ke clipboard.', 'success');
  };

  const handleVerifyMfa = async () => {
    if (!otpToken.trim() || otpToken.length < 6) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showModal('INPUT ERROR', 'Masukkan 6 digit angka token otentikasi secara lengkap.', 'warning');
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      await verifyMfa(otpToken);
      // ✅ checkAuth dulu untuk sinkron state, lalu flag navigasi
      // Tidak ada Alert — navigasi via useEffect
      await checkAuth();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setShouldNavigate(true);
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      showModal('VERIFICATION FAILED', error.message || 'Kode token salah atau kadaluwarsa.', 'error');
    }
  };

  if (isInitializing) {
    return (
      <SafeAreaView style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color={PALETTE.ink} />
        <Text style={styles.loadingText}>GENERATING_MFA_MATRIX...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <BrutalistModal
        visible={modalVisible}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
        onClose={() => {
          setModalVisible(false);
          // Jika modal ditutup setelah MFA enabled → back
          if (mfaEnabled && modalConfig.type === 'warning') {
            router.back();
          }
        }}
      />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

          {/* HEADER */}
          <View style={styles.headerSection}>
            <Text style={styles.sysTag}>CORE_SECURITY // ENCRYPTION_NODE</Text>
            <Text style={styles.headerTitle}>MFA_SET_UP</Text>
          </View>

          {/* QR CODE */}
          <View style={styles.qrContainer}>
            <BentoCard bg={PALETTE.paper} shadowBg={PALETTE.ink} radius={24} style={styles.qrCard}>
              {qrUrl ? (
                <QRCode value={qrUrl} size={180} color={PALETTE.ink} backgroundColor={PALETTE.paper} />
              ) : (
                <Text style={styles.errorPayloadText}>ERROR: FAILED_TO_RENDER_PAYLOAD</Text>
              )}
            </BentoCard>
            <Text style={styles.instructionText}>
              Pindai QR Code di atas menggunakan aplikasi otentikator (Google Authenticator / Aegis / 1Password).
            </Text>
          </View>

          {/* SECRET CODE */}
          <View style={styles.sectionWrap}>
            <Text style={styles.sectionLabel}>GAGAL PINDAI? INPUT SECARA MANUAL:</Text>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.purple} radius={16} onPress={handleCopySecret} style={styles.secretBox}>
              <Text style={styles.secretText} numberOfLines={1}>{secretCode}</Text>
              <Ionicons name="copy" size={16} color={PALETTE.ink} />
            </BentoCard>
          </View>

          {/* OTP INPUT */}
          <View style={styles.sectionWrap}>
            <BrutalistInput
              label="MASUKKAN 6 DIGIT KODE VERIFIKASI"
              iconName="shield-half"
              placeholder="000 000"
              keyboardType="number-pad"
              maxLength={6}
              value={otpToken}
              onChangeText={(text) => setOtpToken(text.replace(/[^0-9]/g, ''))}
              editable={!isLoadingStore}
            />
          </View>

          {/* SUBMIT */}
          <View style={[styles.actionWrap, { opacity: isLoadingStore ? 0.6 : 1 }]}>
            <BentoCard
              bg={PALETTE.green}
              shadowBg={PALETTE.ink}
              radius={20}
              onPress={handleVerifyMfa}
              style={styles.actionBtn}
            >
              <Text style={styles.actionBtnText}>
                {isLoadingStore ? 'VERIFYING_TOKEN...' : 'CONSENT_&_ACTIVATE'}
              </Text>
              <Ionicons name="lock-closed" size={18} color={PALETTE.ink} />
            </BentoCard>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  center: { justifyContent: 'center', alignItems: 'center', gap: 16 },
  loadingText: { fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.ink, letterSpacing: 1 },
  scrollContent: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 20, paddingBottom: 60 },
  headerSection: { marginBottom: 28 },
  sysTag: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.purple, letterSpacing: 1, marginBottom: 4 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 36, color: PALETTE.ink, letterSpacing: -1 },
  qrContainer: { alignItems: 'center', marginBottom: 28 },
  qrCard: { padding: 24, justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: PALETTE.ink },
  errorPayloadText: { fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.coral },
  instructionText: { fontFamily: THEME.font.monoRegular, fontSize: 11, color: PALETTE.gray, textAlign: 'center', marginTop: 14, lineHeight: 16, paddingHorizontal: 12 },
  sectionWrap: { marginBottom: 24 },
  sectionLabel: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, marginBottom: 8, letterSpacing: 0.5 },
  secretBox: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, borderWidth: 2, borderColor: PALETTE.ink },
  secretText: { fontFamily: THEME.font.monoBold, fontSize: 14, color: PALETTE.ink, flex: 1, marginRight: 12, letterSpacing: 0.5 },
  actionWrap: { marginTop: 8 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, gap: 10, borderWidth: 2, borderColor: PALETTE.ink },
  actionBtnText: { fontFamily: THEME.font.bold, fontSize: 15, color: PALETTE.ink, letterSpacing: 0.5 },
});