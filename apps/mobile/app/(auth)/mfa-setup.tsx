// app/(auth)/mfa-setup.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import * as Clipboard from 'expo-clipboard';
import QRCode from 'react-native-qrcode-svg';

// IMPORT PARAMETER THEME UTAMA
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/BentoCard';
import BrutalistInput from '@/components/ui/BrutalistInput';

// 🔥 IMPORT KEDUA STORE (SRP IMPLEMENTED)
import { useAuthStore } from '@/store/useAuthStore';
import { useSecurityStore } from '@/store/useSecurityStore';

export default function MfaSetupScreen() {
  // 1. SECURITY CORE (Urusan Enkripsi MFA)
  const setupMfa = useSecurityStore((state) => state.setupMfa);
  const verifyMfa = useSecurityStore((state) => state.verifyMfa);
  const isSecurityLoading = useSecurityStore((state) => state.isLoading);

  // 2. SESSION CORE (Urusan Sesi Utama)
  const checkAuth = useAuthStore((state) => state.checkAuth);
  const isAuthLoading = useAuthStore((state) => state.isLoading);

  // 3. GLOBAL LOADING
  const isLoadingStore = isSecurityLoading || isAuthLoading;

  const [qrUrl, setQrUrl] = useState<string>('');
  const [secretCode, setSecretCode] = useState<string>('');
  const [otpToken, setOtpToken] = useState<string>('');
  const [isInitializing, setIsInitializing] = useState<boolean>(true);

  // 1. INVENTARISASI SESI MFA DARI SERVER
  // Jalankan pengecekan status internal sebelum memicu endpoint setup
  useEffect(() => {
    let isMounted = true;
    
    const initializeProtocol = async () => {
      // ✅ TAMENG PROTEKSI: Cek state dari Security Store
      if (useSecurityStore.getState().mfaEnabled) {
        setIsInitializing(false);
        Alert.alert('SECURITY_ALERT', 'Multi-Factor Authentication sudah aktif dan terkunci pada akun ini.', [
          { text: 'KEMBALI', onPress: () => router.back() }
        ]);
        return;
      }

      try {
        const data = await setupMfa();
        if (isMounted) {
          setQrUrl(data.qr_code_url);
          setSecretCode(data.secret);
        }
      } catch (error: any) {
        Alert.alert('PROTOCOL_ERROR', error.message || 'Gagal memicu jabat tangan MFA.');
      } finally {
        if (isMounted) setIsInitializing(false);
      }
    };

    initializeProtocol();
    return () => { isMounted = false; };
  }, []);

  // 2. KLIKSALIN KUNCI RAHASIA MANUAL
  const handleCopySecret = async () => {
    if (!secretCode) return;
    await Clipboard.setStringAsync(secretCode);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert('MATRIX_COPIED', 'Kunci rahasia manual berhasil disalin ke memori clipboard.');
  };

  // 3. VERIFIKASI TOKEN 6 DIGIT KE SERVER ANIMA
  const handleVerifyMfa = async () => {
    if (!otpToken.trim() || otpToken.length < 6) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      Alert.alert('INPUT_VALIDATION_ERROR', 'Masukkan 6 digit angka token otentikasi secara lengkap.');
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    try {
      // Kirim paylod JSON { code } sesuai endpoint post lo
      await verifyMfa(otpToken);
      
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert('SECURITY_LOCKED', 'Multi-Factor Authentication berhasil dikunci ke akun lo.', [
        {
          text: 'MASUK SISTEM',
          onPress: async () => {
            await checkAuth(); // Perbarui status state global agar sinkron dengan guard layout
            router.replace('/(tabs)');
          }
        }
      ]);
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('VERIFICATION_FAILED', error.message || 'Kode token salah atau kadaluwarsa.');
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
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* HEADER LAYER */}
          <View style={styles.headerSection}>
            <Text style={styles.sysTag}>CORE_SECURITY // ENCRYPTION_NODE</Text>
            <Text style={styles.headerTitle}>MFA_SET_UP</Text>
          </View>

          {/* BRUTALIST QR BOX */}
          <View style={styles.qrContainer}>
            <BentoCard bg={PALETTE.paper} shadowBg={PALETTE.ink} radius={24} style={styles.qrCard}>
              {qrUrl ? (
                <QRCode value={qrUrl} size={180} color={PALETTE.ink} backgroundColor={PALETTE.paper} />
              ) : (
                <Text style={styles.errorPayloadText}>ERROR: FAILED_TO_RENDER_PAYLOAD</Text>
              )}
            </BentoCard>
            <Text style={styles.instructionText}>
              Pindai QR Code di atas menggunakan aplikasi otentikator lo (Google Authenticator / Aegis / 1Password).
            </Text>
          </View>

          {/* SECRET CODE INTERLOCK */}
          <View style={styles.sectionWrap}>
            <Text style={styles.sectionLabel}>GAGAL PINDAI? INPUT SECARA MANUAL:</Text>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.purple} radius={16} onPress={handleCopySecret} style={styles.secretBox}>
              <Text style={styles.secretText} numberOfLines={1}>{secretCode}</Text>
              <Ionicons name="copy" size={16} color={PALETTE.ink} />
            </BentoCard>
          </View>

          {/* OTP FORM INPUT */}
          <View style={styles.sectionWrap}>
            <BrutalistInput
              label="MASUKKAN 6 DIGIT KODE VERIFIKASI"
              iconName="shield-half"
              placeholder="000 000"
              keyboardType="number-pad"
              maxLength={6}
              value={otpToken}
              onChangeText={(text) => setOtpToken(text.replace(/[^0-9]/g, ''))} // FIX: State setter terpasang sempurna
              editable={!isLoadingStore}
            />
          </View>

          {/* SUBMIT BUTTON */}
          <View style={[styles.actionWrap, { opacity: isLoadingStore ? 0.6 : 1 }]}>
            <BentoCard bg={PALETTE.green} shadowBg={PALETTE.ink} radius={20} onPress={handleVerifyMfa} style={styles.actionBtn}>
              <Text style={styles.actionBtnText}>
                {isLoadingStore ? 'VERIFYING_TOKEN...' : 'CONCENT_&_ACTIVATE'}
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
