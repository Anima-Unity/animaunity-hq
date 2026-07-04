// features/profile/components/ProfileImpactSection.tsx
import React, { useMemo, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Pressable, 
  Animated,
  AccessibilityProps 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import * as Haptics from 'expo-haptics';

export interface ProfileImpactSectionProps extends AccessibilityProps {
  onPressSeeAll?: () => void;
  rescueCount?: number | string;
  rescueTrend?: string;
  adoptionCount?: number | string;
  adoptionTrend?: string;
  donatedCount?: number | string;
  donatedTrend?: string;
}

export function ProfileImpactSection({
  onPressSeeAll,
  rescueCount = '24',
  rescueTrend = '+12%',
  adoptionCount = '8',
  adoptionTrend = '+5%',
  donatedCount = '1.2M',
  donatedTrend = '+20%',
  ...accessibilityProps
}: ProfileImpactSectionProps) {
  
  // ===== MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware) =====
  const textColor         = useThemeColor({}, 'text');
  const textSecondary     = useThemeColor({}, 'textSecondary');
  const borderDefault     = useThemeColor({}, 'border');
  const cardBg            = useThemeColor({}, 'card');
  const primaryTint       = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  
  const accentColor       = useThemeColor({}, 'accent');       // Soft Red State
  const successColor      = useThemeColor({}, 'success');      // Calm Green
  const infoColor         = useThemeColor({}, 'info');         // Cool Blue

  // Premium Micro-interaction Animation Scale Physics
  const actionBtnScale = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  // Telemetry Matrix Core Data Configuration
  const stats = useMemo(() => [
    { 
      id: 'rescues', 
      label: 'ACTIVE_RESCUES', 
      value: rescueCount, 
      trend: rescueTrend,
      icon: 'shield-checkmark-outline' as const,
      color: accentColor, 
    },
    { 
      id: 'adoptions', 
      label: 'SUCCESSFUL_HOMES', 
      value: adoptionCount, 
      trend: adoptionTrend,
      icon: 'heart-outline' as const,
      color: successColor, 
    },
    { 
      id: 'donated', 
      label: 'RESOURCE_CONTRIB', 
      value: donatedCount, 
      trend: donatedTrend,
      icon: 'pie-chart-outline' as const,
      color: infoColor, 
    },
  ], [rescueCount, rescueTrend, adoptionCount, adoptionTrend, donatedCount, donatedTrend, accentColor, successColor, infoColor]);

  return (
    <View style={styles.sectionWrap} {...accessibilityProps}>
      
      {/* ================= HEADER SECTION (FUTURISTIC HUD ALIGNED) ================= */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleWrap}>
          <View style={[styles.pulseCore, { backgroundColor: primaryTint + '15' }]}>
            <View style={[styles.pulseDotCore, { backgroundColor: primaryTint }]} />
          </View>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Impact Telemetry</Text>
        </View>

        <Animated.View style={{ transform: [{ scale: actionBtnScale }] }}>
          <Pressable 
            onPressIn={() => createPressAnimation(actionBtnScale, 0.94).start()}
            onPressOut={() => createPressAnimation(actionBtnScale, 1).start()}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              if (onPressSeeAll) onPressSeeAll();
            }}
            hitSlop={12}
            accessibilityRole="button"
            style={styles.seeAllBtn}
          >
            <Text style={[styles.sectionLink, { color: primaryTint }]}>View Report</Text>
            <Ionicons name="arrow-forward-outline" size={12} color={primaryTint} />
          </Pressable>
        </Animated.View>
      </View>

      {/* ================= TELEMETRY DASHBOARD MATRIX GRID ================= */}
      <View style={[styles.statsDashboard, { backgroundColor: cardBg, borderColor: borderDefault }]} accessibilityRole="summary">
        {stats.map((stat, index) => (
          <View key={stat.id} style={styles.statColumnWrapper}>
            <View style={styles.statColumn}>
              
              {/* Top Vector Component Indication */}
              <View style={styles.columnTopRow}>
                <View style={styles.metaLabelGroup}>
                  <Ionicons name={stat.icon} size={12} color={primaryTint} style={styles.metaIcon} />
                  <Text style={[styles.statLabel, { color: textSecondary }]} numberOfLines={1}>
                    {stat.label}
                  </Text>
                </View>
                
                {/* Clean Vector Trend Indicator */}
                <View style={styles.trendRow}>
                  <Ionicons name="caret-up-outline" size={8} color={stat.color} />
                  <Text style={[styles.trendText, { color: stat.color }]}>{stat.trend}</Text>
                </View>
              </View>

              {/* Data Value Core Output */}
              <Text 
                style={[styles.statValue, { color: textColor }]}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {stat.value}
              </Text>

              {/* Decorative Linear Base Line */}
              <View style={[styles.columnIndicatorLine, { backgroundColor: stat.color + '40' }]}>
                <View style={[styles.columnIndicatorFill, { backgroundColor: stat.color }]} />
              </View>

            </View>

            {/* Vertical Segment Matrix Divider */}
            {index < stats.length - 1 && (
              <View style={[styles.verticalDivider, { backgroundColor: borderDefault + '30' }]} />
            )}
          </View>
        ))}
      </View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - HIGH-TECH SOFT MINIMALISM (CLEAN & FUTURISTIC)
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  sectionWrap: {
    width: '100%',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    paddingHorizontal: 2,
  },
  titleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pulseCore: {
    width: 16,
    height: 16,
    borderRadius: 8,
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
    fontSize: 14,
    letterSpacing: -0.1,
    textTransform: 'uppercase',
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  sectionLink: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
    textDecorationLine: 'underline',
  },

  // Monolithic Telemetry Dashboard Panel
  statsDashboard: {
    flexDirection: 'row',
    width: '100%',
    borderWidth: 1,
    borderRadius: THEME.border.radius - 4,
    paddingVertical: 14,
    paddingHorizontal: 4,
  },
  statColumnWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  statColumn: {
    flex: 1,
    paddingHorizontal: 12,
    gap: 4,
  },
  columnTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  metaLabelGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  metaIcon: {
    opacity: 0.7,
  },
  statLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
    letterSpacing: 0.4,
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 1.5,
  },
  trendText: {
    fontFamily: THEME.font.bold,
    fontSize: 10,
    letterSpacing: -0.1,
  },
  statValue: {
    fontFamily: THEME.font.bold,
    fontSize: 26,
    letterSpacing: -0.6,
    marginVertical: 1,
  },
  
  // Decorative Tech Vector Bars
  columnIndicatorLine: {
    height: 2,
    width: '100%',
    borderRadius: 99,
    overflow: 'hidden',
    marginTop: 2,
  },
  columnIndicatorFill: {
    height: '100%',
    width: '35%',
    borderRadius: 99,
  },
  
  // High-Tech Hairline Vertical Splitter
  verticalDivider: {
    width: 1,
    height: '70%',
    alignSelf: 'center',
  },
});
