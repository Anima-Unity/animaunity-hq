import React from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';

import { GlobalAlertModal } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useLoginForm } from '../hooks/useLoginForm';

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
    isMfaRequired,
    isLoading,
    handleLogin, // <-- Nama handler sebenarnya dari hook
    handleMfaVerify,
    handleGoogleLogin,
    resetMfaState,
  } = useLoginForm();

  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const primaryTint = useThemeColor({}, 'tint');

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
                    primaryTint={primaryTint}
                  />
                )}

                <LoginActionButtons
                  isMfaRequired={isMfaRequired}
                  isLoading={isLoading}
                  textColor={textColor}
                  textSecondary={textSecondary}
                  primaryTint={primaryTint}
                  onLoginPress={handleLogin}
                  handleMfaVerify={handleMfaVerify}
                  handleGoogleLogin={handleGoogleLogin}
                  resetMfaState={resetMfaState}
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
    paddingTop: 24,
    paddingBottom: 36,
    zIndex: 10,
    elevation: 4,
  },
  formContainer: {
    gap: 14,
  },
});
