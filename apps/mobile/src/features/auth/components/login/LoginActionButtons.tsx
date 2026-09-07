import React, { useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, Href } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { THEME } from '@/constants/Theme';

interface LoginActionButtonsProps {
  isLoading: boolean;
  isGoogleLoading?: boolean;
  isMfaRequired: boolean;
  textColor: string;
  textSecondary: string;
  primaryTint: string;
  accentColor?: string;
  onLoginPress: () => void;
  handleMfaVerify?: () => void;
  handleGoogleLogin: () => void;
  resetMfaState?: () => void;
}

export function LoginActionButtons({
  isLoading,
  isGoogleLoading = false,
  isMfaRequired,
  textColor,
  textSecondary,
  primaryTint,
  accentColor = '#0F172A',
  onLoginPress,
  handleMfaVerify,
  handleGoogleLogin,
  resetMfaState,
}: LoginActionButtonsProps) {
  const loginBtnScale = useRef(new Animated.Value(1)).current;
  const googleBtnScale = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  const handlePrimaryPress = () => {
    if (isMfaRequired && handleMfaVerify) {
      handleMfaVerify();
    } else if (onLoginPress) {
      onLoginPress();
    }
  };

  return (
    <>
      <Animated.View style={[styles.ctaWrapper, { transform: [{ scale: loginBtnScale }] }]}>
        <Pressable
          onPressIn={() => createPressAnimation(loginBtnScale, 0.97).start()}
          onPressOut={() => createPressAnimation(loginBtnScale, 1).start()}
          onPress={handlePrimaryPress}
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

      {isMfaRequired && resetMfaState && (
        <Pressable onPress={resetMfaState} style={styles.resetMfaBtn} disabled={isLoading}>
          <Text style={[styles.resetMfaText, { color: textSecondary }]}>← Back to login</Text>
        </Pressable>
      )}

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

      <View style={styles.switchAuthRow}>
        <Text style={[styles.switchAuthPrompt, { color: textSecondary }]}>Don't have an account?</Text>
        <Pressable onPress={() => router.push('/register' as Href)} disabled={isLoading} hitSlop={8}>
          <Text style={[styles.switchAuthLink, { color: primaryTint }]}>Sign up</Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  ctaWrapper: { width: '100%', marginTop: 4 },
  primaryCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 52,
    borderRadius: THEME.border.pillRadius,
  },
  primaryCtaText: { fontFamily: THEME.font.bold, fontSize: 15, color: '#FFFFFF' },
  resetMfaBtn: { alignSelf: 'center', marginTop: 8, padding: 4 },
  resetMfaText: { fontFamily: THEME.font.regular, fontSize: 13 },
  separatorRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 4 },
  separatorLine: { flex: 1, height: 1, backgroundColor: '#EEF2F0' },
  separatorLabel: { marginHorizontal: 12, fontSize: 12, fontFamily: THEME.font.regular },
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
  googleCtaText: { fontFamily: THEME.font.bold, fontSize: 14 },
  switchAuthRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, marginTop: 6 },
  switchAuthPrompt: { fontFamily: THEME.font.regular, fontSize: 13 },
  switchAuthLink: { fontFamily: THEME.font.bold, fontSize: 13, textDecorationLine: 'underline' },
});
