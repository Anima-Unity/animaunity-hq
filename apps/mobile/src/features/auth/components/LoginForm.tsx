import React, { useRef, useState } from 'react';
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
  TextInput,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, Href } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { GlobalAlertModal } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useLoginForm } from '../hooks/useLoginForm';
import { useAlertStore } from '@/store/useAlertStore';

const AUTH_MASCOT_LOGIN = require('@/assets/images/auth/mascot-login.png');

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

  const [showPassword, setShowPassword] = useState(false);

  const textColor     = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const primaryTint   = useThemeColor({}, 'tint');
  const accentColor   = useThemeColor({}, 'accent');

  const showAlert = useAlertStore((state) => state.showAlert);

  const loginBtnScale  = useRef(new Animated.Value(1)).current;
  const googleBtnScale = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  const validateAndLogin = () => {
    Keyboard.dismiss();

    if (!isMfaRequired) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.trim() || !emailRegex.test(email)) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        showAlert({
          title: 'Invalid Email',
          message: 'Please provide a valid email address to authenticate your identity.',
          type: 'WARNING',
        });
        return;
      }

      if (!password) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        showAlert({
          title: 'Password Required',
          message: 'Please enter your account password to secure clearance.',
          type: 'WARNING',
        });
        return;
      }
    } else {
      if (!mfaCode.trim() || mfaCode.length < 6) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        showAlert({
          title: 'Invalid Code',
          message: 'Please enter your complete 6-digit multi-factor verification code.',
          type: 'WARNING',
        });
        return;
      }
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    handleLogin();
  };

  return (
    <>
      <GlobalAlertModal />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* TOP HERO */}
          <View style={styles.heroSection}>
            <View style={styles.bubbleLarge} />
            <View style={styles.bubbleSmall} />

            {/* Mascot Decorator di atas bubble hijau */}
            <View style={styles.mascotArtContainer} pointerEvents="none">
              <Image
                source={AUTH_MASCOT_LOGIN}
                style={styles.mascotArtImg}
                resizeMode="cover"
              />
            </View>

            {/* Top Brand Bar */}
            <View style={styles.topBrandRow}>
              <View style={styles.brandTitleGroup}>
                <View style={styles.heartIconPill}>
                  <Ionicons name="heart" size={18} color={primaryTint} />
                </View>
                <Text style={[styles.brandTitleText, { color: textColor }]}>AnimaUnity</Text>
              </View>

              <View style={styles.taglineBlock}>
                <Text style={[styles.taglineTopText, { color: textSecondary }]}>Better Care</Text>
                <Text style={[styles.taglineBottomText, { color: textSecondary }]}>for Every Living Thing</Text>
              </View>
            </View>

            {/* Hero Text */}
            <View style={styles.heroBody}>
              <Text style={[styles.heroHeadingBold, { color: textColor }]}>
                {isMfaRequired ? 'Security' : 'Welcome back,'}
              </Text>
              <Text style={[styles.heroHeadingAccent, { color: primaryTint }]}>
                {isMfaRequired ? 'Verification.' : 'Good to see you again.'}
              </Text>
              <Text style={[styles.heroSubtitle, { color: textSecondary }]}>
                {isMfaRequired
                  ? 'Enter the 6-digit token from your authenticator app.'
                  : 'Log in to continue your journey in building a safer and kinder world for animals.'}
              </Text>
            </View>
          </View>

          {/* CLEAN FLAT AIRBNB SHEET */}
          <View style={styles.cardSheet}>
            <View style={styles.formContainer}>
              {!isMfaRequired ? (
                <>
                  {/* Email */}
                  <View style={styles.fieldGroup}>
                    <Text style={[styles.label, { color: textColor }]}>Email address</Text>
                    <View style={styles.inputBox}>
                      <Ionicons name="mail-outline" size={18} color="#64748B" style={styles.fieldIcon} />
                      <TextInput
                        value={email}
                        onChangeText={setEmail}
                        placeholder="john.doe@email.com"
                        placeholderTextColor="#94A3B8"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        editable={!isLoading}
                        style={[styles.nativeInput, { color: textColor }]}
                      />
                    </View>
                  </View>

                  {/* Password */}
                  <View style={styles.fieldGroup}>
                    <Text style={[styles.label, { color: textColor }]}>Password</Text>
                    <View style={styles.inputBox}>
                      <Ionicons name="lock-closed-outline" size={18} color="#64748B" style={styles.fieldIcon} />
                      <TextInput
                        value={password}
                        onChangeText={setPassword}
                        placeholder="Enter your password"
                        placeholderTextColor="#94A3B8"
                        secureTextEntry={!showPassword}
                        editable={!isLoading}
                        style={[styles.nativeInput, { color: textColor }]}
                      />
                      <Pressable
                        onPress={() => setShowPassword((prev) => !prev)}
                        hitSlop={12}
                        style={styles.eyeToggle}
                      >
                        <Ionicons
                          name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                          size={18}
                          color="#64748B"
                        />
                      </Pressable>
                    </View>
                  </View>

                  <Pressable
                    onPress={() => router.push('/forgot-password' as Href)}
                    disabled={isLoading}
                    style={styles.forgotAnchor}
                  >
                    <Text style={[styles.forgotAnchorText, { color: primaryTint }]}>Forgot password?</Text>
                  </Pressable>
                </>
              ) : (
                <>
                  {/* MFA */}
                  <View style={styles.fieldGroup}>
                    <Text style={[styles.label, { color: textColor }]}>Security Verification Code</Text>
                    <View style={styles.inputBox}>
                      <Ionicons name="shield-checkmark-outline" size={18} color={primaryTint} style={styles.fieldIcon} />
                      <TextInput
                        value={mfaCode}
                        onChangeText={setMfaCode}
                        placeholder="000 000"
                        placeholderTextColor="#94A3B8"
                        keyboardType="number-pad"
                        autoCapitalize="none"
                        maxLength={6}
                        editable={!isLoading}
                        style={[styles.nativeInput, { color: textColor, letterSpacing: 4, fontWeight: '700' }]}
                      />
                    </View>
                  </View>

                  <View style={styles.mfaOptionsRow}>
                    <Pressable onPress={handleResetMfa} disabled={isLoading} style={styles.mfaBackAction}>
                      <Ionicons name="arrow-back-outline" size={14} color={accentColor} />
                      <Text style={[styles.mfaBackActionText, { color: accentColor }]}>Cancel</Text>
                    </Pressable>

                    <Pressable onPress={() => router.push('/mfa-recovery' as Href)} disabled={isLoading}>
                      <Text style={[styles.mfaBypassText, { color: textSecondary }]}>Emergency Bypass</Text>
                    </Pressable>
                  </View>
                </>
              )}

              {/* Primary CTA */}
              <Animated.View style={[styles.ctaWrapper, { transform: [{ scale: loginBtnScale }] }]}>
                <Pressable
                  onPressIn={() => createPressAnimation(loginBtnScale, 0.97).start()}
                  onPressOut={() => createPressAnimation(loginBtnScale, 1).start()}
                  onPress={validateAndLogin}
                  disabled={isLoading}
                  style={[styles.primaryCta, { backgroundColor: isMfaRequired ? accentColor : primaryTint }]}
                >
                  <Text style={styles.primaryCtaText}>
                    {isLoading ? 'Logging in...' : isMfaRequired ? 'Verify Code' : 'Log in'}
                  </Text>
                  {!isLoading && (
                    <Ionicons
                      name={isMfaRequired ? 'shield-checkmark-outline' : 'arrow-forward'}
                      size={18}
                      color="#FFFFFF"
                    />
                  )}
                </Pressable>
              </Animated.View>

              {/* Social Login */}
              {!isMfaRequired && (
                <>
                  <View style={styles.separatorRow}>
                    <View style={styles.separatorLine} />
                    <Text style={[styles.separatorLabel, { color: textSecondary }]}>or continue with</Text>
                    <View style={styles.separatorLine} />
                  </View>

                  <Animated.View style={[styles.ctaWrapper, { transform: [{ scale: googleBtnScale }] }]}>
                    <Pressable
                      onPressIn={() => createPressAnimation(googleBtnScale, 0.97).start()}
                      onPressOut={() => createPressAnimation(googleBtnScale, 1).start()}
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        handleGoogleLogin();
                      }}
                      disabled={isLoading || isGoogleLoading}
                      style={styles.googleCta}
                    >
                      <Ionicons name="logo-google" size={18} color="#EA4335" style={{ marginRight: 8 }} />
                      <Text style={[styles.googleCtaText, { color: textColor }]}>
                        {isGoogleLoading ? 'Connecting...' : 'Continue with Google'}
                      </Text>
                    </Pressable>
                  </Animated.View>
                </>
              )}

              {/* Switch Auth */}
              <View style={styles.switchAuthRow}>
                <Text style={[styles.switchAuthPrompt, { color: textSecondary }]}>Don't have an account?</Text>
                <Pressable onPress={() => router.push('/register' as Href)} disabled={isLoading} hitSlop={8}>
                  <Text style={[styles.switchAuthLink, { color: primaryTint }]}>Sign up</Text>
                </Pressable>
              </View>

              {/* Trust Badge Footer */}
              <View style={styles.trustBadgeContainer}>
                <Ionicons name="shield-checkmark-outline" size={15} color={primaryTint} style={{ marginRight: 6 }} />
                <Text style={[styles.trustBadgeLabel, { color: textSecondary }]}>
                  Trusted by pet lovers, professionals, and communities worldwide.
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6F5',
  },
  scrollContent: {
    flexGrow: 1,
  },

  heroSection: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 0,
    position: "relative",
    height: 190,
    overflow: "visible",
  },
  bubbleLarge: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#D8F3E5',
    top: -50,
    right: -40,
    opacity: 0.75,
  },
  bubbleSmall: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#C2ECD5',
    top: 60,
    right: 70,
    opacity: 0.45,
  },

  mascotArtContainer: {
    position: "absolute",
    right: 14,
    bottom: -6,
    width: 145,
    height: 125,
    zIndex: 1,
    overflow: "hidden",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    justifyContent: "flex-end",
  },
  mascotArtImg: {
    width: "100%",
    height: "100%",
  },

  topBrandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    zIndex: 2,
  },
  brandTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  heartIconPill: {
    width: 32,
    height: 32,
    borderRadius: 9,
    backgroundColor: '#E6F4EA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitleText: {
    fontFamily: THEME.font.bold,
    fontSize: 19,
    letterSpacing: -0.4,
  },
  taglineBlock: {
    alignItems: 'flex-end',
  },
  taglineTopText: {
    fontFamily: THEME.font.bold,
    fontSize: 10,
  },
  taglineBottomText: {
    fontFamily: THEME.font.regular,
    fontSize: 9,
  },

  heroBody: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '65%',
  },
  heroHeadingBold: {
    fontFamily: THEME.font.bold,
    fontSize: 27,
    letterSpacing: -0.5,
    lineHeight: 33,
  },
  heroHeadingAccent: {
    fontFamily: THEME.font.bold,
    fontSize: 27,
    letterSpacing: -0.5,
    lineHeight: 33,
    marginBottom: 6,
  },
  heroSubtitle: {
    fontFamily: THEME.font.regular,
    fontSize: 12,
    lineHeight: 17,
  },

  cardSheet: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 36,
    zIndex: 10,
    elevation: 4,
  },
  formContainer: {
    gap: 15,
  },

  fieldGroup: {
    gap: 6,
  },
  label: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
    backgroundColor: '#FAFAFA',
  },
  fieldIcon: {
    marginRight: 10,
  },
  nativeInput: {
    flex: 1,
    fontFamily: THEME.font.regular,
    fontSize: 14,
  },
  eyeToggle: {
    padding: 6,
  },

  forgotAnchor: {
    alignSelf: 'flex-end',
    marginTop: -4,
  },
  forgotAnchorText: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
  },

  mfaOptionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mfaBackAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  mfaBackActionText: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
  },
  mfaBypassText: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
    textDecorationLine: 'underline',
  },

  ctaWrapper: {
    width: '100%',
    marginTop: 4,
  },
  primaryCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 52,
    borderRadius: THEME.border.pillRadius,
  },
  primaryCtaText: {
    fontFamily: THEME.font.bold,
    fontSize: 15,
    color: '#FFFFFF',
  },

  separatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#EEF2F0',
  },
  separatorLabel: {
    marginHorizontal: 12,
    fontSize: 12,
    fontFamily: THEME.font.regular,
  },

  googleCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 52,
    borderRadius: THEME.border.pillRadius,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  googleCtaText: {
    fontFamily: THEME.font.bold,
    fontSize: 14,
  },

  switchAuthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    marginTop: 6,
  },
  switchAuthPrompt: {
    fontFamily: THEME.font.regular,
    fontSize: 13,
  },
  switchAuthLink: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
    textDecorationLine: 'underline',
  },

  trustBadgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    paddingHorizontal: 12,
  },
  trustBadgeLabel: {
    fontFamily: THEME.font.regular,
    fontSize: 11,
    lineHeight: 16,
    textAlign: 'center',
    flex: 1,
  },
});
