// apps/mobile/src/features/auth/components/RegisterForm.tsx
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import * as Haptics from 'expo-haptics';

import { GlobalAlertModal } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useRegisterForm } from '../hooks/useRegisterForm';
import { useAlertStore } from '@/store/useAlertStore';

import { RegisterHeroSection } from './register/RegisterHeroSection';
import { RegisterCredentialFields } from './register/RegisterCredentialFields';
import { RegisterTermsCheckbox } from './register/RegisterTermsCheckbox';
import { RegisterActionButtons } from './register/RegisterActionButtons';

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

  const [agreeTerms, setAgreeTerms] = useState(true);

  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const primaryTint = useThemeColor({}, 'tint');

  const showAlert = useAlertStore((state) => state.showAlert);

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
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            bounces={false}
          >
            <RegisterHeroSection
              textColor={textColor}
              textSecondary={textSecondary}
              primaryTint={primaryTint}
            />

            <View style={styles.cardSheet}>
              <View style={styles.formContainer}>
                <RegisterCredentialFields
                  name={name}
                  setName={setName}
                  email={email}
                  setEmail={setEmail}
                  password={password}
                  setPassword={setPassword}
                  passwordConfirm={passwordConfirm}
                  setPasswordConfirm={setPasswordConfirm}
                  isLoading={isLoading}
                  textColor={textColor}
                  primaryTint={primaryTint}
                />

                <RegisterTermsCheckbox
                  agreeTerms={agreeTerms}
                  setAgreeTerms={setAgreeTerms}
                  textSecondary={textSecondary}
                  primaryTint={primaryTint}
                  isLoading={isLoading}
                />

                <RegisterActionButtons
                  isLoading={isLoading}
                  textColor={textColor}
                  textSecondary={textSecondary}
                  primaryTint={primaryTint}
                  validateAndRegister={validateAndRegister}
                  handleGoogleRegister={handleGoogleRegister}
                />
              </View>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    flexGrow: 1,
  },
  cardSheet: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 36,
    zIndex: 10,
    elevation: 4,
  },
  formContainer: {
    gap: 16,
  },
});
