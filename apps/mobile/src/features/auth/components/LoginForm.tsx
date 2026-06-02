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
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, BrutalistModal } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useLoginForm } from '../hooks/useLoginForm';

export default function LoginForm() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    mfaCode,
    setMfaCode,
    modalVisible,
    modalConfig,
    handleCloseModal,
    isLoading,
    isGoogleLoading,
    isMfaRequired,
    handleLogin,
    handleGoogleLogin,
    handleResetMfa,
  } = useLoginForm();

  // Dynamic system style hooks for light/dark responsive UI
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const secondaryColor = useThemeColor({}, 'secondary'); // Teal
  const accentColor = useThemeColor({}, 'accent');       // Coral
  const primaryColor = useThemeColor({}, 'primary');     // Yellow

  // Fetch soft-tint matrix components
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');

  // Mechanical Pop Micro-interaction Physics
  const loginBtnAnim = useRef(new Animated.Value(0)).current;
  const googleBtnAnim = useRef(new Animated.Value(0)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: THEME.animation.spring.tension,
      friction: THEME.animation.spring.friction,
    });
  };

  return (
    <>
      <BrutalistModal
        visible={modalVisible}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
        onClose={handleCloseModal}
      />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

          {/* ================= BRANDING SECTION ================= */}
          <View style={styles.brandSection}>
            <View style={styles.logoFrame}>
              <BentoCard
                bg={isMfaRequired ? subtleBgAccent : subtleBgPrimary}
                shadowBg={borderColor}
                radius={24}
                style={[styles.logoBox, { borderColor: borderColor, borderWidth: THEME.border.width }]}
              >
                <Ionicons 
                  name={isMfaRequired ? 'shield-half' : 'paw'} 
                  size={42} 
                  color={isMfaRequired ? accentColor : primaryColor} 
                />
              </BentoCard>
            </View>
            
            <View style={[styles.sysTag, { backgroundColor: cardBg, borderColor: borderColor, borderWidth: 1.5 }]}>
              <Text style={[styles.sysTagText, { color: textColor }]}>
                {isMfaRequired ? 'SECURE VERIFICATION' : 'ANIMA UNITY AUTH'}
              </Text>
            </View>
          </View>

          {/* ================= TITLES SECTION ================= */}
          <View style={styles.titleSection}>
            <Text style={[styles.headerTitle, { color: textColor }]}>
              {isMfaRequired ? 'Security Check' : 'Welcome Back'}
            </Text>
            <Text style={[styles.headerSub, { color: textColor }]}>
              {isMfaRequired ? 'Enter your multi-factor verification code' : 'Sign in to continue your rescue mission'}
            </Text>
          </View>

          {/* ================= DATA INPUT FORM SECTION ================= */}
          <View style={styles.formSection}>
            {!isMfaRequired ? (
              <>
                <BrutalistInput
                  label="EMAIL ADDRESS"
                  iconName="mail"
                  placeholder="guardian@animaunity.org"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                  editable={!isLoading}
                />
                <BrutalistInput
                  label="SECRET PASSWORD"
                  iconName="lock-closed"
                  placeholder="Enter your security password"
                  isPassword={true}
                  value={password}
                  onChangeText={setPassword}
                  editable={!isLoading}
                />
                <Pressable
                  onPress={() => router.push('/forgot-password')}
                  disabled={isLoading}
                  style={({ pressed }) => [styles.recoverBtn, pressed && styles.linkPressed]}
                >
                  <Text style={[styles.recoverText, { color: textColor }]}>
                    Forgot Password? Recover Access
                  </Text>
                </Pressable>
              </>
            ) : (
              <>
                <BrutalistInput
                  label="MFA CODE"
                  iconName="phone-portrait"
                  placeholder="6-digit Authenticator Code"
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
                    <Ionicons name="arrow-back" size={12} color={accentColor} />
                    <Text style={[styles.mfaBackText, { color: accentColor }]}>GO BACK</Text>
                  </Pressable>
                  
                  <Pressable 
                    onPress={() => router.push('/mfa-recovery')} 
                    disabled={isLoading}
                    style={({ pressed }) => pressed && styles.linkPressed}
                  >
                    <Text style={[styles.mfaRecoverText, { color: textColor }]}>
                      Emergency Bypass Code
                    </Text>
                  </Pressable>
                </View>
              </>
            )}
          </View>

          {/* ================= PRIMARY LOGIN SUBMIT ACTION ================= */}
          <Animated.View style={[styles.btnWrapper, { opacity: isLoading ? 0.6 : 1, transform: [{ translateX: loginBtnAnim }, { translateY: loginBtnAnim }] }]}>
            <BentoCard
              bg={isMfaRequired ? accentColor : primaryColor}
              shadowBg={borderColor}
              radius={THEME.border.smallRadius}
              onPressIn={() => createPressAnimation(loginBtnAnim, THEME.shadow.offset / 2).start()}
              onPressOut={() => createPressAnimation(loginBtnAnim, 0).start()}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                handleLogin();
              }}
              style={{ borderColor: borderColor, borderWidth: THEME.border.width }}
            >
              <View style={styles.actionBtnContent}>
                <Text style={[styles.actionBtnText, { color: isMfaRequired ? PALETTE.white : borderColor }]}>
                  {isLoading ? 'VERIFYING...' : isMfaRequired ? 'VERIFY CODE' : 'AUTHORIZE ACCESS'}
                </Text>
                {!isLoading && (
                  <Ionicons 
                    name={isMfaRequired ? 'shield-checkmark' : 'log-in'} 
                    size={20} 
                    color={isMfaRequired ? PALETTE.white : borderColor} 
                  />
                )}
              </View>
            </BentoCard>
          </Animated.View>

          {/* ================= OAUTH DIVISION & GOOGLE TRIGGER ================= */}
          {!isMfaRequired && (
            <>
              <View style={styles.dividerBox}>
                <View style={[styles.dividerLine, { backgroundColor: borderColor }]} />
                <Text style={[styles.dividerText, { color: textColor }]}>OR CONTINUE WITH</Text>
                <View style={[styles.dividerLine, { backgroundColor: borderColor }]} />
              </View>

              <Animated.View style={[styles.btnWrapper, { opacity: isLoading ? 0.6 : 1, transform: [{ translateX: googleBtnAnim }, { translateY: googleBtnAnim }] }]}>
                <BentoCard
                  bg={cardBg}
                  shadowBg={borderColor}
                  radius={THEME.border.smallRadius}
                  onPressIn={() => createPressAnimation(googleBtnAnim, THEME.shadow.offset / 2).start()}
                  onPressOut={() => createPressAnimation(googleBtnAnim, 0).start()}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    handleGoogleLogin();
                  }}
                  style={{ borderColor: borderColor, borderWidth: THEME.border.width }}
                >
                  <View style={styles.actionBtnContent}>
                    {isGoogleLoading ? (
                      <Text style={[styles.oauthBtnText, { color: textColor }]}>CONNECTING TO NETWORK...</Text>
                    ) : (
                      <>
                        <Ionicons name="logo-google" size={18} color={textColor} style={{ marginRight: 8 }} />
                        <Text style={[styles.oauthBtnText, { color: textColor }]}>GOOGLE ACCOUNT</Text>
                      </>
                    )}
                  </View>
                </BentoCard>
              </Animated.View>
            </>
          )}

          {/* ================= FOOTER / SIGNUP DIRECTORY ================= */}
          <View style={styles.footerSection}>
            <Text style={[styles.footerText, { color: textColor }]}>NEW TO THE NETWORK?</Text>
            <Pressable 
              style={({ pressed }) => [styles.toggleBtn, pressed && styles.linkPressed]} 
              onPress={() => router.push({ pathname: '/register' })} 
              disabled={isLoading}
            >
              <Text style={[styles.toggleBtnText, { color: textColor }]}>Create an Account</Text>
              <View style={[styles.squiggle, { backgroundColor: accentColor }]} />
            </Pressable>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container:        { flex: 1 },
  scrollContent:    { flexGrow: 1, paddingHorizontal: THEME.spacing.xl, paddingTop: 60, paddingBottom: 40, justifyContent: 'center' },
  
  // --- BRANDING SECTION ---
  brandSection:     { alignItems: 'center', marginBottom: 36, position: 'relative' },
  logoFrame:        { width: 88, height: 88, overflow: 'visible' },
  logoBox:          { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  sysTag:           { position: 'absolute', bottom: -12, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 6 },
  sysTagText:       { fontFamily: THEME.font.monoBold, fontSize: 8, letterSpacing: 0.5 },
  
  // --- TITLES ---
  titleSection:     { marginBottom: THEME.spacing.xl, alignItems: 'center' },
  headerTitle:      { fontFamily: THEME.font.bold, fontSize: 34, letterSpacing: -0.8, marginBottom: 6, textAlign: 'center' },
  headerSub:        { fontFamily: THEME.font.regular, fontSize: 13, opacity: 0.5, textAlign: 'center', lineHeight: 18 },
  
  // --- FORM FIELDS & INTERNALS ---
  formSection:      { gap: THEME.spacing.md, marginBottom: THEME.spacing.xl },
  recoverBtn:       { alignSelf: 'flex-end', marginTop: -4, paddingVertical: 2 },
  recoverText:      { fontFamily: THEME.font.mono, fontSize: 11, textDecorationLine: 'underline', opacity: 0.6 },
  linkPressed:      { opacity: 0.65 },
  
  // --- MFA SPECIFIC INTERNALS ---
  mfaActionsRow:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: -4 },
  mfaBackBtn:       { flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: 2 },
  mfaBackText:      { fontFamily: THEME.font.bold, fontSize: 11, letterSpacing: 0.2 },
  mfaRecoverText:   { fontFamily: THEME.font.mono, fontSize: 11, textDecorationLine: 'underline', opacity: 0.6 },
  
  // --- BUTTON GRID COMPOSITION ---
  btnWrapper:       { marginBottom: THEME.spacing.md, width: '100%' },
  actionBtnContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: THEME.spacing.md },
  actionBtnText:    { fontFamily: THEME.font.bold, fontSize: 15, letterSpacing: 0.5, marginRight: 8 },
  oauthBtnText:     { fontFamily: THEME.font.bold, fontSize: 14, letterSpacing: 0.2 },
  
  // --- FLAT DIVISION ELEMENT ---
  dividerBox:       { flexDirection: 'row', alignItems: 'center', marginTop: 8, marginBottom: THEME.spacing.lg },
  dividerLine:      { flex: 1, height: 1, opacity: 0.1 },
  dividerText:      { marginHorizontal: 12, fontSize: 9, opacity: 0.4, fontFamily: THEME.font.monoBold, letterSpacing: 0.5 },
  
  // --- FOOTER REDIRECT DIRECTORY ---
  footerSection:    { alignItems: 'center', marginTop: THEME.spacing.xl },
  footerText:       { fontFamily: THEME.font.bold, fontSize: 11, opacity: 0.4, letterSpacing: 0.5, marginBottom: 4 },
  toggleBtn:        { position: 'relative', paddingVertical: 4, paddingHorizontal: 6 },
  toggleBtnText:    { fontFamily: THEME.font.bold, fontSize: 15, letterSpacing: -0.1 },
  squiggle:         { position: 'absolute', bottom: 2, left: 0, right: 0, height: 3, borderRadius: 2, opacity: 0.8 }
});
