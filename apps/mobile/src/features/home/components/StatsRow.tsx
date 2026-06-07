// features/home/components/StatsRow.tsx
import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';

const { width: SW } = Dimensions.get('window');

export function StatsRow() {
  // ===== MASTER ADAPTIVE DESIGN TOKENS =====
  const textColor           = useThemeColor({}, 'text');
  const cardBg              = useThemeColor({}, 'card');
  const borderColor         = useThemeColor({}, 'border');
  const paperBg             = useThemeColor({}, 'background');
  
  const accentColor         = useThemeColor({}, 'accent');       // Solid Coral
  const primaryColor        = useThemeColor({}, 'primary');      // Solid Yellow
  const secondaryColor      = useThemeColor({}, 'secondary');    // Solid Teal

  // Accessible Typography & Component Custom Tokens
  const textSuccessColor    = useThemeColor({}, 'subtleTextSuccess');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const textAccentColor     = useThemeColor({}, 'subtleTextAccent');

  return (
    <View style={styles.telemetryRow}>
      
      {/* ===== LEFT COLUMN: TOTAL CONTRIBUTIONS (Asymmetric Anchor) ===== */}
      <View style={styles.colLarge}>
        <BentoCard 
          bg={cardBg} 
          shadowBg={borderColor} // Menjaga pakem Neo-Brutalist dengan hard shadow ink pekat
          radius={16} 
          style={[styles.telemetryBox, { borderColor, borderWidth: THEME.border.width }]}
        >
          {/* Decorative Corner Block [EXTENDED] untuk memberikan nilai kedalaman visual */}
          <View style={[styles.asymmetricCorner, { backgroundColor: accentColor, borderColor }]} />
          
          <View style={styles.metaStack}>
            <View style={[styles.labelBadge, { backgroundColor: useThemeColor({}, 'subtleBgSecondary') }]}>
              <Text style={[styles.telLabel, { color: textSecondaryColor }]}>TOTAL CONTRIBUTIONS</Text>
            </View>
            
            <Text style={[styles.telValue, { color: textColor }]}>128</Text>
            
            {/* Trend Row wrapped inside a clean micro-block container */}
            <View style={[styles.trendRow, { backgroundColor: useThemeColor({}, 'subtleBgSuccess'), borderColor: textSuccessColor }]}>
              <Ionicons name="trending-up" size={12} color={textSuccessColor} />
              <Text style={[styles.trendText, { color: textSuccessColor }]}>+12% THIS WEEK</Text>
            </View>
          </View>
        </BentoCard>
      </View>

      {/* ===== RIGHT COLUMN: CITY RANK (Interlocking Block) ===== */}
      <View style={styles.colSmall}>
        <BentoCard 
          bg={primaryColor} // Menggunakan brand yellow solid sebagai penyuntik energi Folk-Art
          shadowBg={borderColor} 
          radius={16} 
          style={[styles.telemetryBox, { borderColor, borderWidth: THEME.border.width }]}
        >
          <View style={styles.metaStack}>
            <View style={[styles.labelBadge, { backgroundColor: borderColor }]}>
              <Text style={[styles.telLabel, { color: primaryColor }]}>CITY RANK</Text>
            </View>
            
            <Text style={[styles.telValue, { color: borderColor }]}>#12</Text>
            
            <View style={[styles.rankBadge, { backgroundColor: paperBg, borderColor }]}>
              <Ionicons name="ribbon-sharp" size={10} color={textAccentColor} />
              <Text style={[styles.telSub, { color: borderColor }]}>IN YOUR AREA</Text>
            </View>
          </View>
        </BentoCard>
      </View>

    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - REINVENTED FOR HIGH VISUAL PERFORMANCE
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  telemetryRow: { 
    flexDirection: 'row', 
    gap: THEME.spacing.md, // Diselaraskan ke sistem spasi modular 16px grid
    width: '100%',
  },
  colLarge: { 
    flex: 1.3 
  },
  colSmall: { 
    flex: 1 
  },
  telemetryBox: { 
    minHeight: 116, 
    justifyContent: 'center',
    padding: THEME.spacing.md - 2,
    position: 'relative',
    overflow: 'hidden',
  },
  asymmetricCorner: {
    position: 'absolute',
    top: -12,
    right: -12,
    width: 28,
    height: 28,
    borderWidth: THEME.border.width,
    transform: [{ rotate: '45deg' }],
    zIndex: 1,
  },
  metaStack: {
    zIndex: 2,
    alignItems: 'flex-start',
    gap: THEME.spacing.xs,
  },
  labelBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  telLabel: {
    fontFamily: THEME.font.monoBold,
    fontSize: 8,
    letterSpacing: 0.5,
  },
  telValue: {
    fontFamily: THEME.font.bold,
    fontSize: 32,
    lineHeight: 36,
    letterSpacing: -0.5,
    marginTop: 2,
  },
  trendRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 4,
    borderWidth: 1,
    marginTop: 2,
  },
  trendText: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 8, 
    letterSpacing: 0.2,
    marginLeft: 4, 
  },
  rankBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1.5,
    gap: 4,
    marginTop: 4,
  },
  telSub: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 8, 
    letterSpacing: 0.2,
  },
});