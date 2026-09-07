import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';

interface RegisterTermsCheckboxProps {
  agreeTerms: boolean;
  setAgreeTerms: React.Dispatch<React.SetStateAction<boolean>>;
  textSecondary: string;
  primaryTint: string;
}

export function RegisterTermsCheckbox({
  agreeTerms,
  setAgreeTerms,
  textSecondary,
  primaryTint,
}: RegisterTermsCheckboxProps) {
  return (
    <Pressable onPress={() => setAgreeTerms((prev) => !prev)} style={styles.termsAgreementRow} hitSlop={6}>
      <View
        style={[
          styles.checkboxPill,
          {
            borderColor: agreeTerms ? primaryTint : '#CBD5E1',
            backgroundColor: agreeTerms ? primaryTint : 'transparent',
          },
        ]}
      >
        {agreeTerms && <Ionicons name="checkmark" size={13} color="#FFFFFF" />}
      </View>
      <Text style={[styles.termsStatement, { color: textSecondary }]}>
        I agree to the{' '}
        <Text style={[styles.termsAnchor, { color: primaryTint }]}>Terms & Conditions</Text>
        {' and '}
        <Text style={[styles.termsAnchor, { color: primaryTint }]}>Privacy Policy</Text>
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  termsAgreementRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginVertical: 2,
  },
  checkboxPill: {
    width: 18,
    height: 18,
    borderRadius: 5,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  termsStatement: {
    flex: 1,
    fontFamily: THEME.font.regular,
    fontSize: 11,
    lineHeight: 15,
  },
  termsAnchor: {
    fontFamily: THEME.font.bold,
    textDecorationLine: 'underline',
  },
});
