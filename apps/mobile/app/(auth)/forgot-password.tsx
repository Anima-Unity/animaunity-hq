import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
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

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    title: '',
    message: '',
    type: 'error' as 'error' | 'warning' | 'success' | 'info',
    onCloseAction: null as (() => void) | null
  });

  // Pastikan di useAuthStore kamu sudah menyediakan fungsi forgotPassword
  const forgotPassword = useAuthStore((state) => (state as any).forgotPassword);
  const isLoading = useAuthStore((state) => state.isLoading); 

  const showModal = (
    title: string,
    message: string,
    type: 'error' | 'warning' | 'success' | 'info' = 'error',
    onCloseAction: (() => void) | null = null
  ) => {
    setModalConfig({ title, message, type, onCloseAction });
    setModalVisible(true);
  };

  const handleRequestReset = async () => {
    if (isLoading) return;

    if (!email.trim()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return showModal('SYSTEM HALTED', 'Masukkan EMAIL ID terminal Anda, Commander.', 'warning');
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      let successMessage = 'Transmisi pemulihan berhasil dikirim.';
      
      // Jika fungsi forgotPassword tersedia di store, kita eksekusi
      if (forgotPassword) {
        const response = await forgotPassword(email.trim());
        // Mengambil message sesuai struktur response backend kamu: response.data.message
        successMessage = response?.data?.message || successMessage;
      } else {
        // Fallback info jika kamu belum pasang fungsi ini di store aksinya
        console.warn('Fungsi forgotPassword belum diimplementasikan di useAuthStore');
      }
      
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      showModal(
        'SIGNAL TRANSMITTED',
        successMessage,
        'success',
        () => {
          // Arahkan ke terminal reset password untuk input token & password baru
          router.push('/reset-password');
        }
      );
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      
      // Parsing error response terstruktur dari backend jika ada
      const errorMessage = error?.response?.data?.message || error?.message || 'Gagal mengirimkan transmisi pemulihan.';
      showModal('TRANSMISSION FAILED', errorMessage, 'error');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <BrutalistModal
        visible={modalVisible}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
        onClose={() => {
          setModalVisible(false);
          if (modalConfig.onCloseAction) modalConfig.onCloseAction();
        }}
      />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

          {/* BACK TO LOGIN ACCORDING TO ARCHITECTURE */}
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={PALETTE.ink} />
            <Text style={styles.backBtnText}>BACK TO NODE</Text>
          </TouchableOpacity>

          {/* BRANDING */}
          <View style={styles.brandSection}>
            <View style={{ marginBottom: 16, width: 96, height: 96 }}>
              <BentoCard bg={PALETTE.purple || '#9b5de5'} shadowBg={PALETTE.ink} radius={32} style={styles.logoBox}>
                <Ionicons name="radio-outline" size={48} color={PALETTE.ink} />
              </BentoCard>
            </View>
            <View style={[styles.sysTag, { transform: [{ rotate: '-2deg' }], backgroundColor: PALETTE.coral }]}>
              <Text style={styles.sysTagText}>RECOVERY // PROTOCOL</Text>
            </View>
          </View>

          {/* TITLES */}
          <View style={styles.titleSection}>
            <Text style={styles.headerTitle}>LOST ACCESS</Text>
            <Text style={styles.headerSub}>BROADCAST RESET REQUEST</Text>
          </View>

          {/* FORM */}
          <View style={styles.formSection}>
            <BrutalistInput
              label="REGISTERED EMAIL ID"
              iconName="mail"
              placeholder="operator@anima.org"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              editable={!isLoading}
            />
          </View>

          {/* ACTION BUTTON */}
          <View style={{ marginBottom: 24, opacity: isLoading ? 0.6 : 1 }}>
            <BentoCard
              bg={PALETTE.purple || '#9b5de5'}
              shadowBg={PALETTE.ink}
              radius={20}
              onPress={handleRequestReset}
              style={styles.actionBtnContent}
            >
              <Text style={styles.actionBtnText}>
                {isLoading ? 'BROADCASTING...' : 'TRANSMIT RESET SIGNAL'}
              </Text>
              {!isLoading && <Ionicons name="broadcast" size={24} color={PALETTE.ink} />}
            </BentoCard>
          </View>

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
  sysTagText: { color: PALETTE.ink, fontFamily: THEME.font.monoBold, fontSize: 10, letterSpacing: 1 },
  titleSection: { marginBottom: 32 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 40, color: PALETTE.ink, letterSpacing: -1, marginBottom: 8, lineHeight: 44 },
  headerSub: { fontFamily: THEME.font.monoBold, fontSize: 12, color: PALETTE.gray, letterSpacing: 1.5 },
  formSection: { gap: 20, marginBottom: 32 },
  actionBtnContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18 },
  actionBtnText: { fontFamily: THEME.font.bold, fontSize: 16, color: PALETTE.ink, letterSpacing: 1, marginRight: 12 }
});
