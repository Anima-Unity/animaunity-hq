import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Keyboard,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { GlobalAlertModal } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useLoginForm } from '../hooks/useLoginForm';
import { useAlertStore } from '@/store/useAlertStore';

import { LoginHeroSection } from './login/LoginHeroSection';
import { LoginCredentialFields } from './login/LoginCredentialFields';
import { LoginMfaFields } from './login/LoginMfaFields';
import { LoginActionButtons } from './login/LoginActionButtons';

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

  const textColor     = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const primaryTint   = useThemeColor({}, 'tint');
  const accentColor   = useThemeColor({}, 'accent');

  const showAlert = useAlertStore((state) => state.showAlert);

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
          <LoginHeroSection
            isMfaRequired={isMfaRequired}
            textColor={textColor}
            textSecondary={textSecondary}
            primaryTint={primaryTint}
          />

          <View style={styles.cardSheet}>
            <View style={styles.formContainer}>
              {!isMfaRequired ? (
                <LoginCredentialFields
                  email={email}
                  setEmail={setEmail}
                  password={password}
                  setPassword={setPassword}
                  isLoading={isLoading}
                  textColor={textColor}
                  primaryTint={primaryTint}
                />
              ) : (
                <LoginMfaFields
                  mfaCode={mfaCode}
                  setMfaCode={setMfaCode}
                  isLoading={isLoading}
                  textColor={textColor}
                  textSecondary={textSecondary}
                  primaryTint={primaryTint}
                  accentColor={accentColor}
                  handleResetMfa={handleResetMfa}
                />
              )}

              <LoginActionButtons
                isLoading={isLoading}
                isGoogleLoading={isGoogleLoading}
                isMfaRequired={isMfaRequired}
                textColor={textColor}
                textSecondary={textSecondary}
                primaryTint={primaryTint}
                accentColor={accentColor}
                validateAndLogin={validateAndLogin}
                handleGoogleLogin={handleGoogleLogin}
              />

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
  cardSheet: {
    flex: 1,
    backgroundColor: '#FFFFFF',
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
  trustBadgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    paddingHorizontal: 12,
  },
  trustBadgeLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    lineHeight: 16,
    textAlign: 'center',
    flex: 1,
  },
});
