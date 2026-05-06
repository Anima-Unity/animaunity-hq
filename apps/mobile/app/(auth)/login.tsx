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
import BrutalistModal from '@/components/ui/BrutalistModal'; // <-- IMPORT MODAL BARU KITA

import { useAuthStore } from '@/store/useAuthStore';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // State untuk ngatur Custom Modal
  const [modalVisible, setModalVisible] = useState(false);
  const [modalConfig, setModalConfig] = useState({ title: '', message: '', type: 'error' as any });
  
  const login = useAuthStore((state) => state.login);
  const isLoading = useAuthStore((state) => state.isLoading);

  // Fungsi helper buat manggil modal
  const showModal = (title: string, message: string, type: any = 'error') => {
    setModalConfig({ title, message, type });
    setModalVisible(true);
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showModal('SYSTEM HALTED', 'Email dan Password wajib diisi, Commander.', 'warning');
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      await login(email, password);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.replace('/(tabs)');
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      
      // Cek jika error karena belum verifikasi email
      if (error?.needsVerification === true) {
        showModal('EMAIL NOT VERIFIED', error.message || 'Silakan verifikasi email terlebih dahulu.', 'warning');
        // Redirect ke verification screen setelah 2 detik
        setTimeout(() => {
          router.replace({
            pathname: '/(auth)/verification',
            params: { userId: error.userId, email: email }
          });
        }, 2000);
        return;
      }
      
      showModal('ACCESS DENIED', typeof error === 'string' ? error : 'Gagal terhubung ke server.', 'error');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Pasang Custom Modal di luar ScrollView */}
      <BrutalistModal 
        visible={modalVisible}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
        onClose={() => setModalVisible(false)}
      />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* BRANDING */}
          <View style={styles.brandSection}>
            <View style={{ marginBottom: 16, width: 96, height: 96 }}>
              <BentoCard bg={PALETTE.yellow} shadowBg={PALETTE.coral} radius={32} style={styles.logoBox}>
                <Ionicons name="key" size={48} color={PALETTE.ink} />
              </BentoCard>
            </View>
            <View style={[styles.sysTag, { transform: [{ rotate: '-4deg' }], backgroundColor: PALETTE.coral }]}>
              <Text style={styles.sysTagText}>SECURE // GATEWAY</Text>
            </View>
          </View>

          {/* TITLES */}
          <View style={styles.titleSection}>
            <Text style={styles.headerTitle}>ACCESS NODE</Text>
            <Text style={styles.headerSub}>AUTHENTICATE RESCUER ID</Text>
          </View>

          {/* FORM */}
          <View style={styles.formSection}>
            <BrutalistInput 
              label="EMAIL ID" 
              iconName="mail" 
              placeholder="operator@anima.org" 
              keyboardType="email-address" 
              autoCapitalize="none" 
              value={email}
              onChangeText={setEmail}
            />
            <BrutalistInput 
              label="ACCESS CODE" 
              iconName="lock-closed" 
              placeholder="Enter secret code" 
              isPassword={true} 
              value={password}
              onChangeText={setPassword}
            />
          </View>

          {/* BUTTONS */}
          <View style={{ marginBottom: 24 }}>
            <BentoCard 
              bg={PALETTE.yellow} 
              shadowBg={PALETTE.ink} 
              radius={20} 
              onPress={handleLogin} 
              style={styles.actionBtnContent}
            >
              <Text style={styles.actionBtnText}>
                {isLoading ? 'AUTHENTICATING...' : 'AUTHORIZE ACCESS'}
              </Text>
              {!isLoading && <Ionicons name="log-in" size={24} color={PALETTE.ink} />}
            </BentoCard>
          </View>

          <View style={styles.dividerBox}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          <View style={{ marginBottom: 40 }}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.teal} radius={20} onPress={() => console.log('Login with Google')} style={styles.actionBtnContent}>
              <Ionicons name="logo-google" size={20} color={PALETTE.ink} style={{ marginRight: 10 }} />
              <Text style={styles.oauthBtnText}>SIGN IN WITH GOOGLE</Text>
            </BentoCard>
          </View>

          {/* FOOTER */}
          <View style={styles.footerSection}>
            <Text style={styles.footerText}>NEW TO THE NETWORK?</Text>
            <TouchableOpacity style={styles.toggleBtn} onPress={() => router.push('/register')}>
              <Text style={styles.toggleBtnText}>REGISTER HERE</Text>
              <View style={[styles.squiggle, { backgroundColor: PALETTE.coral }]} />
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ... (Sisanya styles persis sama kayak yang sebelumnya)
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
  squiggle: { position: 'absolute', bottom: 0, left: 0, width: '100%', height: 4, borderRadius: 2, transform: [{ rotate: '-2deg' }] }
});
