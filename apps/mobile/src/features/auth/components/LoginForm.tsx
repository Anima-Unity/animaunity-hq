// src/app/login.tsx atau komponen form login Anda
import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Animated,
  Keyboard, // ✅ Menambahkan impor Keyboard untuk dismiss event
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, Href } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard'; 
import { BrutalistInput, GlobalAlertModal } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useLoginForm } from '../hooks/useLoginForm';
import { useAlertStore } from '@/store/useAlertStore'; // ✅ Menambahkan impor store peringatan global

export default function LoginForm() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    mfaCode,
    setMfaCode,
    isLoading,
    isGoogleLoading,
    isMfaRequired,
    handleLogin,
    handleGoogleLogin,
    handleResetMfa,
  } = useLoginForm();

  // ===== MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware) =====
  const appBackground      = useThemeColor({}, 'background');
  const textColor           = useThemeColor({}, 'text');
  const textSecondary       = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  const successColor        = useThemeColor({}, 'success');      // Calm Green
  const accentColor         = useThemeColor({}, 'accent');       // Soft Red State

  const subtleBgSuccess     = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgAccent      = useThemeColor({}, 'subtleBgAccent');

  // Akses fungsi pemicu modal alert global dari client side
  const showAlert = useAlertStore((state) => state.showAlert);

  // Micro-interaction Animation Scale Physics (Anti-Crash)
  const loginBtnScale = useRef(new Animated.Value(1)).current;
  const googleBtnScale = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  // ===========================================================================
  // CLIENT-SIDE VALIDATION CORE BARRIER (Dual-State Conditional Checks)
  // ===========================================================================
  const validateAndLogin = () => {
    Keyboard.dismiss();

    if (!isMfaRequired) {
      // --- ALUR CHECK 1: LOGIN REGULER (EMAIL & PASSWORD) ---
      
      // 1. Validasi Format Struktur Email (Regex Verification)
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.trim() || !emailRegex.test(email)) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        showAlert({
          title: 'Invalid Email',
          message: 'Please provide a valid email address to authenticate your identity.',
          type: 'warning'
        });
        return;
      }

      // 2. Validasi Kehadiran Kata Sandi
      if (!password) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        showAlert({
          title: 'Password Required',
          message: 'Please enter your account password to secure clearance.',
          type: 'warning'
        });
        return;
      }
    } else {
      // --- ALUR CHECK 2: VERIFIKASI MULTI-FACTOR AUTHENTICATION (MFA) ---
      
      // 1. Validasi Batas Kelengkapan 6-Digit Token Keamanan
      if (!mfaCode.trim() || mfaCode.length < 6) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        showAlert({
          title: 'Invalid Code',
          message: 'Please enter your complete 6-digit multi-factor verification code.',
          type: 'warning'
        });
        return;
      }
    }

    // Lolos Barrier Keamanan Client: Lakukan Handshake Otentikasi ke Server Jaringan
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    handleLogin();
  };

  return (
    <>
      <GlobalAlertModal />

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={[styles.container, { backgroundColor: appBackground }]}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

          {/* ================= BRANDING SECTION ================= */}
          <View style={styles.brandSection}>
            <View style={styles.logoFrame}>
              <BentoCard
                bg={isMfaRequired ? subtleBgAccent : subtleBgSuccess}
                borderColor="transparent"
                radius={24}
                noShadow={true}
                style={styles.logoBox}
              >
                <Ionicons 
                  name={isMfaRequired ? 'shield-checkmark-outline' : 'heart-outline'} 
                  size={34} 
                  color={isMfaRequired ? accentColor : successColor} 
                />
              </BentoCard>
            </View>
            
            <View style={[styles.sysTag, { backgroundColor: borderDefault + '15' }]}>
              <Text style={[styles.sysTagText, { color: isMfaRequired ? accentColor : successColor }]}>
                {isMfaRequired ? 'Security Verification' : 'Anima Identity Network'}
              </Text>
            </View>
          </View>

          {/* ================= TITLES SECTION ================= */}
          <View style={styles.titleSection}>
            <Text style={[styles.headerTitle, { color: textColor }]}>
              {isMfaRequired ? 'Security Check' : 'Welcome back!'}
            </Text>
            <Text style={[styles.headerSub, { color: textSecondary }]}>
              {isMfaRequired 
                ? 'Please enter your multi-factor verification code.' 
                : 'Log in to continue your compassionate journey.'}
            </Text>
          </View>

          {/* ================= INTRO INFO BANNER ================= */}
          <View style={[styles.introBanner, { backgroundColor: borderDefault + '20', borderColor: borderDefault }]}>
            <Ionicons name="information-circle-outline" size={18} color={textSecondary} style={{ marginTop: 1 }} />
            <Text style={[styles.introText, { color: textSecondary }]}>
              {isMfaRequired 
                ? 'Enter the 6-digit authentication token from your trusted authenticator app to authorize access.' 
                : 'Every protect log, connection, and sync helps ensure a safer environment for animals in need.'}
            </Text>
          </View>

          {/* ================= DATA INPUT FORM SECTION ================= */}
          <View style={styles.formSection}>
            {!isMfaRequired ? (
              <>
                <BrutalistInput
                  label="Email"
                  iconName="mail"
                  placeholder="john.doe@email.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                  editable={!isLoading}
                />
                
                <BrutalistInput
                  label="Password"
                  iconName="lock-closed"
                  placeholder="Enter your password"
                  isPassword={true}
                  value={password}
                  onChangeText={setPassword}
                  editable={!isLoading}
                />

                <Pressable
                  onPress={() => router.push('/forgot-password' as Href)}
                  disabled={isLoading}
                  style={({ pressed }) => [styles.recoverBtn, pressed && styles.linkPressed]}
                >
                  <Text style={[styles.recoverText, { color: primaryTint }]}>
                    Forgot password?
                  </Text>
                </Pressable>
              </>
            ) : (
              <>
                <BrutalistInput
                  label="Verification Code"
                  iconName="phone-portrait"
                  placeholder="000 000"
                  keyboardType="number-pad"
                  autoCapitalize="none"
                  value={mfaCode}
                  onChangeText={setMfaCode}
                  editable={!isLoading}
                />
                
                <View style={styles.mfaActionsRow}>
                  <Pressable
                    onPress={handleResetMfa}
                    disabled={isLoading}
                    style={({ pressed }) => [styles.mfaBackBtn, pressed && styles.linkPressed]}
                  >
                    <Ionicons name="arrow-back-outline" size={14} color={accentColor} />
                    <Text style={[styles.mfaBackText, { color: accentColor }]}>Cancel</Text>
                  </Pressable>
                  
                  <Pressable 
                    onPress={() => router.push('/mfa-recovery' as Href)}
                    disabled={isLoading}
                    style={({ pressed }) => [styles.toggleBtn, pressed && styles.linkPressed]}
                  >
                    <Text style={[styles.mfaRecoverText, { color: textSecondary }]}>
                      Emergency Bypass
                    </Text>
                  </Pressable>
                </View>
              </>
            )}
          </View>

          {/* ================= PRIMARY LOGIN SUBMIT ACTION ================= */}
          <Animated.View style={[styles.btnWrapper, { opacity: isLoading ? 0.7 : 1, transform: [{ scale: loginBtnScale }] }]}>
            <Pressable
              onPressIn={() => createPressAnimation(loginBtnScale, 0.96).start()}
              onPressOut={() => createPressAnimation(loginBtnScale, 1).start()}
              onPress={validateAndLogin} // ✅ KUNCI PERBAIKAN: Dialihkan melewati fungsi penghalang client
              disabled={isLoading}
              style={styles.pressableContainer}
            >
              <BentoCard
                bg={isMfaRequired ? accentColor : primaryTint} 
                borderColor="transparent"
                radius={THEME.border.pillRadius} 
                noShadow={true}
                style={styles.actionBtnContent}
              >
                <Text style={styles.actionBtnText}>
                  {isLoading ? 'Logging in...' : isMfaRequired ? 'Verify Code' : 'Log In'}
                </Text>
                {!isLoading && (
                  <Ionicons 
                    name={isMfaRequired ? 'shield-checkmark-outline' : 'arrow-forward-outline'} 
                    size={16} 
                    color="#FFFFFF" 
                  />
                )}
              </BentoCard>
            </Pressable>
          </Animated.View>

          {/* ================= OAUTH DIVISION & GOOGLE TRIGGER ================= */}
          {!isMfaRequired && (
            <>
              <View style={styles.dividerBox}>
                <View style={[styles.dividerLine, { backgroundColor: borderDefault }]} />
                <Text style={[styles.dividerText, { color: textSecondary }]}>or continue with</Text>
                <View style={[styles.dividerLine, { backgroundColor: borderDefault }]} />
              </View>

              <Animated.View style={[styles.btnWrapper, { opacity: isGoogleLoading ? 0.7 : 1, transform: [{ scale: googleBtnScale }] }]}>
                <Pressable
                  onPressIn={() => createPressAnimation(googleBtnScale, 0.96).start()}
                  onPressOut={() => createPressAnimation(googleBtnScale, 1).start()}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    handleGoogleLogin();
                  }}
                  disabled={isLoading || isGoogleLoading}
                  style={styles.pressableContainer}
                >
                  <BentoCard
                    bg={cardBg}
                    borderColor={borderDefault}
                    radius={THEME.border.pillRadius}
                    noShadow={true}
                    style={styles.actionBtnContent}
                  >
                    {isGoogleLoading ? (
                      <Text style={[styles.oauthBtnText, { color: textColor }]}>Connecting to Google...</Text>
                    ) : (
                      <View style={styles.oauthRow}>
                        <Ionicons name="logo-google" size={16} color={textColor} style={{ marginRight: 8 }} />
                        <Text style={[styles.oauthBtnText, { color: textColor }]}>Continue with Google</Text>
                      </View>
                    )}
                  </BentoCard>
                </Pressable>
              </Animated.View>
            </>
          )}

          {/* ================= FOOTER / SIGNUP DIRECTORY ================= */}
          <View style={styles.footerSection}>
            <Text style={[styles.footerText, { color: textSecondary }]}>Don't have an account?</Text>
            <Pressable 
              style={({ pressed }) => [styles.toggleBtn, pressed && styles.linkPressed]} 
              onPress={() => router.push('/register' as Href)}
              disabled={isLoading}
            >
              <Text style={[styles.toggleBtnText, { color: textColor }]}>Sign up</Text>
            </Pressable>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - RE-DESIGNED FOR PREMIUM SOFT CLEAN MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container:        { flex: 1 },
  scrollContent:    { flexGrow: 1, paddingHorizontal: 24, paddingTop: 32, paddingBottom: 40, justifyContent: 'center' },
  
  brandSection:     { alignItems: 'center', marginBottom: 20, gap: 12 },
  logoFrame:        { width: 72, height: 72 },
  logoBox:          { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  sysTag:           { paddingHorizontal: 12, paddingVertical: 3, borderRadius: 99 },
  sysTagText:       { fontFamily: THEME.font.bold, fontSize: 10, letterSpacing: -0.1 },
  
  titleSection:     { marginBottom: 16, alignItems: 'center' },
  headerTitle:      { fontFamily: THEME.font.bold, fontSize: 26, letterSpacing: -0.5, marginBottom: 4, textAlign: 'center' },
  headerSub:        { fontFamily: THEME.font.regular, fontSize: 13, textAlign: 'center', lineHeight: 18, paddingHorizontal: 16 },
  
  introBanner:      { flexDirection: 'row', gap: 10, padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 20 },
  introText:        { flex: 1, fontFamily: THEME.font.regular, fontSize: 12, lineHeight: 17 },
  
  formSection:      { gap: 14, marginBottom: 20 },
  recoverBtn:       { alignSelf: 'flex-end', marginTop: -2, paddingVertical: 4 },
  recoverText:      { fontFamily: THEME.font.bold, fontSize: 13, textDecorationLine: 'underline' },
  linkPressed:      { opacity: 0.5 },
  
  mfaActionsRow:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  mfaBackBtn:       { flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: 4 },
  mfaBackText:      { fontFamily: THEME.font.bold, fontSize: 13 },
  mfaRecoverText:   { fontFamily: THEME.font.bold, fontSize: 13, textDecorationLine: 'underline' },
  
  btnWrapper:       { width: '100%', marginBottom: 10 },
  pressableContainer: { width: '100%' },
  actionBtnContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: 48, gap: 6 },
  actionBtnText:    { fontFamily: THEME.font.bold, fontSize: 14, color: '#FFFFFF' },
  oauthRow:         { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  oauthBtnText:     { fontFamily: THEME.font.bold, fontSize: 13 },
  
  dividerBox:       { flexDirection: 'row', alignItems: 'center', marginTop: 6, marginBottom: 16 },
  dividerLine:      { flex: 1, height: 1, opacity: 0.3 },
  dividerText:      { marginHorizontal: 12, fontSize: 12, opacity: 0.7, fontFamily: THEME.font.regular },
  
  footerSection:    { alignItems: 'center', marginTop: 16, flexDirection: 'row', justifyContent: 'center', gap: 4 },
  footerText:       { fontFamily: THEME.font.regular, fontSize: 13 },
  toggleBtn:        { paddingVertical: 4, paddingHorizontal: 2 },
  toggleBtnText:    { fontFamily: THEME.font.bold, fontSize: 13, textDecorationLine: 'underline' }
});
