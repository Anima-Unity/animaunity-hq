import React, { useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView, 
  Pressable,
  Animated 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, BrutalistModal } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useMfaRecoveryForm } from '../hooks/useMfaRecoveryForm';

export default function MfaRecoveryForm() {
  const {
    otpCode,
    otpSent,
    modalVisible,
    modalConfig,
    handleCloseModal,
    isLoading,
    handleRequestOtp,
    handleVerifyOtp,
    handleOtpChange,
  } = useMfaRecoveryForm();

  // Dynamic system style hooks for light/dark responsive UI
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const paperBg = useThemeColor({}, 'background');
  const accentColor = useThemeColor({}, 'accent');       // Coral / Red Alert State
  const primaryColor = useThemeColor({}, 'primary');     // Yellow
  
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');

  // Mechanical Pop Micro-interaction Physics
  const requestBtnAnim = useRef(new Animated.Value(0)).current;
  const verifyBtnAnim = useRef(new Animated.Value(0)).current;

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

          {/* ================= BACK TO LOGIN TRIGGER ================= */}
          <Pressable 
            style={({ pressed }) => [styles.backBtn, pressed && styles.linkPressed]} 
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.back();
            }}
            disabled={isLoading}
          >
            <Ionicons name="arrow-back" size={18} color={textColor} />
            <Text style={[styles.backBtnText, { color: textColor }]}>Cancel & Return</Text>
          </Pressable>

          {/* ================= BRANDING SECTION ================= */}
          <View style={styles.brandSection}>
            <View style={styles.logoFrame}>
              <BentoCard 
                bg={subtleBgAccent} 
                shadowBg={borderColor} 
                radius={24} 
                style={[styles.logoBox, { borderColor: borderColor, borderWidth: THEME.border.width }]}
              >
                <Ionicons name="warning" size={42} color={accentColor} />
              </BentoCard>
            </View>
            <View style={[styles.sysTag, { backgroundColor: cardBg, borderColor: borderColor, borderWidth: 1.5 }]}>
              <Text style={[styles.sysTagText, { color: textColor }]}>EMERGENCY BYPASS</Text>
            </View>
          </View>

          {/* ================= TITLES SECTION ================= */}
          <View style={styles.titleSection}>
            <Text style={[styles.headerTitle, { color: textColor }]}>MFA Recovery</Text>
            <Text style={[styles.headerSub, { color: textColor }]}>IDENTITY VERIFICATION REQUIRED</Text>
          </View>
          
          {/* ================= COMPLIANT WARNING DISCLOSURE ================= */}
          <View style={[styles.infoBox, { backgroundColor: subtleBgAccent, borderColor: accentColor }]}>
            <Text style={[styles.infoText, { color: textColor }]}>
              <Text style={{ fontFamily: THEME.font.bold, color: accentColor }}>Warning:</Text> Proceeding with this protocol will permanently reset your active 2FA security configuration.
            </Text>
          </View>

          {/* ================= STATE 1: REQUEST CODE OPTION ================= */}
          {!otpSent ? (
            <View style={styles.stateWrapper}>
              <Text style={[styles.stateDescText, { color: textColor }]}>
                We will send a 6-digit one-time verification token to the registered email address tied to your helper account.
              </Text>
              
              <Animated.View style={{ transform: [{ translateX: requestBtnAnim }, { translateY: requestBtnAnim }] }}>
                <Pressable
                  onPressIn={() => createPressAnimation(requestBtnAnim, THEME.shadow.offset / 2).start()}
                  onPressOut={() => createPressAnimation(requestBtnAnim, 0).start()}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                    handleRequestOtp();
                  }}
                  disabled={isLoading}
                >
                  <BentoCard
                    bg={borderColor}
                    shadowBg={accentColor}
                    radius={THEME.border.smallRadius}
                    style={{ width: '100%', borderColor: borderColor, borderWidth: THEME.border.width }}
                  >
                    <View style={styles.actionBtnContent}>
                      <Text style={[styles.actionBtnText, { color: cardBg }]}>
                        {isLoading ? 'SENDING TOKEN...' : 'REQUEST RECOVERY OTP'}
                      </Text>
                      {!isLoading && <Ionicons name="mail" size={16} color={cardBg} />}
                    </View>
                  </BentoCard>
                </Pressable>
              </Animated.View>
            </View>
          ) : (
            /* ================= STATE 2: TOKEN CONFIRMATION FORM ================= */
            <View style={styles.formSection}>
              <BrutalistInput
                label="6-DIGIT SECURITY OTP"
                iconName="keypad"
                placeholder="000 000"
                keyboardType="number-pad"
                maxLength={6}
                value={otpCode}
                onChangeText={handleOtpChange}
                editable={!isLoading}
              />
              
              <Animated.View style={[styles.btnWrapper, { opacity: isLoading ? 0.6 : 1, transform: [{ translateX: verifyBtnAnim }, { translateY: verifyBtnAnim }] }]}>
                <Pressable
                  onPressIn={() => createPressAnimation(verifyBtnAnim, THEME.shadow.offset / 2).start()}
                  onPressOut={() => createPressAnimation(verifyBtnAnim, 0).start()}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                    handleVerifyOtp();
                  }}
                  disabled={isLoading}
                >
                  <BentoCard
                    bg={accentColor}
                    shadowBg={borderColor}
                    radius={THEME.border.smallRadius}
                    style={{ width: '100%', borderColor: borderColor, borderWidth: THEME.border.width }}
                  >
                    <View style={styles.actionBtnContent}>
                      <Text style={[styles.actionBtnText, { color: PALETTE.white }]}>
                        {isLoading ? 'RESETTING MFA...' : 'RESET SECURITY LOCK'}
                      </Text>
                      {!isLoading && <Ionicons name="flame" size={16} color={PALETTE.white} />}
                    </View>
                  </BentoCard>
                </Pressable>
              </Animated.View>

              <Pressable 
                style={({ pressed }) => [styles.resendBtn, pressed && styles.linkPressed]}
                onPress={handleRequestOtp}
                disabled={isLoading}
              >
                <Text style={[styles.resendBtnText, { color: textColor }]}>
                  Resend Verification Email
                </Text>
              </Pressable>
            </View>
          )}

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
  scrollContent:    { flexGrow: 1, paddingHorizontal: THEME.spacing.xl, paddingTop: 40, paddingBottom: 40, justifyContent: 'center' },
  
  // --- NAVIGATION BACK LINK ---
  backBtn:          { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 32, alignSelf: 'flex-start', paddingVertical: 4, paddingHorizontal: 2 },
  backBtnText:      { fontFamily: THEME.font.bold, fontSize: 13, letterSpacing: -0.1 },
  
  // --- BRANDING SECTION ---
  brandSection:     { alignItems: 'center', marginBottom: 36, position: 'relative' },
  logoFrame:        { width: 88, height: 88, overflow: 'visible' },
  logoBox:          { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  sysTag:           { position: 'absolute', bottom: -12, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 6 },
  sysTagText:       { fontFamily: THEME.font.monoBold, fontSize: 8, letterSpacing: 0.5 },
  
  // --- TITLES ---
  titleSection:     { marginBottom: THEME.spacing.md, alignItems: 'center' },
  headerTitle:      { fontFamily: THEME.font.bold, fontSize: 34, letterSpacing: -0.8, marginBottom: 6, textAlign: 'center' },
  headerSub:        { fontFamily: THEME.font.monoBold, fontSize: 10, opacity: 0.4, textAlign: 'center', letterSpacing: 1 },
  
  // --- INFORMATION CONTAINER BOX ---
  infoBox:          { padding: THEME.spacing.md, borderRadius: 12, borderWidth: 1, marginBottom: THEME.spacing.xl },
  infoText:         { fontFamily: THEME.font.regular, fontSize: 13, lineHeight: 18, textAlign: 'center' },
  
  // --- STATES FLOW WRAPPERS ---
  stateWrapper:     { width: '100%' },
  stateDescText:    { fontFamily: THEME.font.regular, fontSize: 13, lineHeight: 18, textAlign: 'center', marginBottom: THEME.spacing.xl, opacity: 0.6 },
  formSection:      { gap: THEME.spacing.md, width: '100%' },
  linkPressed:      { opacity: 0.65 },
  
  // --- BUTTON GRID COMPOSITION ---
  btnWrapper:       { width: '100%', marginTop: THEME.spacing.sm },
  actionBtnContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: THEME.spacing.md },
  actionBtnText:    { fontFamily: THEME.font.bold, fontSize: 15, letterSpacing: 0.5, marginRight: 8 },
  
  // --- AUXILIARY ACTIONS ---
  resendBtn:        { alignItems: 'center', paddingVertical: THEME.spacing.sm, alignSelf: 'center', marginTop: 4 },
  resendBtnText:    { fontFamily: THEME.font.mono, fontSize: 11, textDecorationLine: 'underline', opacity: 0.6 }
});
