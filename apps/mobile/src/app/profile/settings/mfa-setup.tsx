import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Platform, 
  Keyboard, 
  ActivityIndicator 
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, Href, useNavigation } from 'expo-router';
import * as Haptics from 'expo-haptics';
import * as Clipboard from 'expo-clipboard';
import QRCode from 'react-native-qrcode-svg';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, GlobalAlertModal } from '@/components/ui';

import { useAuthStore } from '@/store/useAuthStore';
import { useSecurityStore } from '@/store/useSecurityStore';
import { useAlertStore } from '@/store/useAlertStore';

export default function MfaSetupScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  const setupMfa          = useSecurityStore((state) => state.setupMfa);
  const verifyMfa         = useSecurityStore((state) => state.verifyMfa);
  const isSecurityLoading = useSecurityStore((state) => state.isLoading);
  const checkAuth         = useAuthStore((state) => state.checkAuth);
  const isAuthLoading     = useAuthStore((state) => state.isLoading);
  const showAlert         = useAlertStore((state) => state.showAlert);

  const isLoadingStore = isSecurityLoading || isAuthLoading;

  const [qrUrl, setQrUrl] = useState('');
  const [secretCode, setSecretCode] = useState('');
  const [otpToken, setOtpToken] = useState('');
  const [isInitializing, setIsInitializing] = useState(true);

  // Sinkronisasi Judul ke Native Header Expo Router (Menghindari tabrakan layout)
  useEffect(() => {
    navigation.setOptions({
      title: 'MFA_SET_UP',
      headerTitleStyle: { fontFamily: THEME.font.monoBold, fontSize: 14 },
      headerShadowVisible: false,
      headerStyle: { backgroundColor: PALETTE.paper },
    });
  }, [navigation]);

  // Papan tik kustom listener untuk kalkulasi area gulir bawah
  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSubscription = Keyboard.addListener(showEvent, (e) => {
      setKeyboardHeight(e.endCoordinates.height);
    });
    const hideSubscription = Keyboard.addListener(hideEvent, () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    const initializeProtocol = async () => {
      if (useSecurityStore.getState().mfaEnabled) {
        setIsInitializing(false);
        showAlert({
          title: 'SECURITY ALERT',
          message: 'Multi-Factor Authentication sudah aktif pada akun ini.',
          type: 'warning',
          onClose: () => router.back()
        });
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
          showAlert({
            title: 'PROTOCOL ERROR',
            message: error.message || 'Gagal memicu jabat tangan MFA.',
            type: 'error'
          });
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
    showAlert({
      title: 'MATRIX COPIED',
      message: 'Kunci rahasia manual berhasil disalin ke clipboard.',
      type: 'success'
    });
  };

  const handleVerifyMfa = async () => {
    if (!otpToken.trim() || otpToken.length < 6) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showAlert({
        title: 'INPUT ERROR',
        message: 'Masukkan 6 digit angka token otentikasi secara lengkap.',
        type: 'warning'
      });
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Keyboard.dismiss();

    try {
      await verifyMfa(otpToken);
      await checkAuth();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      showAlert({
        title: 'PROTOCOL ACTIVATED',
        message: 'Otentikasi dua faktor berhasil dikonfigurasi. Mengalihkan ke sistem utama...',
        type: 'success'
      });

      setTimeout(() => {
        router.replace('/(tabs)' as Href);
      }, 800);
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      showAlert({
        title: 'VERIFICATION FAILED',
        message: error.message || 'Kode token salah atau kadaluwarsa.',
        type: 'error'
      });
    }
  };

  if (isInitializing) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color={PALETTE.ink} />
        <Text style={styles.loadingText}>GENERATING_MFA_MATRIX...</Text>
      </View>
    );
  }

  return (
    // ✅ REFACTOR: Hilangkan 'top' agar letak kontainer presisi di bawah batas native header
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <GlobalAlertModal />

      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets={true}
        contentContainerStyle={[
          styles.scrollContent,
          { 
            flexGrow: 1, 
            // Kalkulasi padding dinamis yang terbukti sukses pada dossier screen
            paddingBottom: insets.bottom + keyboardHeight + 32 
          }
        ]}
      >
        {/* Sub-Header Log Kecil */}
        <View style={styles.headerSection}>
          <Text style={styles.sysTag}>CORE_SECURITY // ENCRYPTION_NODE</Text>
        </View>

        {/* Target QR Matrix dengan skala proporsional */}
        <View style={styles.qrContainer}>
          <BentoCard bg={PALETTE.paper} shadowBg={PALETTE.ink} radius={20} style={styles.qrCard}>
            {qrUrl ? (
              <QRCode value={qrUrl} size={140} color={PALETTE.ink} backgroundColor={PALETTE.paper} />
            ) : (
              <Text style={styles.errorPayloadText}>ERROR: FAILED_TO_RENDER_PAYLOAD</Text>
            )}
          </BentoCard>
          <Text style={styles.instructionText}>
            Pindai QR Code di atas menggunakan aplikasi otentikator pilihan Anda (Google Authenticator / Aegis / 1Password).
          </Text>
        </View>

        {/* Fallback Manual Entry Input */}
        <View style={styles.sectionWrap}>
          <Text style={styles.sectionLabel}>GAGAL PINDAI? INPUT SECARA MANUAL:</Text>
          <BentoCard bg={PALETTE.card} shadowBg={PALETTE.purple} radius={12} onPress={handleCopySecret} style={styles.secretBox}>
            <Text style={styles.secretText} numberOfLines={1}>{secretCode}</Text>
            <Ionicons name="copy" size={16} color={PALETTE.ink} />
          </BentoCard>
        </View>

        {/* Input Otentikasi Node */}
        <View style={styles.sectionWrap}>
          <BrutalistInput
            label="MASUKKAN 6 DIGIT KODE VERIFIKASI"
            iconName="shield-half"
            placeholder="000 000"
            keyboardType="number-pad"
            maxLength={6}
            value={otpToken}
            onChangeText={(text: string) => setOtpToken(text.replace(/[^0-9]/g, ''))}
            editable={!isLoadingStore}
          />
        </View>

        {/* Aksi Eksekusi Utama */}
        <View style={[styles.actionWrap, { opacity: isLoadingStore ? 0.6 : 1 }]}>
          <BentoCard
            bg={PALETTE.green}
            shadowBg={PALETTE.ink}
            radius={16}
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
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// COMPACT & BALANCED UX SPACING STYLES
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  center: { justifyContent: 'center', alignItems: 'center', gap: 16 },
  loadingText: { fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.ink, letterSpacing: 1 },
  
  // Padding standar layout formulir best practice
  scrollContent: { paddingHorizontal: 20, paddingTop: 16 },
  
  headerSection: { marginBottom: 16 },
  sysTag: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.purple, letterSpacing: 1 },
  
  // Optimalisasi ukuran container QR demi ruang gerak keyboard
  qrContainer: { alignItems: 'center', marginBottom: 20 },
  qrCard: { padding: 16, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: PALETTE.ink },
  
  errorPayloadText: { fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.coral },
  instructionText: { fontFamily: THEME.font.monoRegular, fontSize: 10, color: PALETTE.gray, textAlign: 'center', marginTop: 10, lineHeight: 14, paddingHorizontal: 16, opacity: 0.8 },
  
  // Kompresi jarak vertical margin form dari 24 ke 18
  sectionWrap: { marginBottom: 18 },
  sectionLabel: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.ink, marginBottom: 6, letterSpacing: 0.5 },
  secretBox: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 12, borderWidth: 1.5, borderColor: PALETTE.ink },
  secretText: { fontFamily: THEME.font.monoBold, fontSize: 13, color: PALETTE.ink, flex: 1, marginRight: 12, letterSpacing: 0.5 },
  
  actionWrap: { marginTop: 6 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, gap: 10, borderWidth: 2, borderColor: PALETTE.ink },
  actionBtnText: { fontFamily: THEME.font.bold, fontSize: 14, color: PALETTE.ink, letterSpacing: 0.5 },
});
