// features/profile/components/ProfileImpactSection.tsx
import React, { useMemo } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Pressable, 
  AccessibilityProps 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

// ─────────────────────────────────────────────────────────────────────────────
// INTERFACES
// ─────────────────────────────────────────────────────────────────────────────
export interface ProfileImpactSectionProps extends AccessibilityProps {
  onPressSeeAll?: () => void;
  rescueCount?: number | string;
  rescueTrend?: string;
  adoptionCount?: number | string;
  adoptionTrend?: string;
  donatedCount?: number | string;
  donatedTrend?: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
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
  
  // MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware)
  const textColor         = useThemeColor({}, 'text');
  const textSecondary     = useThemeColor({}, 'textSecondary');
  const borderDefault     = useThemeColor({}, 'border');
  const primaryTint       = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  
  const accentColor       = useThemeColor({}, 'accent');       // Soft Red State
  const successColor      = useThemeColor({}, 'success');      // Calm Green
  const infoColor         = useThemeColor({}, 'info');         // Cool Blue

  // Subtle Background Context Tokens
  const subtleBgPrimary   = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgAccent    = useThemeColor({}, 'subtleBgAccent');
  const subtleBgSuccess   = useThemeColor({}, 'subtleBgSuccess');

  // Stats Matrix Configuration with Sleek Outlined Icons
  const stats = useMemo(() => [
    { 
      id: 'rescues', 
      label: 'Rescues', 
      value: rescueCount, 
      trend: rescueTrend,
      icon: 'shield-checkmark-outline' as const,
      color: accentColor, 
      bgColor: subtleBgAccent 
    },
    { 
      id: 'adoptions', 
      label: 'Adoptions', 
      value: adoptionCount, 
      trend: adoptionTrend,
      icon: 'home-outline' as const,
      color: successColor, 
      bgColor: subtleBgSuccess 
    },
    { 
      id: 'donated', 
      label: 'Donated', 
      value: donatedCount, 
      trend: donatedTrend,
      icon: 'wallet-outline' as const,
      color: infoColor, 
      bgColor: subtleBgPrimary 
    },
  ], [
    rescueCount, rescueTrend, adoptionCount, adoptionTrend, donatedCount, donatedTrend,
    accentColor, subtleBgAccent, successColor, subtleBgSuccess, infoColor, subtleBgPrimary
  ]);

  return (
    <View style={styles.sectionWrap} {...accessibilityProps}>
      
      {/* ================= HEADER SECTION (CLEAN MINIMALIST) ================= */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleWrap}>
          <Ionicons name="analytics-outline" size={16} color={primaryTint} style={styles.headerIcon} />
          <Text style={[styles.sectionTitle, { color: textColor }]}>Impact Metrics</Text>
          <View style={[styles.titleLine, { backgroundColor: borderDefault, opacity: 0.3 }]} />
        </View>

        <Pressable 
          onPress={onPressSeeAll}
          hitSlop={12}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.seeAllBtn,
            pressed && { opacity: 0.5 } 
          ]}
        >
          <Text style={[styles.sectionLink, { color: primaryTint }]}>View Report</Text>
          <Ionicons name="chevron-forward-outline" size={12} color={primaryTint} />
        </Pressable>
      </View>

      {/* ================= METRICS FLUID GRID ROW ================= */}
      <View style={styles.statsRow} accessibilityRole="summary">
        {stats.map((stat) => (
          <View 
            key={stat.id} 
            style={[
              styles.statCard, 
              { 
                backgroundColor: stat.bgColor,
                borderColor: borderDefault,
              }
            ]}
          >
            {/* Top Row: Micro Icon & Clean Trend Pill */}
            <View style={styles.cardTopRow}>
              <View style={[styles.iconWrap, { backgroundColor: stat.color + '15' }]}>
                <Ionicons name={stat.icon} size={14} color={stat.color} />
              </View>
              <View style={[styles.trendPill, { backgroundColor: stat.color + '10' }]}>
                <Ionicons name="trending-up-outline" size={10} color={stat.color} />
                <Text style={[styles.trendText, { color: stat.color }]}>{stat.trend}</Text>
              </View>
            </View>

            {/* Bottom Row: Large Value & Clear Label */}
            <View style={styles.cardBottomRow}>
              <Text 
                style={[styles.statValue, { color: textColor }]}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {stat.value}
              </Text>
              <Text style={[styles.statLabel, { color: textSecondary }]} numberOfLines={1}>
                {stat.label}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - RE-DESIGNED FOR PREMIUM SOFT MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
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
    flex: 1,
    marginRight: 16,
  },
  headerIcon: {
    marginRight: 6,
  },
  titleLine: {
    flex: 1,
    height: 1,
    marginLeft: 12,
  },
  sectionTitle: {
    fontFamily: THEME.font.bold, // Menyingkirkan tipe font terminal monospaced kaku
    fontSize: 16,
    letterSpacing: -0.3,
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  sectionLink: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
    textDecorationLine: 'underline',
  },

  // Grid / Cards
  statsRow: {
    flexDirection: 'row',
    gap: 10, // Jarak sela antar kartu metrik yang proporsional
  },
  statCard: {
    flex: 1,
    padding: 12,
    borderRadius: THEME.border.smallRadius,
    borderWidth: 1, // Ketebalan border dikunci halus 1px hairline standar premium
    justifyContent: 'space-between',
    minHeight: 106,
  },

  // Card Content Layout Matrix
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconWrap: {
    width: 24,
    height: 24,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  trendPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 99, // Sudut lencana bulat kapsul penuh
  },
  trendText: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
  },

  cardBottomRow: {
    alignItems: 'flex-start',
    gap: 1,
  },
  statValue: {
    fontFamily: THEME.font.bold,
    fontSize: 24,
    letterSpacing: -0.4,
  },
  statLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
    opacity: 0.8,
  },
});
