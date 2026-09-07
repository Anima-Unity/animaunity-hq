// apps/mobile/src/features/auth/components/register/RegisterTermsCheckbox.tsx
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, Href } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { THEME } from '@/constants/Theme';

interface RegisterTermsCheckboxProps {
  agreeTerms: boolean;
  setAgreeTerms: React.Dispatch<React.SetStateAction<boolean>>;
  textSecondary: string;
  primaryTint: string;
  isLoading?: boolean;
}

export function RegisterTermsCheckbox({
  agreeTerms,
  setAgreeTerms,
  textSecondary,
  primaryTint,
  isLoading = false,
}: RegisterTermsCheckboxProps) {
  const handleToggleTerms = () => {
    if (isLoading) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setAgreeTerms((prev) => !prev);
  };

  const handleOpenTerms = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push('/terms' as Href);
  };

  const handleOpenPrivacy = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push('/privacy' as Href);
  };

  return (
    <View style={styles.termsAgreementRow}>
      {/* CHECKBOX TOUCH TARGET */}
      <Pressable
        onPress={handleToggleTerms}
        disabled={isLoading}
        hitSlop={8}
        style={styles.checkboxTouchable}
      >
        <View
          style={[
            styles.checkboxPill,
            {
              borderColor: agreeTerms ? primaryTint : '#CBD5E1',
              backgroundColor: agreeTerms ? primaryTint : '#F8FAFC',
            },
          ]}
        >
          {agreeTerms && <Ionicons name="checkmark-bold" size={12} color="#FFFFFF" />}
        </View>
      </Pressable>

      {/* TERMS TYPOGRAPHY & LINKS */}
      <Text style={[styles.termsStatement, { color: textSecondary }]}>
        I agree to the{' '}
        <Text onPress={handleOpenTerms} style={[styles.termsAnchor, { color: primaryTint }]}>
          Terms & Conditions
        </Text>
        {' and '}
        <Text onPress={handleOpenPrivacy} style={[styles.termsAnchor, { color: primaryTint }]}>
          Privacy Policy
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  termsAgreementRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginVertical: 4,
    paddingHorizontal: 2,
  },
  checkboxTouchable: {
    paddingTop: 1,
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
    fontSize: 11.5,
    lineHeight: 16,
  },
  termsAnchor: {
    fontFamily: THEME.font.bold,
    textDecorationLine: 'underline',
  },
});
