import React, { useState, useEffect } from 'react';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import {
  View, Text, StyleSheet, TouchableOpacity,
  KeyboardAvoidingView, Platform, ScrollView,
} from 'react-native';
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
import { useSecurityStore } from '@/store/useSecurityStore';

export default function LoginScreen() {
  const [email, setEmail]               = useState('');
  const [password, setPassword]         = useState('');
  const [mfaCode, setMfaCode]           = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [modalConfig, setModalConfig]   = useState({ title: '', message: '', type: 'error' as any });
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isOAuthMfa, setIsOAuthMfa]     = useState(false);

  const login          = useAuthStore((state) => state.login);
  const loginWithOAuth = useAuthStore((state) => state.loginWithOAuth);
  const isAuthLoading  = useAuthStore((state) => state.isLoading);
  const authProvider   = useAuthStore((state) => state.authProvider); // ✅

  const isMfaRequired     = useSecurityStore((state) => state.isMfaRequired);
  const verifyMfa         = useSecurityStore((state) => state.verifyMfa);
  const resetMfaState     = useSecurityStore((state) => state.resetMfaState);
  const isSecurityLoading = useSecurityStore((state) => state.isLoading);

  const isLoading = isAuthLoading || isSecurityLoading || isGoogleLoading;

  const showModal = (title: string, message: string, type: any = 'error') => {
    setModalConfig({ title, message, type });
    setModalVisible(true);
  };

  useEffect(() => {
    const clientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
    if (!clientId) {
      console.warn('SYSTEM WARNING: EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID tidak ditemukan di .env');
    }
    GoogleSignin.configure({
      webClientId: clientId || '',
      offlineAccess: true,
      scopes: ['profile', 'email'],
    });
  }, []);

  const handleLogin = async () => {
    if (isLoading) return;

    // JALUR MFA
    if (isMfaRequired) {
      if (!mfaCode.trim()) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        showModal('MFA VERIFICATION', 'Masukkan kode MFA valid terminal Anda.', 'warning');
        return;
      }
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      try {
        // ✅ Deteksi OAuth flow: dari tombol Google ATAU app restart dengan provider google
        const isOAuthFlow = isOAuthMfa || authProvider === 'google';

        if (isOAuthFlow) {
          await verifyMfa(mfaCode.trim()); // 1-arg: /auth/mfa/verify
        } else {
          await verifyMfa(email.trim(), password, mfaCode.trim()); // 3-arg: /auth/login
        }
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.replace('/(tabs)');
      } catch (error: any) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        showModal('VERIFICATION FAILED', error?.message || 'MFA token verification failed.', 'error');
      }
      return;
    }

    // JALUR LOGIN BIASA
    if (!email || !password) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showModal('SYSTEM HALTED', 'Email dan Password wajib diisi, Commander.', 'warning');
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      const result = await login(email.trim(), password);
      if (result?.mfaRequired) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.replace('/(tabs)');
      }
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      showModal('ACCESS DENIED', error?.message || 'Invalid credentials or node access rejected.', 'error');
    }
  };

  const handleGoogleLogin = async () => {
    if (isLoading) return;
    setIsGoogleLoading(true);

    try {
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

      try {
        await GoogleSignin.signOut();
      } catch (_) {}

      await GoogleSignin.signIn();
      const tokens = await GoogleSignin.getTokens();

      if (!tokens.idToken) {
        showModal('TOKEN ERROR', 'ID Token tidak ditemukan dari Google.', 'error');
        return;
      }

      const result = await loginWithOAuth('google', tokens.idToken);

      // ✅ Cek apakah MFA diperlukan
      if (result?.mfaRequired) {
        setIsOAuthMfa(true);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        return;
      }

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.replace('/(tabs)');
    } catch (error: any) {
      if (error.code === 'ASYNC_OP_IN_PROGRESS') return;
      showModal('GOOGLE AUTH FAILED', error?.message || 'Gagal terhubung ke akun Google.', 'error');
    } finally {
      setIsGoogleLoading(false);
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

          {/* BRANDING */}
          <View style={styles.brandSection}>
            <View style={{ marginBottom: 16, width: 96, height: 96 }}>
              <BentoCard
                bg={isMfaRequired ? PALETTE.coral : PALETTE.yellow}
                shadowBg={PALETTE.ink}
                radius={32}
                style={styles.logoBox}
              >
                <Ionicons name={isMfaRequired ? 'lock-closed' : 'key'} size={48} color={PALETTE.ink} />
              </BentoCard>
            </View>
            <View style={[styles.sysTag, {
              transform: [{ rotate: '-4deg' }],
              backgroundColor: isMfaRequired ? PALETTE.yellow : PALETTE.coral,
            }]}>
              <Text style={styles.sysTagText}>
                {isMfaRequired ? 'MFA CHALLENGE // SECURE' : 'SECURE // GATEWAY'}
              </Text>
            </View>
          </View>

          {/* TITLES */}
          <View style={styles.titleSection}>
            <Text style={styles.headerTitle}>{isMfaRequired ? '2FA NODE' : 'ACCESS NODE'}</Text>
            <Text style={styles.headerSub}>
              {isMfaRequired ? 'ENTER MULTI-FACTOR AUTH CODE' : 'AUTHENTICATE RESCUER ID'}
            </Text>
          </View>

          {/* FORM */}
          <View style={styles.formSection}>
            {!isMfaRequired ? (
              <>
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
                  placeholder="Enter secret code"
                  isPassword={true}
                  value={password}
                  onChangeText={setPassword}
                  editable={!isLoading}
                />
                <TouchableOpacity
                  onPress={() => router.push('/forgot-password')}
                  disabled={isLoading}
                  style={{ alignSelf: 'flex-end', marginTop: -8, marginBottom: 8 }}
                >
                  <Text style={{ fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.ink, textDecorationLine: 'underline' }}>
                    RECOVER ACCESS CODE // LUPA?
                  </Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <BrutalistInput
                  label="MFA SECURITY CODE"
                  iconName="phone-portrait-outline"
                  placeholder="6-digit Authenticator Code"
                  keyboardType="number-pad"
                  autoCapitalize="none"
                  value={mfaCode}
                  onChangeText={setMfaCode}
                  editable={!isLoading}
                />
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: -8, marginBottom: 8 }}>
                  <TouchableOpacity
                    onPress={() => { resetMfaState(); setIsOAuthMfa(false); }}
                    disabled={isLoading}
                  >
                    <Text style={{ fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.coral, textDecorationLine: 'underline' }}>
                      ← BACK
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => router.push('/mfa-recovery')} disabled={isLoading}>
                    <Text style={{ fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.ink, textDecorationLine: 'underline' }}>
                      LOST ACCESS? EMERGENCY BYPASS
                    </Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>

          {/* BUTTONS */}
          <View style={{ marginBottom: 24, opacity: isLoading ? 0.6 : 1 }}>
            <BentoCard
              bg={isMfaRequired ? PALETTE.coral : PALETTE.yellow}
              shadowBg={PALETTE.ink}
              radius={20}
              onPress={handleLogin}
              style={styles.actionBtnContent}
            >
              <Text style={styles.actionBtnText}>
                {isLoading ? 'VERIFYING...' : isMfaRequired ? 'VERIFY INTEGRITY' : 'AUTHORIZE ACCESS'}
              </Text>
              {!isLoading && (
                <Ionicons name={isMfaRequired ? 'shield-checkmark' : 'log-in'} size={24} color={PALETTE.ink} />
              )}
            </BentoCard>
          </View>

          {!isMfaRequired && (
            <>
              <View style={styles.dividerBox}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>OR</Text>
                <View style={styles.dividerLine} />
              </View>

              <View style={{ marginBottom: 40, opacity: isLoading ? 0.6 : 1 }}>
                <BentoCard
                  bg={PALETTE.card}
                  shadowBg={PALETTE.teal}
                  radius={20}
                  onPress={() => !isLoading && handleGoogleLogin()}
                  style={styles.actionBtnContent}
                >
                  {isGoogleLoading ? (
                    <Text style={styles.actionBtnText}>CONNECTING...</Text>
                  ) : (
                    <>
                      <Ionicons name="logo-google" size={20} color={PALETTE.ink} style={{ marginRight: 10 }} />
                      <Text style={styles.oauthBtnText}>SIGN IN WITH GOOGLE</Text>
                    </>
                  )}
                </BentoCard>
              </View>
            </>
          )}

          {/* FOOTER */}
          <View style={styles.footerSection}>
            <Text style={styles.footerText}>NEW TO THE NETWORK?</Text>
            <TouchableOpacity style={styles.toggleBtn} onPress={() => router.push({ pathname: '/register' })} disabled={isLoading}>
              <Text style={styles.toggleBtnText}>REGISTER HERE</Text>
              <View style={[styles.squiggle, { backgroundColor: PALETTE.coral }]} />
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:        { flex: 1, backgroundColor: PALETTE.paper },
  scrollContent:    { flexGrow: 1, paddingHorizontal: 24, paddingTop: 40, paddingBottom: 40, justifyContent: 'center' },
  brandSection:     { alignItems: 'center', marginBottom: 40, position: 'relative' },
  logoBox:          { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  sysTag:           { position: 'absolute', bottom: 0, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, borderWidth: 2.5, borderColor: PALETTE.ink },
  sysTagText:       { color: PALETTE.ink, fontFamily: THEME.font.monoBold, fontSize: 10, letterSpacing: 1 },
  titleSection:     { marginBottom: 32 },
  headerTitle:      { fontFamily: THEME.font.bold, fontSize: 40, color: PALETTE.ink, letterSpacing: -1, marginBottom: 8, lineHeight: 44 },
  headerSub:        { fontFamily: THEME.font.monoBold, fontSize: 12, color: PALETTE.gray, letterSpacing: 1.5 },
  formSection:      { gap: 20, marginBottom: 32 },
  actionBtnContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18 },
  actionBtnText:    { fontFamily: THEME.font.bold, fontSize: 16, color: PALETTE.ink, letterSpacing: 1, marginRight: 12 },
  oauthBtnText:     { fontFamily: THEME.font.bold, fontSize: 14, color: PALETTE.ink, letterSpacing: 0.5 },
  dividerBox:       { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  dividerLine:      { flex: 1, height: 3, backgroundColor: PALETTE.ink, borderRadius: 2 },
  dividerText:      { marginHorizontal: 12, fontSize: 12, color: PALETTE.ink, fontFamily: THEME.font.monoBold },
  footerSection:    { alignItems: 'center', marginTop: 'auto' },
  footerText:       { fontFamily: THEME.font.monoBold, fontSize: 12, color: PALETTE.gray, marginBottom: 8 },
  toggleBtn:        { position: 'relative', paddingVertical: 4 },
  toggleBtnText:    { fontFamily: THEME.font.bold, fontSize: 16, color: PALETTE.ink, letterSpacing: 0.5 },
  squiggle:         { position: 'absolute', bottom: 0, left: 0, width: '100%', height: 4, borderRadius: 2, transform: [{ rotate: '-2deg' }] },
});