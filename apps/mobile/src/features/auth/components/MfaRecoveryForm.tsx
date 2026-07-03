// features/auth/components/MfaRecoveryForm.tsx
import React, { useRef } from 'react';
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
import BentoCard from '@/components/ui/atoms/BentoCard';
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

  // ===== MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware) =====
  const appBackground      = useThemeColor({}, 'background');
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  const accentColor         = useThemeColor({}, 'accent');       // Soft Red State
  const subtleBgAccent      = useThemeColor({}, 'subtleBgAccent'); // Soft Red Pastel

  // Premium Micro-interaction Animation Scale Physics (Anti-Crash)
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

        {/* ================= BRANDING AREA (FIXED OVERLAP BUG) ================= */}
        <View style={styles.brandSection}>
          <BentoCard 
            bg={subtleBgAccent} 
            borderColor={accentColor + '15'} 
            radius={24} 
            noShadow={false}
            style={styles.logoBox}
          >
            <Ionicons name="alert-circle-outline" size={36} color={accentColor} />
          </BentoCard>
          
          {/* Berubah menjadi Stack Vertikal Alami untuk melenyapkan overlap tabrakan teks */}
          <View style={[styles.sysTag, { backgroundColor: borderDefault + '15' }]}>
            <Text style={[styles.sysTagText, { color: textColor }]}>Account Recovery</Text>
          </View>
        </View>

        {/* ================= TITLES SECTION ================= */}
        <View style={styles.titleSection}>
          <Text style={[styles.headerTitle, { color: textColor }]}>MFA Recovery</Text>
          <Text style={[styles.headerSub, { color: textSecondaryColor }]}>Verification Required</Text>
        </View>
        
        {/* ================= COMPLIANT WARNING DISCLOSURE ================= */}
        <View style={[styles.infoBox, { backgroundColor: subtleBgAccent, borderColor: accentColor + '15' }]}>
          <Text style={[styles.infoText, { color: textSecondaryColor }]}>
            <Text style={{ fontFamily: THEME.font.bold, color: accentColor }}>Notice:</Text> Proceeding will reset your active security keys. Anima will guide you to establish a new safety layer once verified.
          </Text>
        </View>

        {/* ================= STATE 1: REQUEST CODE OPTION ================= */}
        {!otpSent ? (
          <View style={styles.stateWrapper}>
            <Text style={[styles.stateDescText, { color: textSecondaryColor }]}>
              We will send a 6-digit one-time verification token to the registered email address tied to your account.
            </Text>
            
            <Animated.View style={{ transform: [{ scale: requestScale }] }}>
              <Pressable
                onPressIn={() => createPressAnimation(requestScale, 0.96).start()}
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
                      <Text style={styles.actionBtnText}>Send Recovery Code</Text>
                      <Ionicons name="mail-outline" size={16} color="#FFFFFF" />
                    </View>
                  )}
                </View>
              </Pressable>
            </Animated.View>
          </View>
        ) : (
          /* ================= STATE 2: TOKEN CONFIRMATION FORM ================= */
          <View style={styles.formSection}>
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: textColor }]}>Verification Code</Text>
              <View style={[styles.cleanInputWrapper, { borderColor: borderDefault, backgroundColor: cardBg }]}>
                <Ionicons name="keypad-outline" size={16} color={primaryTint} style={{ marginRight: 8 }} />
                <TextInput
                  style={[styles.cleanInput, { color: textColor }]}
                  placeholder="000 000"
                  placeholderTextColor={textSecondaryColor}
                  keyboardType="number-pad"
                  maxLength={6}
                  value={otpCode}
                  onChangeText={handleOtpChange}
                  editable={!isLoading}
                />
              </View>
            </View>
            
            <Animated.View style={[styles.btnWrapper, { opacity: isLoading ? 0.6 : 1, transform: [{ scale: verifyScale }] }]}>
              <Pressable
                onPressIn={() => createPressAnimation(verifyScale, 0.96).start()}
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
                      <Text style={styles.actionBtnText}>Reset Security Keys</Text>
                      <Ionicons name="flame-outline" size={16} color="#FFFFFF" />
                    </View>
                  )}
                </View>
              </Pressable>
            </Animated.View>

            <Pressable 
              style={({ pressed }) => [styles.resendBtn, pressed && styles.linkPressed]}
              onPress={handleRequestOtp}
              disabled={isLoading}
            >
              <Text style={[styles.resendBtnText, { color: primaryTint }]}>
                Resend Verification Email
              </Text>
            </Pressable>
          </View>
        )}

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - RE-DESIGNED FOR PREMIUM SOFT CLEAN MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  topHeader: {
    width: '100%',
    paddingHorizontal: 24,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'transparent',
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
    paddingHorizontal: 24, // Konsistensi mutlak grid spasial horizontal 24px utama
    paddingTop: 24, 
  },
  brandSection: { 
    alignItems: 'center', 
    marginBottom: 20, 
    gap: 12, // Memberikan sela tumpukan vertikal alami yang lega & aman
  },
  logoBox: { 
    width: 76, 
    height: 76, 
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
    fontSize: 26, 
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
    borderRadius: THEME.border.radius - 8, 
    borderWidth: 1, 
    marginBottom: 20 
  },
  infoText: { 
    fontFamily: THEME.font.regular, 
    fontSize: 13, 
    lineHeight: 18, 
    textAlign: 'center' 
  },
  stateWrapper: { 
    width: '100%' 
  },
  stateDescText: { 
    fontFamily: THEME.font.regular, 
    fontSize: 13, 
    lineHeight: 18, 
    textAlign: 'center', 
    marginBottom: 24, 
  },
  formSection: { 
    gap: 14, 
    width: '100%' 
  },
  inputGroup: {
    marginBottom: 4
  },
  inputLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 14,
    marginBottom: 8,
    letterSpacing: -0.1
  },
  cleanInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: THEME.border.smallRadius,
    paddingHorizontal: 12,
    height: 46,
  },
  cleanInput: {
    flex: 1,
    fontFamily: THEME.font.bold,
    fontSize: 14,
    padding: 0,
    margin: 0,
  },
  linkPressed: { 
    opacity: 0.6 
  },
  btnWrapper: { 
    width: '100%', 
  },
  pressableContainer: {
    width: '100%'
  },
  actionBtn: {
    height: 48,
    borderRadius: THEME.border.radius - 8,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  actionBtnContent: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center',
  },
  actionBtnText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 14, 
    marginRight: 6,
    color: '#FFFFFF'
  },
  resendBtn: { 
    alignItems: 'center', 
    paddingVertical: 10, 
    alignSelf: 'center', 
    marginTop: 6 
  },
  resendBtnText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 13, 
    textDecorationLine: 'underline', 
  }
});
