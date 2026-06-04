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
import { useRegisterForm } from '../hooks/useRegisterForm';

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
    modalVisible,
    modalConfig,
    handleCloseModal,
    isLoading,
    handleRegister,
    handleGoogleRegister,
  } = useRegisterForm();

  // Dynamic system style hooks for light/dark responsive UI
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const successColor = useThemeColor({}, 'success');     // Green
  const accentColor = useThemeColor({}, 'accent');       // Coral

  // Fetch adaptive flat-tint matrix components
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');

  // Mechanical Pop Micro-interaction Physics
  const registerBtnAnim = useRef(new Animated.Value(0)).current;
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
                bg={subtleBgSuccess}
                shadowBg={borderColor}
                radius={24}
                style={[styles.logoBox, { borderColor: borderColor, borderWidth: THEME.border.width }]}
              >
                <Ionicons name="paw" size={42} color={successColor} />
              </BentoCard>
            </View>
            
            <View style={[styles.sysTag, { backgroundColor: cardBg, borderColor: borderColor, borderWidth: 1.5 }]}>
              <Text style={[styles.sysTagText, { color: textColor }]}>
                ANIMA UNITY NETWORK
              </Text>
            </View>
          </View>

          {/* ================= TITLES SECTION ================= */}
          <View style={styles.titleSection}>
            <Text style={[styles.headerTitle, { color: textColor }]}>Create Account</Text>
            <Text style={[styles.headerSub, { color: textColor }]}>Join our community to help animals in need</Text>
          </View>

          {/* ================= DATA INPUT FORM SECTION ================= */}
          <View style={styles.formSection}>
            <BrutalistInput
              label="FULL NAME"
              iconName="person"
              placeholder="Enter your full name"
              value={name}
              onChangeText={setName}
              editable={!isLoading}
            />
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
              label="CHOOSE PASSWORD"
              iconName="lock-closed"
              placeholder="Create a strong password"
              isPassword={true}
              value={password}
              onChangeText={setPassword}
              editable={!isLoading}
            />
            <BrutalistInput
              label="CONFIRM PASSWORD"
              iconName="shield-checkmark"
              placeholder="Repeat your password"
              isPassword={true}
              value={passwordConfirm}
              onChangeText={setPasswordConfirm}
              editable={!isLoading}
            />
          </View>

          {/* ================= PRIMARY SIGNUP SUBMIT ACTION ================= */}
          <Animated.View style={[styles.btnWrapper, { opacity: isLoading ? 0.6 : 1, transform: [{ translateX: registerBtnAnim }, { translateY: registerBtnAnim }] }]}>
            <BentoCard 
              bg={successColor} 
              shadowBg={borderColor} 
              radius={THEME.border.smallRadius} 
              onPressIn={() => createPressAnimation(registerBtnAnim, THEME.shadow.offset / 2).start()}
              onPressOut={() => createPressAnimation(registerBtnAnim, 0).start()}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                handleRegister();
              }} 
              style={{ borderColor: borderColor, borderWidth: THEME.border.width }}
            >
              <View style={styles.actionBtnContent}>
                <Text style={[styles.actionBtnText, { color: borderColor }]}>
                  {isLoading ? 'CREATING ACCOUNT...' : 'GET STARTED'}
                </Text>
                {!isLoading && <Ionicons name="arrow-forward" size={18} color={borderColor} />}
              </View>
            </BentoCard>
          </Animated.View>

          {/* ================= OAUTH DIVISION & GOOGLE TRIGGER ================= */}
          <View style={styles.dividerBox}>
            <View style={[styles.dividerLine, { backgroundColor: borderColor }]} />
            <Text style={[styles.dividerText, { color: textColor }]}>OR SIGN UP WITH</Text>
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
                handleGoogleRegister();
              }} 
              style={{ borderColor: borderColor, borderWidth: THEME.border.width }}
            >
              <View style={styles.actionBtnContent}>
                <Ionicons name="logo-google" size={18} color={textColor} style={{ marginRight: 8 }} />
                <Text style={[styles.oauthBtnText, { color: textColor }]}>CONTINUE WITH GOOGLE</Text>
              </View>
            </BentoCard>
          </Animated.View>

          {/* ================= FOOTER / LOGIN DIRECTORY ================= */}
          <View style={styles.footerSection}>
            <Text style={[styles.footerText, { color: textColor }]}>ALREADY IN THE NETWORK?</Text>
            <Pressable 
              style={({ pressed }) => [styles.toggleBtn, pressed && styles.linkPressed]} 
              onPress={() => router.back()} 
              disabled={isLoading}
            >
              <Text style={[styles.toggleBtnText, { color: textColor }]}>Sign In Here</Text>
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
  linkPressed:      { opacity: 0.65 },
  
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
