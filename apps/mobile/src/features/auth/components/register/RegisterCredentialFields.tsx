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

  return (
    <>
      <View style={styles.fieldUnit}>
        <Text style={[styles.fieldLabel, { color: textColor }]}>Full name</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="person-outline" size={17} color="#64748B" style={styles.inputPrefixIcon} />
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="John Doe"
            placeholderTextColor="#94A3B8"
            editable={!isLoading}
            style={[styles.inputBox, { color: textColor }]}
          />
        </View>
      </View>

      <View style={styles.fieldUnit}>
        <Text style={[styles.fieldLabel, { color: textColor }]}>Email address</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={17} color="#64748B" style={styles.inputPrefixIcon} />
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="john.doe@email.com"
            placeholderTextColor="#94A3B8"
            keyboardType="email-address"
            autoCapitalize="none"
            editable={!isLoading}
            style={[styles.inputBox, { color: textColor }]}
          />
        </View>
      </View>

      <View style={styles.fieldUnit}>
        <Text style={[styles.fieldLabel, { color: textColor }]}>Password</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={17} color="#64748B" style={styles.inputPrefixIcon} />
          <TextInput
            value={password}
            onChangeText={setPassword}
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
              color="#64748B"
            />
          </Pressable>
        </View>
      </View>

      <View style={styles.fieldUnit}>
        <Text style={[styles.fieldLabel, { color: textColor }]}>Confirm password</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="shield-checkmark-outline" size={17} color="#64748B" style={styles.inputPrefixIcon} />
          <TextInput
            value={passwordConfirm}
            onChangeText={setPasswordConfirm}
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
              color="#64748B"
            />
          </Pressable>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  fieldUnit: {
    gap: 4,
  },
  fieldLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 48,
    backgroundColor: '#FAFAFA',
  },
  inputPrefixIcon: {
    marginRight: 8,
  },
  inputBox: {
    flex: 1,
    fontFamily: THEME.font.regular,
    fontSize: 13,
  },
  eyeBtn: {
    padding: 4,
  },
});
