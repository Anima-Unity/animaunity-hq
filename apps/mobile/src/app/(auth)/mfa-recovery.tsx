import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/BentoCard';
import BrutalistInput from '@/components/ui/BrutalistInput';
import BrutalistModal from '@/components/ui/BrutalistModal';

// 🔥 IMPORT SECURITY STORE BARU (SRP IMPLEMENTED)
import { useSecurityStore } from '@/store/useSecurityStore';

export default function MfaRecoveryScreen() {
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  
  const [modalVisible, setModalVisible] = useState(false);
  const [modalConfig, setModalConfig] = useState({ title: '', message: '', type: 'error' as any });

  // ✅ AMBIL FUNGSI & STATE DARI SECURITY STORE
  const requestMfaReset = useSecurityStore((state) => state.requestMfaReset);
  const verifyMfaReset = useSecurityStore((state) => state.verifyMfaReset);
  const isLoading = useSecurityStore((state) => state.isLoading);

  const showModal = (title: string, message: string, type: any = 'error') => {
    setModalConfig({ title, message, type });
    setModalVisible(true);
  };

  // 1. FUNGSI KIRIM OTP
  const handleRequestOtp = async () => {
    if (isLoading) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    try {
      await requestMfaReset();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setOtpSent(true); // Ganti UI ke form input
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      showModal('TRANSMISSION FAILED', error.message || "Gagal menghubungi mail server.", 'error');
    }
  };

  // 2. FUNGSI VERIFIKASI & HANCURKAN GEMBOK
  const handleVerifyOtp = async () => {
    if (isLoading) return;

    if (!otpCode.trim() || otpCode.length < 6) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return showModal('SYSTEM HALTED', 'Masukkan 6-digit OTP dengan lengkap, Commander.', 'warning');
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

    try {
      await verifyMfaReset(otpCode.trim());
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      // FIX: Jangan langsung tembus ke /(tabs) karena kita belum pegang JWT Token!
      // Arahkan kembali ke gerbang utama agar sistem menerbitkan token baru.
      Alert.alert(
        'OVERRIDE SUCCESS 🔥',
        'Gembok 2FA berhasil dihancurkan secara permanen. Sistem akan mengarahkan Anda kembali ke Gateway untuk mengambil token otorisasi baru.',
        [
          {
            text: 'ACKNOWLEDGE',
            onPress: () => {
              // Kembali ke layar login (Password Node)
              router.back();
            }
          }
        ]
      );
      
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      showModal('ACCESS DENIED', error.message || "Kode OTP tidak valid atau hangus.", 'error');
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

          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} disabled={isLoading}>
            <Ionicons name="arrow-back" size={24} color={PALETTE.ink} />
            <Text style={styles.backBtnText}>ABORT OVERRIDE</Text>
          </TouchableOpacity>

          {/* BRANDING */}
          <View style={styles.brandSection}>
            <View style={{ marginBottom: 16, width: 96, height: 96 }}>
              <BentoCard bg={PALETTE.red || '#ff4757'} shadowBg={PALETTE.ink} radius={32} style={styles.logoBox}>
                <Ionicons name="warning" size={48} color={PALETTE.ink} />
              </BentoCard>
            </View>
            <View style={[styles.sysTag, { transform: [{ rotate: '2deg' }], backgroundColor: PALETTE.ink }]}>
              <Text style={[styles.sysTagText, { color: PALETTE.paper }]}>EMERGENCY PROTOCOL</Text>
            </View>
          </View>

          {/* TITLES */}
          <View style={styles.titleSection}>
            <Text style={styles.headerTitle}>MFA OVERRIDE</Text>
            <Text style={styles.headerSub}>IDENTITY VERIFICATION REQUIRED</Text>
          </View>
          
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              Peringatan: Melanjutkan proses ini akan <Text style={{ fontFamily: THEME.font.monoBold }}>MENGHANCURKAN PERMANEN</Text> gembok 2FA yang terpasang pada akun Anda. 
            </Text>
          </View>

          {/* STATE 1: MINTA OTP KE EMAIL */}
          {!otpSent ? (
            <View style={{ marginBottom: 24, opacity: isLoading ? 0.6 : 1, marginTop: 10 }}>
              <Text style={[styles.infoText, { textAlign: 'center', marginBottom: 20 }]}>
                Kami akan mengirimkan 6-digit kode OTP pemulihan ke alamat email yang terdaftar di akun Anda.
              </Text>
              
              <BentoCard
                bg={PALETTE.ink}
                shadowBg={PALETTE.purple}
                radius={20}
                onPress={handleRequestOtp}
                style={styles.actionBtnContent}
              >
                <Text style={[styles.actionBtnText, { color: PALETTE.paper }]}>
                  {isLoading ? 'TRANSMITTING...' : 'REQUEST OTP VIA EMAIL'}
                </Text>
                {!isLoading && <Ionicons name="mail" size={24} color={PALETTE.paper} />}
              </BentoCard>
            </View>
          ) : (
            /* STATE 2: FORM INPUT OTP */
            <View style={styles.formSection}>
              <BrutalistInput
                label="6-DIGIT EMAIL OTP"
                iconName="keypad"
                placeholder="000 000"
                keyboardType="number-pad"
                maxLength={6}
                value={otpCode}
                onChangeText={(text) => setOtpCode(text.replace(/[^0-9]/g, ''))}
                editable={!isLoading}
              />
              
              <View style={{ marginBottom: 24, opacity: isLoading ? 0.6 : 1, marginTop: 10 }}>
                <BentoCard
                  bg={PALETTE.red || '#ff4757'}
                  shadowBg={PALETTE.ink}
                  radius={20}
                  onPress={handleVerifyOtp}
                  style={styles.actionBtnContent}
                >
                  <Text style={[styles.actionBtnText, { color: PALETTE.paper }]}>
                    {isLoading ? 'OVERRIDING...' : 'DESTROY MFA LOCK'}
                  </Text>
                  {!isLoading && <Ionicons name="flame" size={24} color={PALETTE.paper} />}
                </BentoCard>
              </View>

              <TouchableOpacity 
                style={{ alignSelf: 'center', marginTop: 10 }}
                onPress={handleRequestOtp}
                disabled={isLoading}
              >
                <Text style={{ fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.ink, textDecorationLine: "underline" }}>
                  RESEND OTP EMAIL
                </Text>
              </TouchableOpacity>
            </View>
          )}

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  scrollContent: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 20, paddingBottom: 40, justifyContent: 'center' },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 24, alignSelf: 'flex-start' },
  backBtnText: { fontFamily: THEME.font.monoBold, fontSize: 12, color: PALETTE.ink },
  brandSection: { alignItems: 'center', marginBottom: 40, position: 'relative' },
  logoBox: { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  sysTag: { position: 'absolute', bottom: 0, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, borderWidth: 2.5, borderColor: PALETTE.ink },
  sysTagText: { fontFamily: THEME.font.monoBold, fontSize: 10, letterSpacing: 1 },
  titleSection: { marginBottom: 24 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 40, color: PALETTE.ink, letterSpacing: -1, marginBottom: 8, lineHeight: 44 },
  headerSub: { fontFamily: THEME.font.monoBold, fontSize: 12, color: PALETTE.gray, letterSpacing: 1.5 },
  infoBox: { backgroundColor: PALETTE.yellow, padding: 16, borderRadius: 12, borderWidth: 2, borderColor: PALETTE.ink, marginBottom: 20 },
  infoText: { fontFamily: THEME.font.regular, fontSize: 13, color: PALETTE.ink, lineHeight: 20 },
  formSection: { gap: 10, marginBottom: 10 },
  actionBtnContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18 },
  actionBtnText: { fontFamily: THEME.font.bold, fontSize: 16, letterSpacing: 1, marginRight: 12 }
});
