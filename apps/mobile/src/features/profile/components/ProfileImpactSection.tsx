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

  // Metrics Data Structure with Unified Icon Palette
  const stats = useMemo(
    () => [
      {
        id: 'pets',
        label: 'MY PETS',
        value: myPetsCount,
        sub: 'Registered',
        icon: 'paw-outline' as const, // Konsisten untuk identitas hewan
        color: primaryTint,
        route: '/(tabs)/my-pets',
      },
      {
        id: 'adoptions',
        label: 'ADOPTIONS',
        value: adoptionCount,
        sub: 'Completed',
        icon: 'heart-outline' as const, // Konsisten untuk adopsi/favorit
        color: successColor,
        route: '/(tabs)/my-pets',
      },
      {
        id: 'reports',
        label: 'RESCUES',
        value: rescueReportsCount,
        sub: 'Submitted',
        icon: 'shield-checkmark-outline' as const, // Konsisten dengan badge verifikasi/keamanan
        color: infoColor,
        route: '/(tabs)/my-reports',
      },
    ],
    [myPetsCount, adoptionCount, rescueReportsCount, primaryTint, successColor, infoColor]
  );

  return (
    <View style={styles.sectionWrap} {...accessibilityProps}>
      {/* ── 1. SECTION HEADER ── */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleWrap}>
          {/* Ikon Header Diselaraskan Menggunakan Ionicons 'analytics-outline' */}
          <Ionicons name="analytics-outline" size={18} color={primaryTint} />
          <Text style={[styles.sectionTitle, { color: textColor }]}>My Activity & Impact</Text>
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
            <Text style={[styles.sectionLink, { color: primaryTint }]}>Manage</Text>
            {/* Arrow icon konsisten menggunakan chevron/arrow style */}
            <Ionicons name="chevron-forward" size={14} color={primaryTint} />
          </Pressable>
        </Animated.View>
      </View>

      {/* ── 2. BENTO METRICS CARD ── */}
      <View
        style={[
          styles.statsDashboard,
          { backgroundColor: cardBg, borderColor: primaryTint + '1A' },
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
                <Ionicons name={stat.icon} size={14} color={stat.color} />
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
              <View style={[styles.columnIndicatorLine, { backgroundColor: stat.color + '20' }]}>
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
              <View style={[styles.verticalDivider, { backgroundColor: borderDefault || '#E2E8F0' }]} />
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
    paddingHorizontal: 4,
  },
  titleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 15,
    letterSpacing: -0.3,
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  sectionLink: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
  },
  statsDashboard: {
    flexDirection: 'row',
    width: '100%',
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 4,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  statColumnWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  statColumn: {
    flex: 1,
    paddingHorizontal: 12,
    gap: 3,
  },
  columnTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 8.5,
    letterSpacing: 0.5,
  },
  statValue: {
    fontFamily: THEME.font.bold,
    fontSize: 22,
    letterSpacing: -0.6,
    lineHeight: 26,
    marginTop: 1,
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
    marginTop: 6,
  },
  columnIndicatorFill: {
    height: '100%',
    borderRadius: 99,
  },
  verticalDivider: {
    width: 1,
    height: '60%',
    alignSelf: 'center',
    opacity: 0.6,
  },
});

