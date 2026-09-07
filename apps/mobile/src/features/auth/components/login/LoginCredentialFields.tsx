import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, Href } from 'expo-router';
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

  return (
    <>
      {/* Email Field */}
      <View style={styles.fieldGroup}>
        <Text style={[styles.label, { color: textColor }]}>Email address</Text>
        <View
          style={[
            styles.inputBox,
            focusedField === 'email' && { borderColor: primaryTint, backgroundColor: '#FFFFFF' },
          ]}
        >
          <Ionicons
            name="mail-outline"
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

      {/* Password Field */}
      <View style={styles.fieldGroup}>
        <Text style={[styles.label, { color: textColor }]}>Password</Text>
        <View
          style={[
            styles.inputBox,
            focusedField === 'password' && { borderColor: primaryTint, backgroundColor: '#FFFFFF' },
          ]}
        >
          <Ionicons
            name="lock-closed-outline"
            size={18}
            color={focusedField === 'password' ? primaryTint : '#94A3B8'}
            style={styles.fieldIcon}
          />
          <TextInput
            value={password}
            onChangeText={setPassword}
            onFocus={() => setFocusedField('password')}
            onBlur={() => setFocusedField(null)}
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
              color="#94A3B8"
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
  );
}

const styles = StyleSheet.create({
  fieldGroup: { gap: 6 },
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
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 46,
    backgroundColor: '#F8FAFC',
  },
  fieldIcon: { marginRight: 8 },
  nativeInput: {
    flex: 1,
    fontFamily: THEME.font.regular,
    fontSize: 13.5,
  },
  eyeToggle: { padding: 4 },
  forgotAnchor: { alignSelf: 'flex-end', marginTop: -2 },
  forgotAnchorText: { fontFamily: THEME.font.bold, fontSize: 12 },
});
