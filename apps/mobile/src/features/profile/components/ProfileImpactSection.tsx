// apps/mobile/src/features/profile/components/ProfileImpactSection.tsx
import React, { useMemo, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
  AccessibilityProps,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

export interface ProfileImpactSectionProps extends AccessibilityProps {
  onPressSeeAll?: () => void;
  myPetsCount?: number;
  adoptionCount?: number;
  rescueReportsCount?: number;
}

export function ProfileImpactSection({
  onPressSeeAll,
  myPetsCount = 0,
  adoptionCount = 0,
  rescueReportsCount = 0,
  ...accessibilityProps
}: ProfileImpactSectionProps) {
  const router = useRouter();

  // Theme Colors
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const cardBg = useThemeColor({}, 'card');
  const primaryTint = useThemeColor({}, 'tint');

  const accentColor = useThemeColor({}, 'accent');
  const successColor = useThemeColor({}, 'success');
  const infoColor = useThemeColor({}, 'info');

  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');

  // Animation Scale
  const actionBtnScale = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  // Telemetry Matrix dari Data Nyata Modul
  const stats = useMemo(
    () => [
      {
        id: 'pets',
        label: 'PASPOR HEWAN',
        value: myPetsCount,
        sub: 'Terdaftar',
        icon: 'paw-outline' as const,
        color: primaryTint,
        route: '/(tabs)/my-pets',
      },
      {
        id: 'adoptions',
        label: 'TEMAN ADOPSI',
        value: adoptionCount,
        sub: 'Berhasil',
        icon: 'heart-outline' as const,
        color: successColor,
        route: '/(tabs)/my-pets',
      },
      {
        id: 'reports',
        label: 'LAPORAN RESCUE',
        value: rescueReportsCount,
        sub: 'Terkirim',
        icon: 'shield-checkmark-outline' as const,
        color: infoColor,
        route: '/(tabs)/my-reports',
      },
    ],
    [myPetsCount, adoptionCount, rescueReportsCount, primaryTint, successColor, infoColor]
  );

  return (
    <View style={styles.sectionWrap} {...accessibilityProps}>
      {/* ── HEADER ── */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleWrap}>
          <View style={[styles.pulseCore, { backgroundColor: subtleBgPrimary }]}>
            <View style={[styles.pulseDotCore, { backgroundColor: primaryTint }]} />
          </View>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Impact & Telemetry</Text>
        </View>

        <Animated.View style={{ transform: [{ scale: actionBtnScale }] }}>
          <Pressable
            onPressIn={() => createPressAnimation(actionBtnScale, 0.94).start()}
            onPressOut={() => createPressAnimation(actionBtnScale, 1).start()}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              if (onPressSeeAll) {
                onPressSeeAll();
              } else {
                router.push('/(tabs)/my-pets');
              }
            }}
            hitSlop={12}
            accessibilityRole="button"
            style={styles.seeAllBtn}
          >
            <Text style={[styles.sectionLink, { color: primaryTint }]}>Kelola Modul</Text>
            <Ionicons name="arrow-forward-outline" size={12} color={primaryTint} />
          </Pressable>
        </Animated.View>
      </View>

      {/* ── BENTO 3-COLUMN METRICS ── */}
      <View
        style={[
          styles.statsDashboard,
          { backgroundColor: cardBg, borderColor: borderDefault || 'rgba(0,0,0,0.06)' },
        ]}
        accessibilityRole="summary"
      >
        {stats.map((stat, index) => (
          <Pressable
            key={stat.id}
            style={({ pressed }) => [
              styles.statColumnWrapper,
              pressed && { opacity: 0.82 },
            ]}
            onPress={() => {
              Haptics.selectionAsync();
              router.push(stat.route as any);
            }}
          >
            <View style={styles.statColumn}>
              <View style={styles.columnTopRow}>
                <Ionicons name={stat.icon} size={13} color={stat.color} />
                <Text style={[styles.statLabel, { color: textSecondary }]} numberOfLines={1}>
                  {stat.label}
                </Text>
              </View>

              <Text style={[styles.statValue, { color: textColor }]} numberOfLines={1}>
                {stat.value}
              </Text>

              <Text style={[styles.statSubText, { color: textSecondary }]}>
                {stat.sub}
              </Text>

              {/* Progress Indicator Bar */}
              <View style={[styles.columnIndicatorLine, { backgroundColor: stat.color + '25' }]}>
                <View
                  style={[
                    styles.columnIndicatorFill,
                    {
                      backgroundColor: stat.color,
                      width: stat.value > 0 ? '100%' : '15%',
                    },
                  ]}
                />
              </View>
            </View>

            {index < stats.length - 1 && (
              <View style={[styles.verticalDivider, { backgroundColor: borderDefault || 'rgba(0,0,0,0.06)' }]} />
            )}
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionWrap: {
    width: '100%',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 2,
  },
  titleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pulseCore: {
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pulseDotCore: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  sectionTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 14.5,
    letterSpacing: -0.2,
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  sectionLink: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
  },
  statsDashboard: {
    flexDirection: 'row',
    width: '100%',
    borderWidth: 1.2,
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 4,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 1,
  },
  statColumnWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  statColumn: {
    flex: 1,
    paddingHorizontal: 10,
    gap: 2,
  },
  columnTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 8.5,
    letterSpacing: 0.3,
  },
  statValue: {
    fontFamily: THEME.font.bold,
    fontSize: 24,
    letterSpacing: -0.8,
    lineHeight: 28,
  },
  statSubText: {
    fontFamily: THEME.font.medium,
    fontSize: 10.5,
  },
  columnIndicatorLine: {
    height: 3,
    width: '100%',
    borderRadius: 99,
    overflow: 'hidden',
    marginTop: 4,
  },
  columnIndicatorFill: {
    height: '100%',
    borderRadius: 99,
  },
  verticalDivider: {
    width: 1,
    height: '65%',
    alignSelf: 'center',
  },
});
