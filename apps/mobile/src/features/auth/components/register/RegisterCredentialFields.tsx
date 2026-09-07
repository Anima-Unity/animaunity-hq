// apps/mobile/src/features/auth/components/register/RegisterCredentialFields.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { THEME } from '@/constants/Theme';

interface RegisterCredentialFieldsProps {
  name: string;
  setName: (value: string) => void;
  email: string;
  setEmail: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
  passwordConfirm: string;
  setPasswordConfirm: (value: string) => void;
  isLoading: boolean;
  textColor: string;
  primaryTint: string;
}

export function RegisterCredentialFields({
  name,
  setName,
  email,
  setEmail,
  password,
  setPassword,
  passwordConfirm,
  setPasswordConfirm,
  isLoading,
  textColor,
  primaryTint,
}: RegisterCredentialFieldsProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
  const [focusedField, setFocusedField] = useState<'name' | 'email' | 'password' | 'confirm' | null>(null);

  const handleTogglePassword = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setShowPassword((prev) => !prev);
  };

  const handleTogglePasswordConfirm = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setShowPasswordConfirm((prev) => !prev);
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
            <Ionicons name="person-add" size={15} color={primaryTint} />
          </View>
          <Text style={[styles.headerTitle, { color: textColor }]}>Guardian Details</Text>
        </View>
        <Text style={[styles.headerDescription, { color: textColor + 'B3' }]}>
          Please fill in your personal details to create an account in the AnimaUnity ecosystem.
        </Text>
      </View>

      {/* FIELD: FULL NAME */}
      <View style={styles.fieldGroup}>
        <Text style={[styles.label, { color: textColor }]}>Full Name</Text>
        <View
          style={[
            styles.inputBox,
            focusedField === 'name' && [styles.inputBoxFocused, { borderColor: primaryTint }],
          ]}
        >
          <Ionicons
            name="person"
            size={18}
            color={focusedField === 'name' ? primaryTint : '#94A3B8'}
            style={styles.fieldIcon}
          />
          <TextInput
            value={name}
            onChangeText={setName}
            onFocus={() => setFocusedField('name')}
            onBlur={() => setFocusedField(null)}
            placeholder="John Doe"
            placeholderTextColor="#94A3B8"
            editable={!isLoading}
            style={[styles.nativeInput, { color: textColor }]}
          />
        </View>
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
            placeholder="john.doe@email.com"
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
        <Text style={[styles.label, { color: textColor }]}>Account Password</Text>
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
            placeholder="Create a strong password"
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

      {/* FIELD: CONFIRM PASSWORD */}
      <View style={styles.fieldGroup}>
        <Text style={[styles.label, { color: textColor }]}>Confirm Password</Text>
        <View
          style={[
            styles.inputBox,
            focusedField === 'confirm' && [styles.inputBoxFocused, { borderColor: primaryTint }],
          ]}
        >
          <Ionicons
            name="shield-checkmark"
            size={18}
            color={focusedField === 'confirm' ? primaryTint : '#94A3B8'}
            style={styles.fieldIcon}
          />
          <TextInput
            value={passwordConfirm}
            onChangeText={setPasswordConfirm}
            onFocus={() => setFocusedField('confirm')}
            onBlur={() => setFocusedField(null)}
            placeholder="Repeat your secure password"
            placeholderTextColor="#94A3B8"
            secureTextEntry={!showPasswordConfirm}
            editable={!isLoading}
            style={[styles.nativeInput, { color: textColor }]}
          />
          <Pressable
            onPress={handleTogglePasswordConfirm}
            hitSlop={12}
            style={styles.eyeToggle}
          >
            <Ionicons
              name={showPasswordConfirm ? 'eye-off' : 'eye'}
              size={18}
              color={showPasswordConfirm ? primaryTint : '#94A3B8'}
            />
          </Pressable>
        </View>
      </View>

      {/* FOOTER INFO */}
      <View style={styles.securityBanner}>
        <Ionicons name="shield-checkmark" size={14} color={primaryTint} />
        <Text style={[styles.securityBannerText, { color: textColor + '99' }]}>
          Your registration details are encrypted and securely stored under strict privacy standards.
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
