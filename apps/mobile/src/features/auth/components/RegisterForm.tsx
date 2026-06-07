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
import { router, Href } from 'expo-router'; // ✅ Href ditambahkan untuk konsistensi routing
import * as Haptics from 'expo-haptics';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, GlobalAlertModal } from '@/components/ui';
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

  // Dynamic system style hooks untuk konsistensi adaptif
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const successColor = useThemeColor({}, 'success');     // Green
  const accentColor = useThemeColor({}, 'accent');       // Coral
  const secondaryColor = useThemeColor({}, 'secondary');   // Teal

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
      <GlobalAlertModal />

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
                <Ionicons name="shield-half" size={42} color={successColor} />
              </BentoCard>
            </View>
            
            <View style={[styles.sysTag, { backgroundColor: cardBg, borderColor: borderColor, borderWidth: 1.5 }]}>
              <Text style={[styles.sysTagText, { color: successColor }]}>
                INITIALIZE_CORE_RECORD
              </Text>
            </View>
          </View>

          {/* ================= TITLES SECTION ================= */}
          <View style={styles.titleSection}>
            <Text style={[styles.headerTitle, { color: textColor }]}>CREATE_DOSSIER</Text>
            <Text style={[styles.headerSub, { color: textColor }]}>Deploy new guardian clearance credentials into the network</Text>
          </View>

          {/* ================= INTRO INFO BANNER ================= */}
          <View style={[styles.introBanner, { backgroundColor: successColor + '15', borderColor: successColor + '30' }]}>
            <Ionicons name="terminal" size={16} color={successColor} style={{ marginTop: 2 }} />
            <Text style={[styles.introText, { color: textColor }]}>
              All submitted node profiles undergo immediate secure verification. Ensure your structural encryption password matches protected identity guidelines.
            </Text>
          </View>

          {/* ================= DATA INPUT FORM SECTION ================= */}
          <View style={styles.formSection}>
            <BrutalistInput
              label="IDENTIFIER_NAME"
              iconName="person"
              placeholder="Enter operational alias..."
              value={name}
              onChangeText={setName}
              editable={!isLoading}
            />
            <BrutalistInput
              label="EMAIL_ADDRESS"
              iconName="mail"
              placeholder="guardian@animaunity.org"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              editable={!isLoading}
            />
            <BrutalistInput
              label="SECURE_PASSWORD"
              iconName="lock-closed"
              placeholder="Deploy a strong entry code..."
              isPassword={true}
              value={password}
              onChangeText={setPassword}
              editable={!isLoading}
            />
            <BrutalistInput
              label="CONFIRM_SECURITY_PASSWORD"
              iconName="shield-checkmark"
              placeholder="Repeat operational entry code..."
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
                <Text style={[styles.actionBtnText, { color: PALETTE.paper }]}>
                  {isLoading ? 'GENERATING_IDENTITY...' : 'PROVISION_ACCOUNT'}
                </Text>
                {!isLoading && <Ionicons name="key" size={16} color={PALETTE.paper} />}
              </View>
            </BentoCard>
          </Animated.View>

          {/* ================= OAUTH DIVISION & GOOGLE TRIGGER ================= */}
          <View style={styles.dividerBox}>
            <View style={[styles.dividerLine, { backgroundColor: borderColor }]} />
            <Text style={[styles.dividerText, { color: textColor }]}>OAUTH_FEDERATED_SIGN_UP</Text>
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
                <Ionicons name="logo-google" size={16} color={textColor} style={{ marginRight: 8 }} />
                <Text style={[styles.oauthBtnText, { color: textColor }]}>CONTINUE_WITH_GOOGLE_ID</Text>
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
              <Text style={[styles.toggleBtnText, { color: textColor }]}>Establish Node Handshake</Text>
              <View style={[styles.squiggle, { backgroundColor: secondaryColor }]} />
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
  container:        { flex: 1, backgroundColor: PALETTE.paper },
  scrollContent:    { flexGrow: 1, paddingHorizontal: THEME.spacing.xl, paddingTop: 60, paddingBottom: 40, justifyContent: 'center' },
  
  // --- BRANDING SECTION ---
  brandSection:     { alignItems: 'center', marginBottom: 36, position: 'relative' },
  logoFrame:        { width: 88, height: 88, overflow: 'visible' },
  logoBox:          { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  sysTag:           { position: 'absolute', bottom: -12, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 6 },
  sysTagText:       { fontFamily: THEME.font.monoBold, fontSize: 8, letterSpacing: 0.5 },
  
  // --- TITLES ---
  titleSection:     { marginBottom: 16, alignItems: 'center' },
  headerTitle:      { fontFamily: THEME.font.bold, fontSize: 26, letterSpacing: -0.5, marginBottom: 6, textAlign: 'center' },
  headerSub:        { fontFamily: THEME.font.monoBold, fontSize: 10, opacity: 0.5, textAlign: 'center', lineHeight: 16, paddingHorizontal: 12 },
  
  // --- INTRO BANNER ---
  introBanner:      { flexDirection: 'row', gap: 10, padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 24 },
  introText:        { flex: 1, fontFamily: THEME.font.monoBold, fontSize: 10, lineHeight: 16, letterSpacing: 0.2 },

  // --- FORM FIELDS & INTERNALS ---
  formSection:      { gap: THEME.spacing.md, marginBottom: THEME.spacing.xl },
  linkPressed:      { opacity: 0.65 },
  
  // --- BUTTON GRID COMPOSITION ---
  btnWrapper:       { marginBottom: THEME.spacing.md, width: '100%' },
  actionBtnContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: THEME.spacing.md },
  actionBtnText:    { fontFamily: THEME.font.monoBold, fontSize: 12, letterSpacing: 1, marginRight: 8 },
  oauthBtnText:     { fontFamily: THEME.font.monoBold, fontSize: 11, letterSpacing: 0.5 },
  
  // --- FLAT DIVISION ELEMENT ---
  dividerBox:       { flexDirection: 'row', alignItems: 'center', marginTop: 8, marginBottom: THEME.spacing.lg },
  dividerLine:      { flex: 1, height: 1, opacity: 0.1 },
  dividerText:      { marginHorizontal: 12, fontSize: 9, opacity: 0.4, fontFamily: THEME.font.monoBold, letterSpacing: 0.5 },
  
  // --- FOOTER REDIRECT DIRECTORY ---
  footerSection:    { alignItems: 'center', marginTop: THEME.spacing.xl },
  footerText:       { fontFamily: THEME.font.monoBold, fontSize: 10, opacity: 0.4, letterSpacing: 0.5, marginBottom: 4 },
  toggleBtn:        { position: 'relative', paddingVertical: 4, paddingHorizontal: 6 },
  toggleBtnText:    { fontFamily: THEME.font.bold, fontSize: 14, letterSpacing: -0.1 },
  squiggle:         { position: 'absolute', bottom: 2, left: 0, right: 0, height: 3, borderRadius: 2, opacity: 0.8 }
});
