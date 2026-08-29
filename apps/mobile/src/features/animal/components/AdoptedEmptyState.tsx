// apps/mobile/src/features/animal/components/AdoptedEmptyState.tsx
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { ThemeColors } from '../types';

interface AdoptedEmptyStateProps {
  colors: ThemeColors;
}

export default function AdoptedEmptyState({ colors }: AdoptedEmptyStateProps) {
  const router = useRouter();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.cardBg,
          borderColor: colors.borderDefault || 'rgba(59, 130, 246, 0.12)',
        },
      ]}
    >
      {/* Glow Ambient Accent */}
      <View style={[styles.ambientGlow, { backgroundColor: colors.info || '#3B82F6' }]} />

      {/* Floating Animated Badge */}
      <View style={[styles.iconCircle, { backgroundColor: colors.subtleBgInfo || 'rgba(59, 130, 246, 0.08)' }]}>
        <Ionicons name="heart-dislike-outline" size={36} color={colors.info || '#3B82F6'} />
        <View style={[styles.microBadge, { backgroundColor: colors.cardBg, borderColor: colors.borderDefault }]}>
          <Ionicons name="search" size={10} color={colors.textSecondary} />
        </View>
      </View>

      {/* Text Copywriting */}
      <View style={styles.textContent}>
        <Text style={[styles.title, { color: colors.text }]}>Belum Ada Riwayat Adopsi</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Hewan yang Anda adopsi resmi melalui platform AnimaUnity beserta sertifikat digitalnya akan tercatat otomatis di sini.
        </Text>
      </View>

      {/* CTA Action Button */}
      <Pressable
        style={({ pressed }) => [
          styles.ctaButton,
          {
            backgroundColor: colors.info || '#3B82F6',
            opacity: pressed ? 0.88 : 1,
          },
        ]}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          router.push('/(tabs)/feed' as any); // Arahkan ke feed adopsi/komunitas
        }}
      >
        <Ionicons name="search-outline" size={16} color="#FFFFFF" />
        <Text style={styles.ctaText}>Jelajahi Program Adopsi</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 24,
    borderWidth: 1.2,
    padding: 24,
    alignItems: 'center',
    marginVertical: 16,
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 2,
  },
  ambientGlow: {
    position: 'absolute',
    top: -50,
    width: 140,
    height: 140,
    borderRadius: 70,
    opacity: 0.06,
  },
  iconCircle: {
    width: 76,
    height: 76,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    position: 'relative',
  },
  microBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContent: {
    alignItems: 'center',
    gap: 6,
    marginBottom: 20,
  },
  title: {
    fontFamily: THEME.font.bold,
    fontSize: 16.5,
    letterSpacing: -0.3,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: THEME.font.regular,
    fontSize: 12.5,
    lineHeight: 18,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: THEME.border.pillRadius,
  },
  ctaText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 13,
  },
});
