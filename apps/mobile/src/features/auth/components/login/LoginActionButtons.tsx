// apps/mobile/src/features/auth/components/login/LoginActionButtons.tsx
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
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (isMfaRequired && handleMfaVerify) {
      handleMfaVerify();
    } else if (onLoginPress) {
      onLoginPress();
    }
  };

  return (
    <View style={styles.actionCardContainer}>
      {/* DECORATIVE AMBIENT BUBBLES */}
      <View style={[styles.bubbleLarge, { backgroundColor: primaryTint + '12' }]} pointerEvents="none" />
      <View style={[styles.bubbleSmall, { backgroundColor: primaryTint + '0A' }]} pointerEvents="none" />

      {/* PRIMARY CTA BUTTON */}
      <Animated.View style={[styles.ctaWrapper, { transform: [{ scale: loginBtnScale }] }]}>
        <Pressable
          onPressIn={() => createPressAnimation(loginBtnScale, 0.97).start()}
          onPressOut={() => createPressAnimation(loginBtnScale, 1).start()}
          onPress={handlePrimaryPress}
          disabled={isLoading}
          style={[styles.primaryCta, { backgroundColor: isMfaRequired ? accentColor : primaryTint }]}
        >
          <Text style={styles.primaryCtaText}>
            {isLoading
              ? 'Authenticating...'
              : isMfaRequired
              ? 'Verify Security Token'
              : 'Sign In to Account'}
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

      {/* MFA RESET OPTION */}
      {isMfaRequired && resetMfaState && (
        <Pressable
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            resetMfaState();
          }}
          style={styles.resetMfaBtn}
          disabled={isLoading}
        >
          <Ionicons name="arrow-back" size={14} color={textSecondary} />
          <Text style={[styles.resetMfaText, { color: textSecondary }]}>
            Return to standard login
          </Text>
        </Pressable>
      )}

      {/* SOCIAL AUTHENTICATION SECTION */}
      {!isMfaRequired && (
        <>
          <View style={styles.separatorRow}>
            <View style={styles.separatorLine} />
            <Text style={[styles.separatorLabel, { color: textSecondary }]}>
              or authenticate via
            </Text>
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
              <Ionicons name="logo-google" size={18} color="#EA4335" style={styles.googleIcon} />
              <Text style={[styles.googleCtaText, { color: textColor }]}>
                {isGoogleLoading ? 'Connecting Workspace...' : 'Continue with Google Workspace'}
              </Text>
            </Pressable>
          </Animated.View>
        </>
      )}

      {/* REGISTRATION SWITCH */}
      <View style={styles.switchAuthRow}>
        <Text style={[styles.switchAuthPrompt, { color: textSecondary }]}>
          New to AnimaUnity?
        </Text>
        <Pressable
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push('/register' as Href);
          }}
          disabled={isLoading}
          hitSlop={8}
        >
          <Text style={[styles.switchAuthLink, { color: primaryTint }]}>
            Create an account
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  actionCardContainer: {
    padding: 16,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 12,
    position: 'relative',
    overflow: 'hidden',
  },
  bubbleLarge: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    bottom: -60,
    right: -30,
  },
  bubbleSmall: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    top: -30,
    left: -20,
  },
  ctaWrapper: {
    width: '100%',
  },
  primaryCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 50,
    borderRadius: THEME.border.pillRadius,
  },
  primaryCtaText: {
    fontFamily: THEME.font.bold,
    fontSize: 14.5,
    color: '#FFFFFF',
    letterSpacing: -0.2,
  },
  resetMfaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    alignSelf: 'center',
    paddingVertical: 4,
  },
  resetMfaText: {
    fontFamily: THEME.font.regular,
    fontSize: 12.5,
  },
  separatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#EEF2F0',
  },
  separatorLabel: {
    marginHorizontal: 12,
    fontSize: 11.5,
    fontFamily: THEME.font.regular,
  },
  googleCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    borderRadius: THEME.border.pillRadius,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
  },
  googleIcon: {
    marginRight: 8,
  },
  googleCtaText: {
    fontFamily: THEME.font.bold,
    fontSize: 13.5,
    letterSpacing: -0.2,
  },
  switchAuthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingTop: 2,
  },
  switchAuthPrompt: {
    fontFamily: THEME.font.regular,
    fontSize: 12.5,
  },
  switchAuthLink: {
    fontFamily: THEME.font.bold,
    fontSize: 12.5,
  },
});
