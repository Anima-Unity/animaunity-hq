import React from 'react';
import { View, Text, StyleSheet, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, Href } from 'expo-router';
import { THEME } from '@/constants/Theme';

interface LoginMfaFieldsProps {
  mfaCode: string;
  setMfaCode: (value: string) => void;
  isLoading: boolean;
  textColor: string;
  textSecondary: string;
  primaryTint: string;
  accentColor: string;
  handleResetMfa: () => void;
}

export function LoginMfaFields({
  mfaCode,
  setMfaCode,
  isLoading,
  textColor,
  textSecondary,
  primaryTint,
  accentColor,
  handleResetMfa,
}: LoginMfaFieldsProps) {
  return (
    <>
      <View style={styles.fieldGroup}>
        <Text style={[styles.label, { color: textColor }]}>Security Verification Code</Text>
        <View style={styles.inputBox}>
          <Ionicons name="shield-checkmark-outline" size={18} color={primaryTint} style={styles.fieldIcon} />
          <TextInput
            value={mfaCode}
            onChangeText={setMfaCode}
            placeholder="000 000"
            placeholderTextColor="#94A3B8"
            keyboardType="number-pad"
            autoCapitalize="none"
            maxLength={6}
            editable={!isLoading}
            style={[styles.nativeInput, { color: textColor, letterSpacing: 4, fontWeight: '700' }]}
          />
        </View>
      </View>

      <View style={styles.mfaOptionsRow}>
        <Pressable onPress={handleResetMfa} disabled={isLoading} style={styles.mfaBackAction}>
          <Ionicons name="arrow-back-outline" size={14} color={accentColor} />
          <Text style={[styles.mfaBackActionText, { color: accentColor }]}>Cancel</Text>
        </Pressable>

        <Pressable onPress={() => router.push('/mfa-recovery' as Href)} disabled={isLoading}>
          <Text style={[styles.mfaBypassText, { color: textSecondary }]}>Emergency Bypass</Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  fieldGroup: { gap: 6 },
  label: { fontFamily: THEME.font.bold, fontSize: 13 },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
    backgroundColor: '#FAFAFA',
  },
  fieldIcon: { marginRight: 10 },
  nativeInput: { flex: 1, fontFamily: THEME.font.regular, fontSize: 14 },
  mfaOptionsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  mfaBackAction: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  mfaBackActionText: { fontFamily: THEME.font.bold, fontSize: 13 },
  mfaBypassText: { fontFamily: THEME.font.bold, fontSize: 13, textDecorationLine: 'underline' },
});
