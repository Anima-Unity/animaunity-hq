// apps/mobile/src/features/auth/components/login/LoginCredentialFields.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, Href } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { THEME } from '@/constants/Theme';

interface LoginCredentialFieldsProps {
  email: string;
  setEmail: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
  isLoading: boolean;
  textColor: string;
  primaryTint: string;
}

export function LoginCredentialFields({
  email,
  setEmail,
  password,
  setPassword,
  isLoading,
  textColor,
  primaryTint,
}: LoginCredentialFieldsProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<'email' | 'password' | null>(null);

  const handleTogglePassword = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setShowPassword((prev) => !prev);
  };

  const handleForgotPassword = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push('/forgot-password' as Href);
  };

  return (
    <View style={styles.formCardContainer}>
      {/* DECORATIVE AMBIENT BUBBLES */}
      <View style={[styles.bubbleLarge, { backgroundColor: primaryTint + '14' }]} pointerEvents="none" />
      <View style={[styles.bubbleSmall, { backgroundColor: primaryTint + '0A' }]} pointerEvents="none" />

      {/* HEADER SECTION */}
      <View style={styles.formHeader}>
        <View style={styles.titleRow}>
          <View style={[styles.heartIconPill, { backgroundColor: primaryTint + '18' }]}>
            <Ionicons name="key" size={15} color={primaryTint} />
          </View>
          <Text style={[styles.headerTitle, { color: textColor }]}>Account Credentials</Text>
        </View>
        <Text style={[styles.headerDescription, { color: textColor + 'B3' }]}>
          Please enter your registered email address and password to access the AnimaUnity ecosystem.
        </Text>
      </View>

      {/* FIELD: EMAIL */}
      <View style={styles.fieldGroup}>
        <Text style={[styles.label, { color: textColor }]}>Registered Email Address</Text>
        <View
          style={[
            styles.inputBox,
            focusedField === 'email' && [styles.inputBoxFocused, { borderColor: primaryTint }],
          ]}
        >
          <Ionicons
            name="mail"
            size={18}
            color={focusedField === 'email' ? primaryTint : '#94A3B8'}
            style={styles.fieldIcon}
          />
          <TextInput
            value={email}
            onChangeText={setEmail}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            placeholder="name@domain.com"
            placeholderTextColor="#94A3B8"
            keyboardType="email-address"
            autoCapitalize="none"
            editable={!isLoading}
            style={[styles.nativeInput, { color: textColor }]}
          />
        </View>
      </View>

      {/* FIELD: PASSWORD */}
      <View style={styles.fieldGroup}>
        <View style={styles.labelPasswordRow}>
          <Text style={[styles.label, { color: textColor }]}>Account Password</Text>
          <Pressable
            onPress={handleForgotPassword}
            disabled={isLoading}
            hitSlop={8}
          >
            <Text style={[styles.forgotAnchorText, { color: primaryTint }]}>Forgot password?</Text>
          </Pressable>
        </View>

        <View
          style={[
            styles.inputBox,
            focusedField === 'password' && [styles.inputBoxFocused, { borderColor: primaryTint }],
          ]}
        >
          <Ionicons
            name="lock-closed"
            size={18}
            color={focusedField === 'password' ? primaryTint : '#94A3B8'}
            style={styles.fieldIcon}
          />
          <TextInput
            value={password}
            onChangeText={setPassword}
            onFocus={() => setFocusedField('password')}
            onBlur={() => setFocusedField(null)}
            placeholder="Enter your secure password"
            placeholderTextColor="#94A3B8"
            secureTextEntry={!showPassword}
            editable={!isLoading}
            style={[styles.nativeInput, { color: textColor }]}
          />
          <Pressable
            onPress={handleTogglePassword}
            hitSlop={12}
            style={styles.eyeToggle}
          >
            <Ionicons
              name={showPassword ? 'eye-off' : 'eye'}
              size={18}
              color={showPassword ? primaryTint : '#94A3B8'}
            />
          </Pressable>
        </View>
      </View>

      {/* FOOTER INFO */}
      <View style={styles.securityBanner}>
        <Ionicons name="shield-checkmark" size={14} color={primaryTint} />
        <Text style={[styles.securityBannerText, { color: textColor + '99' }]}>
          Your login details are encrypted and securely processed under strict privacy standards.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  heartIconPill: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 15,
    letterSpacing: -0.3,
  },
  headerDescription: {
    fontFamily: THEME.font.regular,
    fontSize: 12,
    lineHeight: 17,
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
    letterSpacing: -0.1,
  },
  labelPasswordRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inputBox: {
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
  fieldIcon: {
    marginRight: 8,
  },
  nativeInput: {
    flex: 1,
    fontFamily: THEME.font.regular,
    fontSize: 13.5,
  },
  eyeToggle: {
    padding: 4,
  },
  forgotAnchorText: {
    fontFamily: THEME.font.bold,
    fontSize: 11.5,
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
