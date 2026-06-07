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

// ─────────────────────────────────────────────
// INTERFACES
// ─────────────────────────────────────────────
export interface ProfileImpactSectionProps extends AccessibilityProps {
  onPressSeeAll?: () => void;
  rescueCount?: number | string;
  rescueTrend?: string;
  adoptionCount?: number | string;
  adoptionTrend?: string;
  donatedCount?: number | string;
  donatedTrend?: string;
}

// ─────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────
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
  
  // Theme Hooks
  const textColor = useThemeColor({}, 'text');
  const iconMutedColor = useThemeColor({}, 'icon');
  const secondaryColor = useThemeColor({}, 'secondary');
  const borderColor = useThemeColor({}, 'border');

  // Specific Palette
  const accentColor = useThemeColor({}, 'accent');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');

  const successColor = useThemeColor({}, 'subtleTextSuccess') || useThemeColor({}, 'success');
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');

  const primaryColor = useThemeColor({}, 'subtleTextPrimary') || useThemeColor({}, 'primary');
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');

  // Stats Configuration with Icons and Trends
  const stats = useMemo(() => [
    { 
      id: 'rescues', 
      label: 'RESCUES', 
      value: rescueCount, 
      trend: rescueTrend,
      icon: 'shield-checkmark' as const,
      color: accentColor, 
      bgColor: subtleBgAccent 
    },
    { 
      id: 'adoptions', 
      label: 'ADOPTIONS', 
      value: adoptionCount, 
      trend: adoptionTrend,
      icon: 'home' as const,
      color: successColor, 
      bgColor: subtleBgSuccess 
    },
    { 
      id: 'donated', 
      label: 'DONATED', 
      value: donatedCount, 
      trend: donatedTrend,
      icon: 'wallet' as const,
      color: primaryColor, 
      bgColor: subtleBgPrimary 
    },
  ], [
    rescueCount, rescueTrend, adoptionCount, adoptionTrend, donatedCount, donatedTrend,
    accentColor, subtleBgAccent, successColor, subtleBgSuccess, primaryColor, subtleBgPrimary
  ]);

  return (
    <View style={styles.sectionWrap} {...accessibilityProps}>
      
      {/* ── HEADER SECTION ── */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleWrap}>
          <Ionicons name="analytics" size={14} color={iconMutedColor} />
          <Text style={[styles.sectionTitle, { color: iconMutedColor }]}>IMPACT_METRICS</Text>
          <View style={[styles.titleLine, { backgroundColor: iconMutedColor + '30' }]} />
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
          <Text style={[styles.sectionLink, { color: secondaryColor }]}>SEE_REPORT</Text>
          <Ionicons name="chevron-forward" size={10} color={secondaryColor} />
        </Pressable>
      </View>

      {/* ── METRICS GRID ── */}
      <View 
        style={styles.statsRow}
        accessibilityRole="summary"
      >
        {stats.map((stat) => (
          <View 
            key={stat.id} 
            style={[
              styles.statCard, 
              { 
                backgroundColor: stat.bgColor,
                borderColor: borderColor + '15', // Transparansi 15% agar subtle namun tegas
              }
            ]}
          >
            {/* Decorative Background Icon (Watermark) */}
            <Ionicons 
              name={stat.icon} 
              size={54} 
              color={stat.color} 
              style={styles.watermarkIcon} 
            />

            {/* Top Row: Icon & Trend */}
            <View style={styles.cardTopRow}>
              <View style={[styles.iconWrap, { backgroundColor: stat.color + '20' }]}>
                <Ionicons name={stat.icon} size={12} color={stat.color} />
              </View>
              <View style={[styles.trendPill, { backgroundColor: stat.color + '15' }]}>
                <Ionicons name="trending-up" size={8} color={stat.color} />
                <Text style={[styles.trendText, { color: stat.color }]}>{stat.trend}</Text>
              </View>
            </View>

            {/* Bottom Row: Value & Label */}
            <View style={styles.cardBottomRow}>
              <Text 
                style={[styles.statValue, { color: stat.color }]}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {stat.value}
              </Text>
              <Text 
                style={[styles.statLabel, { color: textColor }]}
                numberOfLines={1}
              >
                {stat.label}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

// ─────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────
const styles = StyleSheet.create({
  sectionWrap: {
    width: '100%',
    marginBottom: THEME.spacing.xl,
  },
  
  
  // Header
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing.lg, // Diubah dari md (16) ke lg (20) agar jarak ke kartu di bawahnya lebih lega
  },
  titleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8, // Diubah dari 6 ke 8 agar ikon grafik dan teks tidak terlalu berdempetan
    flex: 1,
    marginRight: THEME.spacing.md,
  },
  titleLine: {
    flex: 1,
    height: 1,
    marginLeft: 12, // Diubah dari 6 ke 12 agar garis pembatas tidak "menusuk" teks
  },
  sectionTitle: {
    fontFamily: THEME.font.monoBold,
    fontSize: 10,
    letterSpacing: 1.5,
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  sectionLink: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    letterSpacing: 1,
  },

  // Grid / Cards
  statsRow: {
    flexDirection: 'row',
    gap: THEME.spacing.sm,
  },
  statCard: {
    flex: 1,
    padding: THEME.spacing.sm,
    borderRadius: THEME.border.smallRadius,
    borderWidth: THEME.border.width, // Membawa kembali border 2px khas Brutalism
    overflow: 'hidden', // Penting agar watermark tidak keluar area
    justifyContent: 'space-between',
    minHeight: 100,
  },
  
  // Decorative Watermark
  watermarkIcon: {
    position: 'absolute',
    right: -10,
    bottom: -15,
    opacity: 0.08,
    transform: [{ rotate: '-15deg' }],
  },

  // Card Content: Top
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: THEME.spacing.sm,
  },
  iconWrap: {
    padding: 4,
    borderRadius: THEME.border.smallRadius / 2,
  },
  trendPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: THEME.border.pillRadius,
  },
  trendText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 7,
    letterSpacing: 0.5,
  },

  // Card Content: Bottom
  cardBottomRow: {
    alignItems: 'flex-start',
  },
  statValue: {
    fontFamily: THEME.font.bold,
    fontSize: 22,
    letterSpacing: -0.5,
    marginBottom: 2,
  },
  statLabel: {
    fontFamily: THEME.font.monoBold,
    fontSize: 8,
    letterSpacing: 0.8,
    opacity: 0.7,
  },
});
