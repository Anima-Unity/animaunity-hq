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
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { GlobalAlertModal } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useRegisterForm } from '../hooks/useRegisterForm';
import { useAlertStore } from '@/store/useAlertStore';

const AUTH_MASCOT_REGISTER = require('@/assets/images/auth/mascot-register.png');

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

  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);

  const textColor     = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const primaryTint   = useThemeColor({}, 'tint');

  const showAlert = useAlertStore((state) => state.showAlert);

  const registerBtnScale = useRef(new Animated.Value(1)).current;
  const googleBtnScale   = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  const validateAndRegister = () => {
    Keyboard.dismiss();

    if (!name.trim()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showAlert({
        title: 'Name Required',
        message: 'Please enter your full name to set up your identity node.',
        type: 'WARNING',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email)) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showAlert({
        title: 'Invalid Email',
        message: 'Please provide a valid email address so Anima can reach you.',
        type: 'WARNING',
      });
      return;
    }

    if (!password || password.length < 8) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showAlert({
        title: 'Weak Password',
        message: 'For network security, your password must be at least 8 characters long.',
        type: 'WARNING',
      });
      return;
    }

    if (password !== passwordConfirm) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showAlert({
        title: 'Passwords Mismatch',
        message: 'The confirmation password does not match. Please verify your typing.',
        type: 'WARNING',
      });
      return;
    }

    if (!agreeTerms) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showAlert({
        title: 'Terms Required',
        message: 'Please agree to the Terms & Conditions and Privacy Policy to proceed.',
        type: 'WARNING',
      });
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    handleRegister();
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
          {/* HEADER NAV & HERO */}
          <View style={styles.heroSection}>
            <View style={styles.bubbleLarge} />

            {/* Mascot Decorator di pojok kanan atas memotong sudut bubble */}
            <View style={styles.catCornerDecorator} pointerEvents="none">
              <Image
                source={AUTH_MASCOT_REGISTER}
                style={styles.catCornerImg}
                resizeMode="cover"
              />
            </View>

            {/* Back Row */}
            <View style={styles.navTopRow}>
              <Pressable onPress={() => router.back()} hitSlop={12} style={styles.backBtnAction}>
                <Ionicons name="chevron-back" size={20} color={textColor} />
                <Text style={[styles.backBtnText, { color: textColor }]}>Back</Text>
              </Pressable>

              <View style={styles.speechBadge}>
                <Ionicons name="paw" size={11} color={primaryTint} />
                <Text style={[styles.speechBadgeText, { color: primaryTint }]}>For a kinder world</Text>
              </View>
            </View>

            {/* Brand Logo */}
            <View style={styles.brandRow}>
              <View style={styles.logoPillBox}>
                <Ionicons name="heart" size={16} color={primaryTint} />
              </View>
              <Text style={[styles.brandLogoText, { color: textColor }]}>AnimaUnity</Text>
            </View>

            {/* Titles */}
            <View style={styles.titleWrapper}>
              <Text style={[styles.titleBold, { color: textColor }]}>Create your account</Text>
              <Text style={[styles.subtitleRegular, { color: textSecondary }]}>
                Join thousands of pet lovers building a better tomorrow.
              </Text>
            </View>
          </View>

          {/* CLEAN FLAT AIRBNB SHEET */}
          <View style={styles.cardSheet}>
            <View style={styles.formContainer}>
              {/* Full Name */}
              <View style={styles.fieldUnit}>
                <Text style={[styles.fieldLabel, { color: textColor }]}>Full name</Text>
                <View style={styles.inputContainer}>
                  <Ionicons name="person-outline" size={17} color="#64748B" style={styles.inputPrefixIcon} />
                  <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder="John Doe"
                    placeholderTextColor="#94A3B8"
                    editable={!isLoading}
                    style={[styles.inputBox, { color: textColor }]}
                  />
                </View>
              </View>

              {/* Email Address */}
              <View style={styles.fieldUnit}>
                <Text style={[styles.fieldLabel, { color: textColor }]}>Email address</Text>
                <View style={styles.inputContainer}>
                  <Ionicons name="mail-outline" size={17} color="#64748B" style={styles.inputPrefixIcon} />
                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    placeholder="john.doe@email.com"
                    placeholderTextColor="#94A3B8"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    editable={!isLoading}
                    style={[styles.inputBox, { color: textColor }]}
                  />
                </View>
              </View>

              {/* Password */}
              <View style={styles.fieldUnit}>
                <Text style={[styles.fieldLabel, { color: textColor }]}>Password</Text>
                <View style={styles.inputContainer}>
                  <Ionicons name="lock-closed-outline" size={17} color="#64748B" style={styles.inputPrefixIcon} />
                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Create a strong password"
                    placeholderTextColor="#94A3B8"
                    secureTextEntry={!showPassword}
                    editable={!isLoading}
                    style={[styles.inputBox, { color: textColor }]}
                  />
                  <Pressable onPress={() => setShowPassword((prev) => !prev)} hitSlop={12} style={styles.eyeBtn}>
                    <Ionicons
                      name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                      size={18}
                      color="#64748B"
                    />
                  </Pressable>
                </View>
              </View>

              {/* Confirm Password */}
              <View style={styles.fieldUnit}>
                <Text style={[styles.fieldLabel, { color: textColor }]}>Confirm password</Text>
                <View style={styles.inputContainer}>
                  <Ionicons name="shield-checkmark-outline" size={17} color="#64748B" style={styles.inputPrefixIcon} />
                  <TextInput
                    value={passwordConfirm}
                    onChangeText={setPasswordConfirm}
                    placeholder="Repeat your password"
                    placeholderTextColor="#94A3B8"
                    secureTextEntry={!showPasswordConfirm}
                    editable={!isLoading}
                    style={[styles.inputBox, { color: textColor }]}
                  />
                  <Pressable onPress={() => setShowPasswordConfirm((prev) => !prev)} hitSlop={12} style={styles.eyeBtn}>
                    <Ionicons
                      name={showPasswordConfirm ? 'eye-off-outline' : 'eye-outline'}
                      size={18}
                      color="#64748B"
                    />
                  </Pressable>
                </View>
              </View>

              {/* Terms Agreement Checkbox */}
              <Pressable onPress={() => setAgreeTerms((prev) => !prev)} style={styles.termsAgreementRow} hitSlop={6}>
                <View
                  style={[
                    styles.checkboxPill,
                    {
                      borderColor: agreeTerms ? primaryTint : '#CBD5E1',
                      backgroundColor: agreeTerms ? primaryTint : 'transparent',
                    },
                  ]}
                >
                  {agreeTerms && <Ionicons name="checkmark" size={13} color="#FFFFFF" />}
                </View>
                <Text style={[styles.termsStatement, { color: textSecondary }]}>
                  I agree to the{' '}
                  <Text style={[styles.termsAnchor, { color: primaryTint }]}>Terms & Conditions</Text>
                  {' and '}
                  <Text style={[styles.termsAnchor, { color: primaryTint }]}>Privacy Policy</Text>
                </Text>
              </Pressable>

              {/* Submit CTA */}
              <Animated.View style={[styles.submitWrapper, { transform: [{ scale: registerBtnScale }] }]}>
                <Pressable
                  onPressIn={() => createPressAnimation(registerBtnScale, 0.97).start()}
                  onPressOut={() => createPressAnimation(registerBtnScale, 1).start()}
                  onPress={validateAndRegister}
                  disabled={isLoading}
                  style={[styles.submitBtn, { backgroundColor: primaryTint }]}
                >
                  <Text style={styles.submitBtnText}>
                    {isLoading ? 'Creating account...' : 'Create account'}
                  </Text>
                  {!isLoading && <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />}
                </Pressable>
              </Animated.View>

              {/* Divider */}
              <View style={styles.orDivider}>
                <View style={styles.orLine} />
                <Text style={[styles.orText, { color: textSecondary }]}>or continue with</Text>
                <View style={styles.orLine} />
              </View>

              {/* Google Button */}
              <Animated.View style={[styles.submitWrapper, { transform: [{ scale: googleBtnScale }] }]}>
                <Pressable
                  onPressIn={() => createPressAnimation(googleBtnScale, 0.97).start()}
                  onPressOut={() => createPressAnimation(googleBtnScale, 1).start()}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    handleGoogleRegister();
                  }}
                  disabled={isLoading}
                  style={styles.googleBtn}
                >
                  <Ionicons name="logo-google" size={18} color="#EA4335" style={{ marginRight: 8 }} />
                  <Text style={[styles.googleBtnText, { color: textColor }]}>Sign up with Google</Text>
                </Pressable>
              </Animated.View>

              {/* Footer Switch */}
              <View style={styles.loginRedirectRow}>
                <Text style={[styles.loginPromptText, { color: textSecondary }]}>Already have an account?</Text>
                <Pressable onPress={() => router.back()} disabled={isLoading} hitSlop={8}>
                  <Text style={[styles.loginLinkText, { color: primaryTint }]}>Log in</Text>
                </Pressable>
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
    paddingTop: 10,
    paddingBottom: 0,
    position: "relative",
    height: 185,
    overflow: "visible",
  },
  bubbleLarge: {
    position: "absolute",
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: "#D8F3E5",
    top: -45,
    right: -35,
    opacity: 0.9,
  },

  catCornerDecorator: {
    position: "absolute",
    right: 14,
    bottom: -8,
    width: 140,
    height: 135,
    zIndex: 1,
    overflow: "hidden",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    justifyContent: "flex-end",
  },
  catCornerImg: {
    width: "100%",
    height: "100%",
  },

  navTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    zIndex: 2,
  },
  backBtnAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  backBtnText: {
    fontFamily: THEME.font.bold,
    fontSize: 14,
  },

  speechBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  speechBadgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 10,
  },

  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
    zIndex: 2,
  },
  logoPillBox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#E6F4EA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandLogoText: {
    fontFamily: THEME.font.bold,
    fontSize: 17,
    letterSpacing: -0.4,
  },

  titleWrapper: {
    marginBottom: 4,
    zIndex: 2,
    maxWidth: '70%',
  },
  titleBold: {
    fontFamily: THEME.font.bold,
    fontSize: 26,
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  subtitleRegular: {
    fontFamily: THEME.font.regular,
    fontSize: 13,
    lineHeight: 17,
  },

  cardSheet: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 36,
    zIndex: 10,
    elevation: 4,
  },
  formContainer: {
    gap: 13,
  },

  fieldUnit: {
    gap: 4,
  },
  fieldLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 48,
    backgroundColor: '#FAFAFA',
  },
  inputPrefixIcon: {
    marginRight: 8,
  },
  inputBox: {
    flex: 1,
    fontFamily: THEME.font.regular,
    fontSize: 13,
  },
  eyeBtn: {
    padding: 4,
  },

  termsAgreementRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginVertical: 2,
  },
  checkboxPill: {
    width: 18,
    height: 18,
    borderRadius: 5,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  termsStatement: {
    flex: 1,
    fontFamily: THEME.font.regular,
    fontSize: 11,
    lineHeight: 15,
  },
  termsAnchor: {
    fontFamily: THEME.font.bold,
    textDecorationLine: 'underline',
  },

  submitWrapper: {
    width: '100%',
    marginTop: 2,
  },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 50,
    borderRadius: THEME.border.pillRadius,
  },
  submitBtnText: {
    fontFamily: THEME.font.bold,
    fontSize: 14,
    color: '#FFFFFF',
  },

  orDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#EEF2F0',
  },
  orText: {
    marginHorizontal: 12,
    fontSize: 11,
    fontFamily: THEME.font.regular,
  },

  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    borderRadius: THEME.border.pillRadius,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  googleBtnText: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
  },

  loginRedirectRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    marginTop: 4,
  },
  loginPromptText: {
    fontFamily: THEME.font.regular,
    fontSize: 12,
  },
  loginLinkText: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
    textDecorationLine: 'underline',
  },
});
