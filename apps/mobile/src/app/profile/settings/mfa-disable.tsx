// app/(auth)/mfa-disable.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/BentoCard';
import BrutalistInput from '@/components/ui/BrutalistInput';
import BrutalistModal from '@/components/ui/BrutalistModal';
import { useAuthStore } from '@/store/useAuthStore';
import { api } from '@/services/api/client'; // Pastikan base URL di axios config mengarah ke /api/v1

export default function MfaDisableScreen() {
  // ✅ REVISI: Ubah state password menjadi code (OTP)
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalConfig, setModalConfig] = useState({ title: '', message: '', type: 'error' as any });

  const checkAuth = useAuthStore((state) => state.checkAuth);

  const showModal = (title: string, message: string, type: any = 'error') => {
    setModalConfig({ title, message, type });
    setModalVisible(true);
  };

  const handleDisableMfa = async () => {
    // Validasi input kode OTP
    if (!code.trim() || code.length < 6) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showModal('INPUT INVALID', 'Masukkan 6 digit kode OTP dari aplikasi Authenticator Anda.', 'warning');
      return;
    }

    setIsLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      // ✅ REVISI: Kirim payload { code: "123456" } sesuai permintaan backend
      const response = await api.post('/auth/mfa/disable', { code });
      
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      // Sinkronisasi status state mfaEnabled di store global menjadi false
      await checkAuth();

      showModal('MFA DEACTIVATED', response.data?.message || 'Multi-Factor Authentication berhasil dimatikan.', 'success');

      setTimeout(() => {
        setModalVisible(false);
        router.replace('/profile');
      }, 2000);

    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      const errMsg = error.response?.data?.message || error.message || "Gagal menonaktifkan node keamanan. Kode mungkin salah atau kadaluarsa.";
      showModal('DEACTIVATION FAILED', errMsg, 'error');
    } finally {
      setIsLoading(false);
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

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* HEADER NAV */}
          <View style={styles.headerNav}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={12} onPress={() => router.back()} style={styles.backBtn}>
              <Ionicons name="arrow-back" size={20} color={PALETTE.ink} />
            </BentoCard>
            <Text style={styles.navTitle}>SECURITY_NODE // TERMINATE</Text>
          </View>

          {/* WARNING CARD */}
          <View style={{ marginBottom: 32 }}>
            <BentoCard bg={PALETTE.coral} shadowBg={PALETTE.ink} radius={24} style={styles.warnBox}>
              <Ionicons name="warning" size={40} color={PALETTE.ink} style={{ marginBottom: 12 }} />
              <Text style={styles.warnTitle}>PERINGATAN KEAMANAN</Text>
              <Text style={styles.warnText}>
                Menonaktifkan Two-Factor Authentication (MFA) akan menurunkan level enkripsi akun Anda. Gerbang akses Anda akan rentan terhadap serangan brute-force pihak ketiga.
              </Text>
            </BentoCard>
          </View>

          {/* ✅ REVISI: FORM INPUT OTP */}
          <View style={styles.formSection}>
            <BrutalistInput
              label="KODE AUTENTIKATOR (OTP)"
              iconName="key"
              placeholder="Masukkan 6 digit kode OTP"
              isPassword={false}
              keyboardType="number-pad" // Tambahkan prop ini di komponen BrutalistInput lo kalau ada
              value={code}
              onChangeText={setCode}
              editable={!isLoading}
              maxLength={6}
            />
          </View>

          {/* SUBMIT ACTION */}
          <View style={{ opacity: isLoading ? 0.6 : 1, marginTop: 12 }}>
            <BentoCard
              bg={PALETTE.coral}
              shadowBg={PALETTE.ink}
              radius={20}
              onPress={handleDisableMfa}
              style={styles.actionBtnContent}
            >
              <Text style={styles.actionBtnText}>
                {isLoading ? 'TERMINATING...' : 'CONFIRM & DISABLE MFA'}
              </Text>
              {!isLoading && <Ionicons name="shield-outline" size={24} color={PALETTE.ink} />}
            </BentoCard>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  scrollContent: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 20, paddingBottom: 40 },
  headerNav: { flexDirection: 'row', alignItems: 'center', marginBottom: 40, gap: 16 },
  backBtn: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center' },
  navTitle: { fontFamily: THEME.font.monoBold, fontSize: 12, color: PALETTE.gray, letterSpacing: 1 },
  warnBox: { padding: 20, alignItems: 'center' },
  warnTitle: { fontFamily: THEME.font.bold, fontSize: 18, color: PALETTE.ink, marginBottom: 8, letterSpacing: 0.5 },
  warnText: { fontFamily: THEME.font.mono, fontSize: 12, color: PALETTE.ink, textAlign: 'center', lineHeight: 18 },
  formSection: { marginBottom: 32 },
  actionBtnContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18 },
  actionBtnText: { fontFamily: THEME.font.bold, fontSize: 16, color: PALETTE.ink, letterSpacing: 1, marginRight: 12 },
});
