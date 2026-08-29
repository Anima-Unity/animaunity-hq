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
      <View style={styles.sectionHeader}>
        <View style={styles.titleRow}>
          <Ionicons name="options-outline" size={16} color={primaryTint} />
          <Text style={[styles.sectionTitle, { color: textColor }]}>Aktivitas & Keamanan</Text>
        </View>
      </View>

      <View style={[styles.menuContainer, { backgroundColor: cardBg, borderColor: borderDefault || 'rgba(0,0,0,0.06)' }]}>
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
            <Text style={[styles.menuTitle, { color: textColor }]}>Autentikasi Dua Faktor (2FA)</Text>
            <Text style={[styles.menuSub, { color: mfaEnabled ? successColor : textSecondary }]}>
              {mfaEnabled ? 'Aktif • Lapisan keamanan ganda terlindungi' : 'Ketuk untuk mengaktifkan proteksi OTP'}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={14} color={textSecondary} />
        </Pressable>

        <View style={[styles.menuDivider, { backgroundColor: borderDefault || 'rgba(0,0,0,0.05)' }]} />

        {/* 2. RIWAYAT PASPOR SAYA */}
        <Pressable
          style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
          onPress={() => {
            Haptics.selectionAsync();
            router.push('/(tabs)/my-pets');
          }}
        >
          <View style={[styles.menuIconBox, { backgroundColor: subtleBgPrimary }]}>
            <Ionicons name="finger-print-outline" size={16} color={primaryTint} />
          </View>
          <View style={styles.menuTextWrap}>
            <Text style={[styles.menuTitle, { color: textColor }]}>Paspor & Rekam Medis Anabul</Text>
            <Text style={[styles.menuSub, { color: textSecondary }]}>Kelola identitas digital dan riwayat vaksin</Text>
          </View>
          <Ionicons name="chevron-forward" size={14} color={textSecondary} />
        </Pressable>

        <View style={[styles.menuDivider, { backgroundColor: borderDefault || 'rgba(0,0,0,0.05)' }]} />

        {/* 3. RIWAYAT LAPORAN RESCUE */}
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
            <Text style={[styles.menuTitle, { color: textColor }]}>Laporan Penyelamatan Hewan</Text>
            <Text style={[styles.menuSub, { color: textSecondary }]}>Pantau status laporan darurat dan insiden</Text>
          </View>
          <Ionicons name="chevron-forward" size={14} color={textSecondary} />
        </Pressable>

        <View style={[styles.menuDivider, { backgroundColor: borderDefault || 'rgba(0,0,0,0.05)' }]} />

        {/* 4. ARTIKEL & PANDUAN PERAWATAN */}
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
            <Text style={[styles.menuTitle, { color: textColor }]}>Edukasi & Pedoman Adopsi</Text>
            <Text style={[styles.menuSub, { color: textSecondary }]}>Tips perawatan hewan dan ketentuan resmi</Text>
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
    marginBottom: 10,
    paddingHorizontal: 2,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 14.5,
    letterSpacing: -0.2,
  },
  menuContainer: {
    borderRadius: 22,
    borderWidth: 1.2,
    padding: 6,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 11,
    gap: 12,
    borderRadius: 14,
  },
  menuItemPressed: {
    backgroundColor: 'rgba(156, 163, 175, 0.08)',
  },
  menuIconBox: {
    width: 34,
    height: 34,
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
  },
});
