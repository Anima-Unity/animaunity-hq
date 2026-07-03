// features/home/components/StatsRow.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard'; // Menggunakan Clean Card adaptif kita
import { useThemeColor } from '@/hooks/useThemeColor';

export function StatsRow() {
  // 1. DEKLARASI SEMUA HOOKS DI LEVEL TERATAS (TOP-LEVEL HOOKS)
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  const paperBg             = useThemeColor({}, 'background');
  
  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  const accentColor         = useThemeColor({}, 'accent');       // Soft Red State
  const successColor        = useThemeColor({}, 'success');      // Calm Green

  // Relokasi & pengumpulan seluruh token mikro pembantu demi mematuhi Rules of Hooks
  const subtleBgSecondary   = useThemeColor({}, 'subtleBgSecondary');
  const subtleBgSuccess     = useThemeColor({}, 'subtleBgSuccess');
  const subtleTextSuccess   = useThemeColor({}, 'subtleTextSuccess');
  const subtleBgInfo        = useThemeColor({}, 'subtleBgInfo');
  const subtleTextInfo       = useThemeColor({}, 'subtleTextInfo');

  return (
    <View style={styles.telemetryRow}>
      
      {/* ===== LEFT COLUMN: TOTAL CONTRIBUTIONS ===== */}
      <View style={styles.colLarge}>
        <BentoCard 
          bg={cardBg} 
          borderColor={borderDefault}
          radius={THEME.border.radius} 
          noShadow={false} // Mengaktifkan soft ambient shadow premium baru
          style={styles.telemetryBox}
        >
          <View style={styles.metaStack}>
            <View style={[styles.labelBadge, { backgroundColor: subtleBgSecondary }]}>
              <Text style={[styles.telLabel, { color: primaryTint }]}>Total Impact</Text>
            </View>
            
            <Text style={[styles.telValue, { color: textColor }]}>128</Text>
            
            {/* Lencana Tren Kemajuan Lembut */}
            <View style={[styles.trendRow, { backgroundColor: subtleBgSuccess }]}>
              <Ionicons name="trending-up" size={12} color={subtleTextSuccess} />
              <Text style={[styles.trendText, { color: subtleTextSuccess }]}>+12% this week</Text>
            </View>
          </View>
        </BentoCard>
      </View>

      {/* ===== RIGHT COLUMN: CITY RANK ===== */}
      <View style={styles.colSmall}>
        <BentoCard 
          bg={cardBg} // Mengubah kuning pekat menjadi warna bersih agar seimbang & minimalis
          borderColor={borderDefault}
          radius={THEME.border.radius} 
          noShadow={false}
          style={styles.telemetryBox}
        >
          <View style={styles.metaStack}>
            <View style={[styles.labelBadge, { backgroundColor: subtleBgInfo }]}>
              <Text style={[styles.telLabel, { color: subtleTextInfo }]}>Local Rank</Text>
            </View>
            
            <Text style={[styles.telValue, { color: textColor }]}>#12</Text>
            
            <View style={[styles.rankBadge, { backgroundColor: paperBg, borderColor: borderDefault }]}>
              <Ionicons name="ribbon-outline" size={12} color={primaryTint} />
              <Text style={[styles.telSub, { color: textSecondaryColor }]}>Active Rescuer</Text>
            </View>
          </View>
        </BentoCard>
      </View>

    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - RE-DESIGNED FOR PREMIUM SOFT MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  telemetryRow: { 
    flexDirection: 'row', 
    gap: 14, 
    width: '100%',
    paddingHorizontal: 4,
  },
  colLarge: { 
    flex: 1.2 
  },
  colSmall: { 
    flex: 1 
  },
  telemetryBox: { 
    minHeight: 110, 
    justifyContent: 'center',
    padding: 14,
  },
  metaStack: {
    alignItems: 'flex-start',
    gap: 4,
  },
  labelBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 99, // Mengubah bentuk sudut kaku menjadi kapsul bulat penuh
  },
  telLabel: {
    fontFamily: THEME.font.bold, // Menyingkirkan tipe font terminal siber monospaced
    fontSize: 9,
    letterSpacing: -0.1,
  },
  telValue: {
    fontFamily: THEME.font.bold,
    fontSize: 28,
    lineHeight: 32,
    letterSpacing: -0.4,
    marginTop: 2,
  },
  trendRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99, // Kapsul bulat penuh premium
    marginTop: 2,
  },
  trendText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 9, 
    marginLeft: 4, 
  },
  rankBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 99, // Kapsul bulat penuh premium
    borderWidth: 1,
    gap: 4,
    marginTop: 2,
  },
  telSub: { 
    fontFamily: THEME.font.bold, 
    fontSize: 9, 
  },
});
