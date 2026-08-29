// file: @/features/animal/components/PetStatsCard.tsx
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { THEME } from '@/constants/Theme';
import { ThemeColors } from '@/features/animal/types';

interface PetStatsCardProps {
  totalPets: number;
  registeredPetsCount: number;
  adoptedPetsCount: number;
  colors: ThemeColors;
  cardShadow?: any;
  onPressCard?: (type: 'ALL' | 'REGISTERED' | 'ADOPTED') => void;
}

export default function PetStatsCard({
  totalPets,
  registeredPetsCount,
  adoptedPetsCount,
  colors,
  onPressCard,
}: PetStatsCardProps) {
  // Hitung rasio dinamis untuk micro-badge
  const ownRatio = totalPets > 0 ? Math.round((registeredPetsCount / totalPets) * 100) : 0;
  const adoptRatio = totalPets > 0 ? Math.round((adoptedPetsCount / totalPets) * 100) : 0;

  return (
    <View style={styles.container}>
      {/* ── 1. HERO EXPANSIVE BENTO (Total Pets + Live Pulse) ── */}
      <Pressable
        style={({ pressed }) => [
          styles.heroBento,
          {
            backgroundColor: colors.cardBg,
            borderColor: colors.borderDefault || 'rgba(16, 185, 129, 0.15)',
          },
          pressed && styles.cardPressed,
        ]}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          onPressCard?.('ALL');
        }}
      >
        {/* Glow Accent Ambient Background */}
        <View style={[styles.ambientGlow, { backgroundColor: colors.primaryTint }]} />

        {/* Floating Futuristic Watermark */}
        <Ionicons
          name="finger-print-outline"
          size={115}
          color={colors.primaryTint}
          style={styles.watermarkIcon}
        />

        {/* Top Header Row */}
        <View style={styles.heroTopRow}>
          <View style={[styles.glowBadge, { backgroundColor: colors.subtleBgPrimary }]}>
            <Ionicons name="sparkles" size={16} color={colors.primaryTint} />
          </View>
          
          <View style={[styles.liveStatusPill, { backgroundColor: colors.subtleBgSuccess || 'rgba(16, 185, 129, 0.1)' }]}>
            <View style={[styles.pulseDot, { backgroundColor: colors.success || '#10B981' }]} />
            <Text style={[styles.liveStatusText, { color: colors.success || '#10B981' }]}>
              LIVE SYNC
            </Text>
          </View>
        </View>

        {/* Center & Bottom Data */}
        <View style={styles.heroMainData}>
          <Text style={[styles.heroBigValue, { color: colors.text }]}>{totalPets}</Text>
          <View style={styles.heroBottomRow}>
            <View>
              <Text style={[styles.heroLabelText, { color: colors.text }]}>Total Ekosistem</Text>
              <Text style={[styles.heroSubText, { color: colors.textSecondary }]}>Anabul Terdata</Text>
            </View>
            <View style={[styles.actionCircle, { backgroundColor: colors.subtleBgPrimary }]}>
              <Ionicons name="arrow-forward" size={14} color={colors.primaryTint} />
            </View>
          </View>
        </View>
      </Pressable>

      {/* ── 2. STACKED MODULAR CARDS (Registered & Adopted) ── */}
      <View style={styles.stackedColumn}>
        {/* Metric 1: My Own Registered */}
        <Pressable
          style={({ pressed }) => [
            styles.miniMetricCard,
            {
              backgroundColor: colors.cardBg,
              borderColor: colors.borderDefault || 'rgba(16, 185, 129, 0.12)',
            },
            pressed && styles.cardPressed,
          ]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onPressCard?.('REGISTERED');
          }}
        >
          <View style={styles.miniCardTop}>
            <View style={[styles.miniIconCircle, { backgroundColor: colors.subtleBgPrimary }]}>
              <Ionicons name="shield-checkmark" size={14} color={colors.primaryTint} />
            </View>
            <View style={[styles.tagPill, { backgroundColor: colors.subtleBgPrimary }]}>
              <Text style={[styles.tagPillText, { color: colors.primaryTint }]}>{ownRatio}%</Text>
            </View>
          </View>
          
          <View style={styles.miniCardBottom}>
            <Text style={[styles.miniValue, { color: colors.text }]}>{registeredPetsCount}</Text>
            <Text style={[styles.miniLabel, { color: colors.textSecondary }]}>Peliharaan Saya</Text>
          </View>
        </Pressable>

        {/* Metric 2: Adopted Pets */}
        <Pressable
          style={({ pressed }) => [
            styles.miniMetricCard,
            {
              backgroundColor: colors.cardBg,
              borderColor: colors.borderDefault || 'rgba(59, 130, 246, 0.12)',
            },
            pressed && styles.cardPressed,
          ]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onPressCard?.('ADOPTED');
          }}
        >
          <View style={styles.miniCardTop}>
            <View style={[styles.miniIconCircle, { backgroundColor: colors.subtleBgInfo || 'rgba(59, 130, 246, 0.12)' }]}>
              <Ionicons name="heart" size={14} color={colors.info || '#3B82F6'} />
            </View>
            <View style={[styles.tagPill, { backgroundColor: colors.subtleBgInfo || 'rgba(59, 130, 246, 0.12)' }]}>
              <Text style={[styles.tagPillText, { color: colors.info || '#3B82F6' }]}>{adoptRatio}%</Text>
            </View>
          </View>
          
          <View style={styles.miniCardBottom}>
            <Text style={[styles.miniValue, { color: colors.text }]}>{adoptedPetsCount}</Text>
            <Text style={[styles.miniLabel, { color: colors.textSecondary }]}>Diadopsi</Text>
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: THEME.container.padding,
    marginTop: THEME.spacing.md,
    gap: 12,
  },
  cardPressed: {
    transform: [{ scale: 0.975 }],
    opacity: 0.9,
  },

  // ── HERO EXPANSIVE BENTO ──
  heroBento: {
    flex: 1.25,
    borderRadius: 24,
    borderWidth: 1.2,
    padding: 18,
    minHeight: 168,
    justifyContent: 'space-between',
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.04,
    shadowRadius: 14,
    elevation: 2,
  },
  ambientGlow: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 100,
    height: 100,
    borderRadius: 50,
    opacity: 0.08,
  },
  watermarkIcon: {
    position: 'absolute',
    bottom: -22,
    right: -20,
    opacity: 0.07,
    transform: [{ rotate: '-10deg' }],
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  glowBadge: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  liveStatusText: {
    fontFamily: THEME.font.bold,
    fontSize: 9.5,
    letterSpacing: 0.6,
  },
  heroMainData: {
    marginTop: 14,
    gap: 4,
  },
  heroBigValue: {
    fontFamily: THEME.font.bold,
    fontSize: 38,
    lineHeight: 44,
    letterSpacing: -1.2,
  },
  heroBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroLabelText: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
    letterSpacing: -0.2,
  },
  heroSubText: {
    fontFamily: THEME.font.medium,
    fontSize: 11,
  },
  actionCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ── STACKED MODULAR COLUMN ──
  stackedColumn: {
    flex: 1,
    gap: 10,
    justifyContent: 'space-between',
  },
  miniMetricCard: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1.2,
    paddingHorizontal: 14,
    paddingVertical: 12,
    justifyContent: 'space-between',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 1,
  },
  miniCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  miniIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tagPill: {
    paddingHorizontal: 6.5,
    paddingVertical: 2,
    borderRadius: 6,
  },
  tagPillText: {
    fontFamily: THEME.font.bold,
    fontSize: 10,
  },
  miniCardBottom: {
    gap: 1,
    marginTop: 6,
  },
  miniValue: {
    fontFamily: THEME.font.bold,
    fontSize: 21,
    letterSpacing: -0.5,
    lineHeight: 25,
  },
  miniLabel: {
    fontFamily: THEME.font.medium,
    fontSize: 11,
  },
});
