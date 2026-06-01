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

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');

  const [modalVisible, setModalVisible] = useState(false);
  const [modalConfig, setModalConfig] = useState({ 
    title: '', 
    message: '', 
    type: 'error' as 'error' | 'warning' | 'success' | 'info',
    onCloseAction: null as (() => void) | null 
  });

  const register = useAuthStore((state) => state.register);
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

  const handleRegister = async () => {
    // Proteksi klik spam saat loading
    if (isLoading) return;

    // 1. Validasi Input Dasar
    if (!name.trim() || !email.trim() || !password || !passwordConfirm) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return showModal('SYSTEM HALTED', 'Semua form registrasi wajib diisi, Rekrut.', 'warning');
    }

    // 2. Validasi Keamanan Password
    if (password !== passwordConfirm) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return showModal('SECURITY ALERT', 'Access Code dan konfirmasi tidak cocok.', 'error');
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      // 3. Eksekusi API
      const response = await register(name, email, password, passwordConfirm);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      // Ambil pesan dari backend atau gunakan default
      const successMessage = response?.message || 'Registration successful. Please check your email to verify your account.';
      
      // 4. Siklus Sukses -> Lempar ke Login
      showModal(
        'REGISTRATION SUCCESS', 
        successMessage, 
        'success',
        () => {
          router.replace({
  pathname: '/verify-email' as any, // Mencegah strict check dari skema types .expo yang belum ter-refresh
  params: { email: email }
});

        }
      );
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      
      // FIX: Ambil pesan error object dengan benar
      const errorMessage = error?.message || (typeof error === 'string' ? error : 'Gagal terhubung ke Core Engine.');
      
      showModal('REGISTRATION FAILED', errorMessage, 'error');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* MODAL GLOBAL UI */}
      <BrutalistModal
        visible={modalVisible}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
        onClose={() => {
          setModalVisible(false);
          if (modalConfig.onCloseAction) {
            modalConfig.onCloseAction();
          }
        }}
      />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

          {/* BRANDING */}
          <View style={styles.brandSection}>
            <View style={{ marginBottom: 16, width: 96, height: 96 }}>
              <BentoCard bg={PALETTE.green} shadowBg={PALETTE.teal} radius={32} style={styles.logoBox}>
                <Ionicons name="paw" size={48} color={PALETTE.ink} />
              </BentoCard>
            </View>
            <View style={[styles.sysTag, { transform: [{ rotate: '4deg' }], backgroundColor: PALETTE.teal }]}>
              <Text style={styles.sysTagText}>ANIMA CORP // SYSTEM</Text>
            </View>
          </View>

          {/* TITLES */}
          <View style={styles.titleSection}>
            <Text style={styles.headerTitle}>JOIN NETWORK</Text>
            <Text style={styles.headerSub}>REGISTER AS NEW RESCUER</Text>
          </View>

          {/* FORM */}
          <View style={styles.formSection}>
            <BrutalistInput
              label="FULL NAME"
              iconName="person"
              placeholder="Enter your name"
              value={name}
              onChangeText={setName}
              editable={!isLoading}
            />
            <BrutalistInput
              label="EMAIL ID"
              iconName="mail"
              placeholder="operator@anima.org"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              editable={!isLoading}
            />
            <BrutalistInput
              label="ACCESS CODE"
              iconName="lock-closed"
              placeholder="Create secret code"
              isPassword={true}
              value={password}
              onChangeText={setPassword}
              editable={!isLoading}
            />
            <BrutalistInput
              label="CONFIRM CODE"
              iconName="shield-checkmark"
              placeholder="Repeat secret code"
              isPassword={true}
              value={passwordConfirm}
              onChangeText={setPasswordConfirm}
              editable={!isLoading}
            />
          </View>

          {/* BUTTONS */}
          <View style={{ marginBottom: 24, opacity: isLoading ? 0.6 : 1 }}>
            <BentoCard 
              bg={PALETTE.green} 
              shadowBg={PALETTE.ink} 
              radius={20} 
              onPress={handleRegister} 
              style={styles.actionBtnContent}
            >
              <Text style={styles.actionBtnText}>
                {isLoading ? 'INITIALIZING...' : 'INITIALIZE ACCOUNT'}
              </Text>
              {!isLoading && <Ionicons name="arrow-forward" size={24} color={PALETTE.ink} />}
            </BentoCard>
          </View>

          <View style={styles.dividerBox}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          <View style={{ marginBottom: 40 }}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.purple} radius={20} onPress={() => console.log('Register with Google')} style={styles.actionBtnContent}>
              <Ionicons name="logo-google" size={20} color={PALETTE.ink} style={{ marginRight: 10 }} />
              <Text style={styles.oauthBtnText}>SIGN UP WITH GOOGLE</Text>
            </BentoCard>
          </View>

          {/* FOOTER */}
          <View style={styles.footerSection}>
            <Text style={styles.footerText}>ALREADY IN THE NETWORK?</Text>
            <TouchableOpacity style={styles.toggleBtn} onPress={() => router.back()} disabled={isLoading}>
              <Text style={styles.toggleBtnText}>LOGIN HERE</Text>
              <View style={[styles.squiggle, { backgroundColor: PALETTE.teal }]} />
            </TouchableOpacity>
          </View>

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
  actionBtnText: { fontFamily: THEME.font.bold, fontSize: 16, color: PALETTE.ink, letterSpacing: 1, marginRight: 12 },
  oauthBtnText: { fontFamily: THEME.font.bold, fontSize: 14, color: PALETTE.ink, letterSpacing: 0.5 },
  dividerBox: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  dividerLine: { flex: 1, height: 3, backgroundColor: PALETTE.ink, borderRadius: 2 },
  dividerText: { marginHorizontal: 12, fontSize: 12, color: PALETTE.ink, fontFamily: THEME.font.monoBold },
  footerSection: { alignItems: 'center', marginTop: 'auto' },
  footerText: { fontFamily: THEME.font.monoBold, fontSize: 12, color: PALETTE.gray, marginBottom: 8 },
  toggleBtn: { position: 'relative', paddingVertical: 4 },
  toggleBtnText: { fontFamily: THEME.font.bold, fontSize: 16, color: PALETTE.ink, letterSpacing: 0.5 },
  squiggle: { position: 'absolute', bottom: 0, left: 0, width: '100%', height: 4, borderRadius: 2, transform: [{ rotate: '-2deg' }] },
});
