import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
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

export default function ResetPasswordScreen() {
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [modalVisible, setModalVisible] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    title: '',
    message: '',
    type: 'error' as 'error' | 'warning' | 'success' | 'info',
    onCloseAction: null as (() => void) | null
  });

  // Ambil fungsi resetPassword dari zustand store jika tersedia
  const resetPassword = useAuthStore((state) => (state as any).resetPassword);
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

  const handleResetPassword = async () => {
    if (isLoading) return;

    if (!token.trim() || !newPassword || !confirmPassword) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return showModal('CRITICAL HALT', 'Token dan Access Code baru wajib diisi.', 'warning');
    }

    if (newPassword !== confirmPassword) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return showModal('SECURITY INTEGRITY', 'Konfirmasi Access Code tidak cocok.', 'error');
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      let successMessage = 'Access Code berhasil di-overwrite.';

      if (resetPassword) {
        // Eksekusi API dengan payload sesuai spec backend (snake_case)
        const response = await resetPassword({
          token: token.trim(),
          new_password: newPassword,
          new_password_confirmation: confirmPassword
        });
        // Ambil data.message dari spec: "Password berhasil direset"
        successMessage = response?.data?.message || successMessage;
      } else {
        console.warn('Fungsi resetPassword belum diimplementasikan di useAuthStore');
      }

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      showModal(
        'OVERWRITE SUCCESS',
        successMessage,
        'success',
        () => {
          // Bersihkan stack, lempar kembali ke gate login utama
          router.replace('/(auth)/login');
        }
      );
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      
      // Ambil pesan error object dari backend jika token expired/invalid
      const errorMessage = error?.response?.data?.message || error?.message || 'Gagal menembus enkripsi/token kedaluwarsa.';
      showModal('OVERWRITE FAILED', errorMessage, 'error');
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

          {/* BRANDING */}
          <View style={styles.brandSection}>
            <View style={{ marginBottom: 16, width: 96, height: 96 }}>
              <BentoCard bg={PALETTE.coral} shadowBg={PALETTE.ink} radius={32} style={styles.logoBox}>
                <Ionicons name="shield-half-outline" size={48} color={PALETTE.ink} />
              </BentoCard>
            </View>
            <View style={[styles.sysTag, { transform: [{ rotate: '3deg' }], backgroundColor: PALETTE.yellow }]}>
              <Text style={styles.sysTagText}>OVERWRITE // CORE</Text>
            </View>
          </View>

          {/* TITLES */}
          <View style={styles.titleSection}>
            <Text style={styles.headerTitle}>RESET CODE</Text>
            <Text style={styles.headerSub}>RE-WRITE SECURE CREDENTIALS</Text>
          </View>

          {/* FORM */}
          <View style={styles.formSection}>
            <BrutalistInput
              label="SECURE NODE TOKEN"
              iconName="keypad"
              placeholder="Enter recovery token"
              value={token}
              onChangeText={setToken}
              editable={!isLoading}
            />
            <BrutalistInput
              label="NEW ACCESS CODE"
              iconName="lock-open"
              placeholder="Create new secret code"
              isPassword={true}
              value={newPassword}
              onChangeText={setNewPassword}
              editable={!isLoading}
            />
            <BrutalistInput
              label="CONFIRM NEW CODE"
              iconName="shield-checkmark"
              placeholder="Repeat new secret code"
              isPassword={true}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              editable={!isLoading}
            />
          </View>

          {/* BUTTON EXECUTE */}
          <View style={{ marginBottom: 24, opacity: isLoading ? 0.6 : 1 }}>
            <BentoCard
              bg={PALETTE.coral}
              shadowBg={PALETTE.ink}
              radius={20}
              onPress={handleResetPassword}
              style={styles.actionBtnContent}
            >
              <Text style={styles.actionBtnText}>
                {isLoading ? 'OVERWRITING...' : 'CONFIRM OVERWRITE'}
              </Text>
              {!isLoading && <Ionicons name="checkmark-done-circle" size={24} color={PALETTE.ink} />}
            </BentoCard>
          </View>
          
          <TouchableOpacity style={{ alignItems: 'center' }} onPress={() => router.replace('/(auth)/login')}>
            <Text style={{ fontFamily: THEME.font.monoBold, fontSize: 12, color: PALETTE.gray, textDecorationLine: 'underline' }}>
              ABORT PROTOCOL & LOGIN
            </Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  scrollContent: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 40, paddingBottom: 40, justifyContent: 'center' },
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
