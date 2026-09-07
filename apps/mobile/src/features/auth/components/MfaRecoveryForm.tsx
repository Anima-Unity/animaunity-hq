// features/auth/components/MfaRecoveryForm.tsx
import React, { useRef, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView, 
  Pressable,
  Animated,
  TextInput,
  ActivityIndicator
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useMfaRecoveryForm } from '../hooks/useMfaRecoveryForm';

export default function MfaRecoveryForm() {
  const insets = useSafeAreaInsets();
  const {
    otpCode,
    otpSent,
    isLoading,
    handleRequestOtp,
    handleVerifyOtp,
    handleOtpChange,
  } = useMfaRecoveryForm();

  const [isFocused, setIsFocused] = useState(false);

  // ===== ADAPTIVE DESIGN TOKENS =====
  const appBackground      = useThemeColor({}, 'background');
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');
  const accentColor         = useThemeColor({}, 'accent');
  const subtleBgAccent      = useThemeColor({}, 'subtleBgAccent');

  // Animation Scale Physics
  const requestScale = useRef(new Animated.Value(1)).current;
  const verifyScale = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={[styles.container, { backgroundColor: appBackground }]}
    >
      {/* ================= FIXED TOP HEADER BAR ================= */}
      <View style={[styles.topHeader, { paddingTop: insets.top + 8, borderBottomColor: borderDefault + '20' }]}>
        <Pressable 
          style={({ pressed }) => [styles.backBtn, pressed && styles.linkPressed]} 
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.back();
          }}
          disabled={isLoading}
          hitSlop={12}
        >
          <Ionicons name="arrow-back-outline" size={18} color={primaryTint} />
          <Text style={[styles.backBtnText, { color: primaryTint }]}>Back to Login</Text>
        </Pressable>
      </View>

      <ScrollView 
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 32 }]} 
        showsVerticalScrollIndicator={false}
      >
        {/* ================= BRANDING / HERO AREA ================= */}
        <View style={styles.brandSection}>
          <View style={[styles.logoBox, { backgroundColor: subtleBgAccent, borderColor: accentColor + '20' }]}>
            <Ionicons name="shield-half-sharp" size={32} color={accentColor} />
          </View>

          <View style={[styles.sysTag, { backgroundColor: borderDefault + '15' }]}>
            <Text style={[styles.sysTagText, { color: textColor }]}>Account Recovery Protocol</Text>
          </View>
        </View>

        {/* ================= TITLES SECTION ================= */}
        <View style={styles.titleSection}>
          <Text style={[styles.headerTitle, { color: textColor }]}>Emergency Reset</Text>
          <Text style={[styles.headerSub, { color: textSecondaryColor }]}>
            Multi-Factor Authentication Recovery
          </Text>
        </View>
        
        {/* ================= COMPLIANT WARNING DISCLOSURE ================= */}
        <View style={[styles.infoBox, { backgroundColor: subtleBgAccent, borderColor: accentColor + '20' }]}>
          <Text style={[styles.infoText, { color: textSecondaryColor }]}>
            <Text style={{ fontFamily: THEME.font.bold, color: accentColor }}>Warning:</Text> Proceeding will reset your active authenticator keys. AnimaUnity will assist you in setting up a new security key once verified.
          </Text>
        </View>

        {/* ================= RECOVERY FORM CARD ================= */}
        <View style={styles.formCardContainer}>
          {/* DECORATIVE AMBIENT BUBBLES */}
          <View style={[styles.bubbleLarge, { backgroundColor: primaryTint + '12' }]} pointerEvents="none" />
          <View style={[styles.bubbleSmall, { backgroundColor: primaryTint + '0A' }]} pointerEvents="none" />

          {!otpSent ? (
            /* STATE 1: REQUEST CODE OPTION */
            <View style={styles.stateWrapper}>
              <View style={styles.formHeader}>
                <View style={styles.titleRow}>
                  <View style={[styles.iconPill, { backgroundColor: primaryTint + '18' }]}>
                    <Ionicons name="mail-unread" size={15} color={primaryTint} />
                  </View>
                  <Text style={[styles.cardTitle, { color: textColor }]}>Request Verification Code</Text>
                </View>
                <Text style={[styles.stateDescText, { color: textSecondaryColor }]}>
                  We will send a 6-digit emergency passcode to your registered email address.
                </Text>
              </View>
              
              <Animated.View style={{ transform: [{ scale: requestScale }] }}>
                <Pressable
                  onPressIn={() => createPressAnimation(requestScale, 0.97).start()}
                  onPressOut={() => createPressAnimation(requestScale, 1).start()}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                    handleRequestOtp();
                  }}
                  disabled={isLoading}
                  style={styles.pressableContainer}
                >
                  <View style={[styles.actionBtn, { backgroundColor: primaryTint }]}>
                    {isLoading ? (
                      <ActivityIndicator color="#FFFFFF" size="small" />
                    ) : (
                      <View style={styles.actionBtnContent}>
                        <Text style={styles.actionBtnText}>Send Emergency Code</Text>
                        <Ionicons name="paper-plane-outline" size={16} color="#FFFFFF" />
                      </View>
                    )}
                  </View>
                </Pressable>
              </Animated.View>
            </View>
          ) : (
            /* STATE 2: TOKEN CONFIRMATION FORM */
            <View style={styles.formSection}>
              <View style={styles.formHeader}>
                <View style={styles.titleRow}>
                  <View style={[styles.iconPill, { backgroundColor: accentColor + '18' }]}>
                    <Ionicons name="keypad" size={15} color={accentColor} />
                  </View>
                  <Text style={[styles.cardTitle, { color: textColor }]}>Enter Emergency Passcode</Text>
                </View>
                <Text style={[styles.stateDescText, { color: textSecondaryColor }]}>
                  Check your inbox and enter the 6-digit emergency code below.
                </Text>
              </View>

              <View style={styles.fieldGroup}>
                <Text style={[styles.inputLabel, { color: textColor }]}>Emergency Passcode</Text>
                <View style={[
                  styles.cleanInputWrapper, 
                  isFocused && [styles.inputBoxFocused, { borderColor: primaryTint }]
                ]}>
                  <Ionicons name="shield-checkmark" size={18} color={isFocused ? primaryTint : '#94A3B8'} style={{ marginRight: 8 }} />
                  <TextInput
                    style={[styles.cleanInput, { color: textColor }]}
                    placeholder="000 000"
                    placeholderTextColor="#94A3B8"
                    keyboardType="number-pad"
                    maxLength={6}
                    value={otpCode}
                    onChangeText={handleOtpChange}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    editable={!isLoading}
                  />
                </View>
              </View>
              
              <Animated.View style={[styles.btnWrapper, { opacity: isLoading ? 0.6 : 1, transform: [{ scale: verifyScale }] }]}>
                <Pressable
                  onPressIn={() => createPressAnimation(verifyScale, 0.97).start()}
                  onPressOut={() => createPressAnimation(verifyScale, 1).start()}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                    handleVerifyOtp();
                  }}
                  disabled={isLoading}
                  style={styles.pressableContainer}
                >
                  <View style={[styles.actionBtn, { backgroundColor: accentColor }]}>
                    {isLoading ? (
                      <ActivityIndicator color="#FFFFFF" size="small" />
                    ) : (
                      <View style={styles.actionBtnContent}>
                        <Text style={styles.actionBtnText}>Reset Security Credentials</Text>
                        <Ionicons name="flame-outline" size={16} color="#FFFFFF" />
                      </View>
                    )}
                  </View>
                </Pressable>
              </Animated.View>

              <Pressable 
                style={({ pressed }) => [styles.resendBtn, pressed && styles.linkPressed]}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  handleRequestOtp();
                }}
                disabled={isLoading}
              >
                <Text style={[styles.resendBtnText, { color: primaryTint }]}>
                  Resend Emergency Passcode
                </Text>
              </Pressable>
            </View>
          )}

          {/* FOOTER SECURITY NOTE */}
          <View style={styles.securityBanner}>
            <Ionicons name="lock-closed" size={14} color={primaryTint} />
            <Text style={[styles.securityBannerText, { color: textSecondaryColor }]}>
              All recovery transactions are audited under strict security protocols.
            </Text>
          </View>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  topHeader: {
    width: '100%',
    paddingHorizontal: 24,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  backBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 6, 
    alignSelf: 'flex-start', 
    paddingVertical: 6, 
  },
  backBtnText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 14, 
    letterSpacing: -0.1 
  },
  scrollContent: { 
    flexGrow: 1, 
    paddingHorizontal: 20, 
    paddingTop: 24, 
  },
  brandSection: { 
    alignItems: 'center', 
    marginBottom: 16, 
    gap: 10,
  },
  logoBox: { 
    width: 68, 
    height: 68, 
    borderRadius: 20,
    justifyContent: 'center', 
    alignItems: 'center',
    borderWidth: 1,
  },
  sysTag: { 
    paddingHorizontal: 12, 
    paddingVertical: 3, 
    borderRadius: 99, 
  },
  sysTagText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 11, 
    letterSpacing: -0.1 
  },
  titleSection: { 
    marginBottom: 16, 
    alignItems: 'center' 
  },
  headerTitle: { 
    fontFamily: THEME.font.bold, 
    fontSize: 24, 
    letterSpacing: -0.5, 
    marginBottom: 4, 
    textAlign: 'center' 
  },
  headerSub: { 
    fontFamily: THEME.font.bold, 
    fontSize: 12, 
    textAlign: 'center', 
    letterSpacing: -0.1 
  },
  infoBox: { 
    padding: 14, 
    borderRadius: 16, 
    borderWidth: 1, 
    marginBottom: 16 
  },
  infoText: { 
    fontFamily: THEME.font.regular, 
    fontSize: 12.5, 
    lineHeight: 18, 
    textAlign: 'center' 
  },
  formCardContainer: {
    padding: 18,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 14,
    position: 'relative',
    overflow: 'hidden',
  },
  bubbleLarge: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    top: -80,
    right: -40,
  },
  bubbleSmall: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    bottom: -40,
    left: -30,
  },
  formHeader: {
    gap: 4,
    marginBottom: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconPill: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 15,
    letterSpacing: -0.3,
  },
  stateWrapper: { 
    width: '100%',
    gap: 12,
  },
  stateDescText: { 
    fontFamily: THEME.font.regular, 
    fontSize: 12, 
    lineHeight: 17, 
  },
  formSection: { 
    gap: 12, 
    width: '100%' 
  },
  fieldGroup: {
    gap: 6
  },
  inputLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
    letterSpacing: -0.1
  },
  cleanInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 48,
    backgroundColor: '#F8FAFC',
  },
  inputBoxFocused: {
    backgroundColor: '#FFFFFF',
  },
  cleanInput: {
    flex: 1,
    fontFamily: THEME.font.bold,
    fontSize: 16,
    letterSpacing: 6,
    padding: 0,
    margin: 0,
  },
  linkPressed: { 
    opacity: 0.6 
  },
  btnWrapper: { 
    width: '100%', 
    marginTop: 4,
  },
  pressableContainer: {
    width: '100%'
  },
  actionBtn: {
    height: 50,
    borderRadius: THEME.border.pillRadius,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  actionBtnContent: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center',
    gap: 8,
  },
  actionBtnText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 14.5, 
    color: '#FFFFFF',
    letterSpacing: -0.2,
  },
  resendBtn: { 
    alignItems: 'center', 
    paddingVertical: 6, 
    alignSelf: 'center', 
  },
  resendBtnText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 12.5, 
    textDecorationLine: 'underline', 
  },
  securityBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingTop: 4,
  },
  securityBannerText: {
    flex: 1,
    fontFamily: THEME.font.regular,
    fontSize: 11,
    lineHeight: 15,
  },
});
