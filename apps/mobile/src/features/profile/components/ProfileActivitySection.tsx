// apps/mobile/src/features/profile/components/ProfileActivitySection.tsx
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

interface ProfileActivitySectionProps {
  mfaEnabled: boolean;
  onMfaPress: () => void;
}

export function ProfileActivitySection({ mfaEnabled, onMfaPress }: ProfileActivitySectionProps) {
  const router = useRouter();

  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const cardBg = useThemeColor({}, 'card');
  const borderDefault = useThemeColor({}, 'border');

  const primaryTint = useThemeColor({}, 'tint');
  const successColor = useThemeColor({}, 'success');
  const infoColor = useThemeColor({}, 'info');
  const accentColor = useThemeColor({}, 'accent');

  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgInfo = useThemeColor({}, 'subtleBgInfo');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');

  return (
    <View style={styles.sectionWrap}>
      {/* ── 1. SECTION HEADER ── */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleRow}>
          <Ionicons name="shield-checkmark-outline" size={18} color={primaryTint} />
          <Text style={[styles.sectionTitle, { color: textColor }]}>Security & Management</Text>
        </View>
      </View>

      {/* ── 2. MENU CONTAINER ── */}
      <View style={[styles.menuContainer, { backgroundColor: cardBg, borderColor: primaryTint + '1A' }]}>
        {/* 1. 2FA SECURITY */}
        <Pressable
          style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onMfaPress();
          }}
        >
          <View style={[styles.menuIconBox, { backgroundColor: mfaEnabled ? subtleBgSuccess : subtleBgPrimary }]}>
            <Ionicons
              name={mfaEnabled ? 'shield-checkmark' : 'shield-outline'}
              size={16}
              color={mfaEnabled ? successColor : primaryTint}
            />
          </View>
          <View style={styles.menuTextWrap}>
            <Text style={[styles.menuTitle, { color: textColor }]}>Two-Factor Authentication (2FA)</Text>
            <Text style={[styles.menuSub, { color: mfaEnabled ? successColor : textSecondary }]}>
              {mfaEnabled ? 'Enabled • Extra layer of account protection' : 'Tap to enable secure OTP verification'}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={14} color={textSecondary} />
        </Pressable>

        <View style={[styles.menuDivider, { backgroundColor: borderDefault || '#E2E8F0' }]} />

        {/* 2. PASSPORT & MEDICAL RECORDS */}
        <Pressable
          style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
          onPress={() => {
            Haptics.selectionAsync();
            router.push('/(tabs)/my-pets');
          }}
        >
          <View style={[styles.menuIconBox, { backgroundColor: subtleBgPrimary }]}>
            <Ionicons name="paw-outline" size={16} color={primaryTint} />
          </View>
          <View style={styles.menuTextWrap}>
            <Text style={[styles.menuTitle, { color: textColor }]}>Pet Passports & Health</Text>
            <Text style={[styles.menuSub, { color: textSecondary }]}>Manage digital profiles and medical logs</Text>
          </View>
          <Ionicons name="chevron-forward" size={14} color={textSecondary} />
        </Pressable>

        <View style={[styles.menuDivider, { backgroundColor: borderDefault || '#E2E8F0' }]} />

        {/* 3. RESCUE REPORTS */}
        <Pressable
          style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
          onPress={() => {
            Haptics.selectionAsync();
            router.push('/(tabs)/my-reports');
          }}
        >
          <View style={[styles.menuIconBox, { backgroundColor: subtleBgInfo }]}>
            <Ionicons name="document-text-outline" size={16} color={infoColor} />
          </View>
          <View style={styles.menuTextWrap}>
            <Text style={[styles.menuTitle, { color: textColor }]}>Rescue Reports</Text>
            <Text style={[styles.menuSub, { color: textSecondary }]}>Track active emergency alerts and status</Text>
          </View>
          <Ionicons name="chevron-forward" size={14} color={textSecondary} />
        </Pressable>

        <View style={[styles.menuDivider, { backgroundColor: borderDefault || '#E2E8F0' }]} />

        {/* 4. ARTICLES & GUIDES */}
        <Pressable
          style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
          onPress={() => {
            Haptics.selectionAsync();
            router.push('/articles' as any);
          }}
        >
          <View style={[styles.menuIconBox, { backgroundColor: subtleBgAccent }]}>
            <Ionicons name="book-outline" size={16} color={accentColor} />
          </View>
          <View style={styles.menuTextWrap}>
            <Text style={[styles.menuTitle, { color: textColor }]}>Care Guides & Education</Text>
            <Text style={[styles.menuSub, { color: textSecondary }]}>Adoption handbook and pet welfare tips</Text>
          </View>
          <Ionicons name="chevron-forward" size={14} color={textSecondary} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionWrap: {
    width: '100%',
  },
  sectionHeader: {
    marginBottom: 12,
    marginTop: 6,
    paddingHorizontal: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 15,
    letterSpacing: -0.3,
  },
  menuContainer: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 6,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 12,
    borderRadius: 14,
  },
  menuItemPressed: {
    backgroundColor: 'rgba(156, 163, 175, 0.08)',
  },
  menuIconBox: {
    width: 36,
    height: 36,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuTextWrap: {
    flex: 1,
    gap: 2,
  },
  menuTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 13.5,
    letterSpacing: -0.1,
  },
  menuSub: {
    fontFamily: THEME.font.medium,
    fontSize: 11,
  },
  menuDivider: {
    height: StyleSheet.hairlineWidth,
    marginHorizontal: 12,
    opacity: 0.6,
  },
});
