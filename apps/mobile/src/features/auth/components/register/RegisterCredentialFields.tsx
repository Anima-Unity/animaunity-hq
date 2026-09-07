import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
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
}: RegisterCredentialFieldsProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
  const [focusedField, setFocusedField] = useState<'name' | 'email' | 'password' | 'confirm' | null>(null);

  return (
    <>
      {/* Full Name Field */}
      <View style={styles.fieldUnit}>
        <Text style={[styles.fieldLabel, { color: textColor }]}>Full name</Text>
        <View
          style={[
            styles.inputContainer,
            focusedField === 'name' && styles.focusedBorder,
          ]}
        >
          <Ionicons
            name="person-outline"
            size={17}
            color={focusedField === 'name' ? '#0F172A' : '#94A3B8'}
            style={styles.inputPrefixIcon}
          />
          <TextInput
            value={name}
            onChangeText={setName}
            onFocus={() => setFocusedField('name')}
            onBlur={() => setFocusedField(null)}
            placeholder="John Doe"
            placeholderTextColor="#94A3B8"
            editable={!isLoading}
            style={[styles.inputBox, { color: textColor }]}
          />
        </View>
      </View>

      {/* Email Address Field */}
      <View style={styles.fieldUnit}>
        <Text style={[styles.fieldLabel, { color: textColor }]}>Email address</Text>
        <View
          style={[
            styles.inputContainer,
            focusedField === 'email' && styles.focusedBorder,
          ]}
        >
          <Ionicons
            name="mail-outline"
            size={17}
            color={focusedField === 'email' ? '#0F172A' : '#94A3B8'}
            style={styles.inputPrefixIcon}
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
            style={[styles.inputBox, { color: textColor }]}
          />
        </View>
      </View>

      {/* Password Field */}
      <View style={styles.fieldUnit}>
        <Text style={[styles.fieldLabel, { color: textColor }]}>Password</Text>
        <View
          style={[
            styles.inputContainer,
            focusedField === 'password' && styles.focusedBorder,
          ]}
        >
          <Ionicons
            name="lock-closed-outline"
            size={17}
            color={focusedField === 'password' ? '#0F172A' : '#94A3B8'}
            style={styles.inputPrefixIcon}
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
            style={[styles.inputBox, { color: textColor }]}
          />
          <Pressable onPress={() => setShowPassword((prev) => !prev)} hitSlop={12} style={styles.eyeBtn}>
            <Ionicons
              name={showPassword ? 'eye-off-outline' : 'eye-outline'}
              size={18}
              color="#94A3B8"
            />
          </Pressable>
        </View>
      </View>

      {/* Confirm Password Field */}
      <View style={styles.fieldUnit}>
        <Text style={[styles.fieldLabel, { color: textColor }]}>Confirm password</Text>
        <View
          style={[
            styles.inputContainer,
            focusedField === 'confirm' && styles.focusedBorder,
          ]}
        >
          <Ionicons
            name="shield-checkmark-outline"
            size={17}
            color={focusedField === 'confirm' ? '#0F172A' : '#94A3B8'}
            style={styles.inputPrefixIcon}
          />
          <TextInput
            value={passwordConfirm}
            onChangeText={setPasswordConfirm}
            onFocus={() => setFocusedField('confirm')}
            onBlur={() => setFocusedField(null)}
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
              color="#94A3B8"
            />
          </Pressable>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  fieldUnit: {
    gap: 5,
  },
  fieldLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
    letterSpacing: -0.1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 46,
    backgroundColor: '#F8FAFC',
  },
  focusedBorder: {
    borderColor: '#0F172A',
    backgroundColor: '#FFFFFF',
  },
  inputPrefixIcon: {
    marginRight: 8,
  },
  inputBox: {
    flex: 1,
    fontFamily: THEME.font.regular,
    fontSize: 13.5,
  },
  eyeBtn: {
    padding: 4,
  },
});
