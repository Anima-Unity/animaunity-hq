// src/app/register.tsx atau komponen form registrasi Anda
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
  Keyboard,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard'; 
import { BrutalistInput, GlobalAlertModal } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useRegisterForm } from '../hooks/useRegisterForm';
import { useAlertStore } from '@/store/useAlertStore'; // ✅ Menambahkan impor store peringatan global

export default function RegisterForm() {
  const {
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    passwordConfirm,
    setPasswordConfirm,
    isLoading,
    handleRegister,
    handleGoogleRegister,
  } = useRegisterForm();

  // ===== MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware) =====
  const appBackground      = useThemeColor({}, 'background');
  const textColor           = useThemeColor({}, 'text');
  const textSecondary       = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  const successColor        = useThemeColor({}, 'success');      // Calm Green (#2E7D5B)
  const subtleBgSuccess     = useThemeColor({}, 'subtleBgSuccess');

  // Akses fungsi pemicu modal alert global dari client side
  const showAlert = useAlertStore((state) => state.showAlert);

  // Micro-interaction Animation Scale Physics (Anti-Crash)
  const registerBtnScale = useRef(new Animated.Value(1)).current;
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
  // CLIENT-SIDE VALIDATION CORE BARRIER (Server Mirroring Checks)
  // ===========================================================================
  const validateAndRegister = () => {
    Keyboard.dismiss();

    // 1. Validasi Kolom Nama Lengkap
    if (!name.trim()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showAlert({
        title: 'Name Required',
        message: 'Please enter your full name to set up your identity node.',
        type: 'warning'
      });
      return;
    }

    // 2. Validasi Format Struktur Email (Regex Check)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email)) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showAlert({
        title: 'Invalid Email',
        message: 'Please provide a valid email address so Anima can reach you.',
        type: 'warning'
      });
      return;
    }

    // 3. Validasi Batas Minimum Karakter Kata Sandi (Standard Compliance Check)
    if (!password || password.length < 8) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showAlert({
        title: 'Weak Password',
        message: 'For network security, your password must be at least 8 characters long.',
        type: 'warning'
      });
      return;
    }

    // 4. Validasi Konfirmasi Validasi Persamaan Sandi
    if (password !== passwordConfirm) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showAlert({
        title: 'Passwords Mismatch',
        message: 'The confirmation password does not match. Please verify your typing.',
        type: 'warning'
      });
      return;
    }

    // Lolos Barrier: Eksekusi Handshake Registrasi ke Jaringan Server
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    handleRegister();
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
                bg={subtleBgSuccess}
                borderColor="transparent"
                radius={24}
                noShadow={true}
                style={styles.logoBox}
              >
                <Ionicons name="paw-outline" size={34} color={successColor} />
              </BentoCard>
            </View>
            
            <View style={[styles.sysTag, { backgroundColor: borderDefault + '25' }]}>
              <Text style={[styles.sysTagText, { color: successColor }]}>
                Become a Guardian
              </Text>
            </View>
          </View>

          {/* ================= TITLES SECTION ================= */}
          <View style={styles.titleSection}>
            <Text style={[styles.headerTitle, { color: textColor }]}>Create Account</Text>
            <Text style={[styles.headerSub, { color: textSecondary }]}>
              Join thousands of pet lovers building a better tomorrow.
            </Text>
          </View>

          {/* ================= INTRO INFO BANNER ================= */}
          <View style={[styles.introBanner, { backgroundColor: borderDefault + '20', borderColor: borderDefault }]}>
            <Ionicons name="heart-circle-outline" size={18} color={successColor} style={{ marginTop: 1 }} />
            <Text style={[styles.introText, { color: textSecondary }]}>
              By creating an account, you help build a trusted network for emergency dispatch, animal identification, and welfare management.
            </Text>
          </View>

          {/* ================= DATA INPUT FORM SECTION ================= */}
          <View style={styles.formSection}>
            <BrutalistInput
              label="Full Name"
              iconName="person"
              placeholder="John Doe"
              value={name}
              onChangeText={setName}
              editable={!isLoading}
            />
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
              placeholder="Create a strong password"
              isPassword={true}
              value={password}
              onChangeText={setPassword}
              editable={!isLoading}
            />
            <BrutalistInput
              label="Confirm Password"
              iconName="shield-checkmark"
              placeholder="Repeat your password"
              isPassword={true}
              value={passwordConfirm}
              onChangeText={setPasswordConfirm}
              editable={!isLoading}
            />
          </View>

          {/* ================= PRIMARY SIGNUP SUBMIT ACTION ================= */}
          <Animated.View style={[styles.btnWrapper, { opacity: isLoading ? 0.7 : 1, transform: [{ scale: registerBtnScale }] }]}>
            <Pressable
              onPressIn={() => createPressAnimation(registerBtnScale, 0.96).start()}
              onPressOut={() => createPressAnimation(registerBtnScale, 1).start()}
              onPress={validateAndRegister} // ✅ KUNCI PERBAIKAN: Dialihkan melewati fungsi pengecekan client
              disabled={isLoading}
              style={styles.pressableContainer}
            >
              <BentoCard 
                bg={primaryTint} 
                borderColor="transparent" 
                radius={THEME.border.pillRadius} 
                noShadow={true}
                style={styles.actionBtnContent}
              >
                <Text style={styles.actionBtnText}>
                  {isLoading ? 'Creating Account...' : 'Create Account'}
                </Text>
                {!isLoading && <Ionicons name="arrow-forward-outline" size={16} color="#FFFFFF" />}
              </BentoCard>
            </Pressable>
          </Animated.View>

          {/* ================= OAUTH DIVISION & GOOGLE TRIGGER ================= */}
          <View style={styles.dividerBox}>
            <View style={[styles.dividerLine, { backgroundColor: borderDefault }]} />
            <Text style={[styles.dividerText, { color: textSecondary }]}>or continue with</Text>
            <View style={[styles.dividerLine, { backgroundColor: borderDefault }]} />
          </View>

          <Animated.View style={[styles.btnWrapper, { opacity: isLoading ? 0.7 : 1, transform: [{ scale: googleBtnScale }] }]}>
            <Pressable
              onPressIn={() => createPressAnimation(googleBtnScale, 0.96).start()}
              onPressOut={() => createPressAnimation(googleBtnScale, 1).start()}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                handleGoogleRegister();
              }}
              disabled={isLoading}
              style={styles.pressableContainer}
            >
              <BentoCard 
                bg={cardBg} 
                borderColor={borderDefault} 
                radius={THEME.border.pillRadius}
                noShadow={true}
                style={styles.actionBtnContent}
              >
                <View style={styles.oauthRow}>
                  <Ionicons name="logo-google" size={16} color={textColor} style={{ marginRight: 8 }} />
                  <Text style={[styles.oauthBtnText, { color: textColor }]}>Sign up with Google</Text>
                </View>
              </BentoCard>
            </Pressable>
          </Animated.View>

          {/* ================= FOOTER / LOGIN DIRECTORY ================= */}
          <View style={styles.footerSection}>
            <Text style={[styles.footerText, { color: textSecondary }]}>Already have an account?</Text>
            <Pressable 
              style={({ pressed }) => [styles.toggleBtn, pressed && styles.linkPressed]} 
              onPress={() => router.back()} 
              disabled={isLoading}
            >
              <Text style={[styles.toggleBtnText, { color: textColor }]}>Log in</Text>
            </Pressable>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - PREMIUM SOFT MINIMALISM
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
  linkPressed:      { opacity: 0.5 },
  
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
