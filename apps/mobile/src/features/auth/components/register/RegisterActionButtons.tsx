// apps/mobile/src/features/auth/components/register/RegisterActionButtons.tsx
import React, { useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Animated, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { THEME } from '@/constants/Theme';

interface RegisterActionButtonsProps {
  isLoading: boolean;
  textColor: string;
  textSecondary: string;
  primaryTint: string;
  validateAndRegister: () => void;
  handleGoogleRegister: () => void;
}

export function RegisterActionButtons({
  isLoading,
  textColor,
  textSecondary,
  primaryTint,
  validateAndRegister,
  handleGoogleRegister,
}: RegisterActionButtonsProps) {
  const registerBtnScale = useRef(new Animated.Value(1)).current;
  const googleBtnScale = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  const handleRegisterPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    validateAndRegister();
  };

  const handleGooglePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    handleGoogleRegister();
  };

  return (
    <View style={styles.actionContainer}>
      {/* PRIMARY REGISTER SUBMIT BUTTON */}
      <Animated.View style={[styles.submitWrapper, { transform: [{ scale: registerBtnScale }] }]}>
        <Pressable
          onPressIn={() => createPressAnimation(registerBtnScale, 0.97).start()}
          onPressOut={() => createPressAnimation(registerBtnScale, 1).start()}
          onPress={handleRegisterPress}
          disabled={isLoading}
          style={[styles.submitBtn, { backgroundColor: primaryTint }]}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <>
              <Text style={styles.submitBtnText}>Create Account</Text>
              <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
            </>
          )}
        </Pressable>
      </Animated.View>

      {/* DIVIDER */}
      <View style={styles.orDivider}>
        <View style={styles.orLine} />
        <Text style={[styles.orText, { color: textSecondary }]}>or continue with</Text>
        <View style={styles.orLine} />
      </View>

      {/* GOOGLE REGISTER BUTTON */}
      <Animated.View style={[styles.submitWrapper, { transform: [{ scale: googleBtnScale }] }]}>
        <Pressable
          onPressIn={() => createPressAnimation(googleBtnScale, 0.97).start()}
          onPressOut={() => createPressAnimation(googleBtnScale, 1).start()}
          onPress={handleGooglePress}
          disabled={isLoading}
          style={styles.googleBtn}
        >
          <Ionicons name="logo-google" size={18} color="#EA4335" style={styles.googleIcon} />
          <Text style={[styles.googleBtnText, { color: textColor }]}>Sign up with Google</Text>
        </Pressable>
      </Animated.View>

      {/* REDIRECT TO LOGIN ROUTE */}
      <View style={styles.loginRedirectRow}>
        <Text style={[styles.loginPromptText, { color: textSecondary }]}>Already have an account?</Text>
        <Pressable
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.back();
          }}
          disabled={isLoading}
          hitSlop={8}
        >
          <Text style={[styles.loginLinkText, { color: primaryTint }]}>Log in</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  actionContainer: {
    gap: 12,
    marginTop: 4,
  },
  submitWrapper: {
    width: '100%',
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
    backgroundColor: '#E2E8F0',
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
  googleIcon: {
    marginRight: 8,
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
    marginTop: 2,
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
