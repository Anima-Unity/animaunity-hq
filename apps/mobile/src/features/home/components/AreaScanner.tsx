// features/home/components/AreaScanner.tsx
import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard'; // Menggunakan Clean Card adaptif kita
import { useThemeColor } from '@/hooks/useThemeColor';

export function AreaScanner() {
  // 1. DEKLARASI SEMUA HOOKS DI LEVEL TERATAS (TOP-LEVEL)
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  const paperBg             = useThemeColor({}, 'background');
  
  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  const mintDark            = useThemeColor({}, 'secondary');    // Mint Dark Hover depth
  const accentColor         = useThemeColor({}, 'accent');       // Soft Red State
  const warningColor        = useThemeColor({}, 'warning');      // Gentle Amber State

  // Ekstraksi hook penunjang dari dalam JSX untuk mencegah pelanggaran Rules of Hooks
  const subtleBgAccent      = useThemeColor({}, 'subtleBgAccent');
  const subtleTextAccent    = useThemeColor({}, 'subtleTextAccent');
  const subtleTextSuccess   = useThemeColor({}, 'subtleTextSuccess');

  // Radar Continuous Sweep Animation
  const sweepAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(sweepAnim, {
        toValue: 1,
        duration: 4000, // Diperhalus jalannya dari 3500ms ke 4000ms agar lebih menenangkan
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const sweepRotation = sweepAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      {/* ================= SECTION HEADER (CLEAN MINI MALIST) ================= */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleRow}>
          <Ionicons name="location" size={16} color={primaryTint} style={styles.headerIcon} />
          <Text style={[styles.sectionTitle, { color: textColor }]}>Nearby Activity</Text>
        </View>
      </View>

      {/* ================= CLEAN RADAR MONITOR CARD ================= */}
      <BentoCard
        bg={cardBg}
        borderColor={borderDefault}
        radius={THEME.border.radius}
        noShadow={false} // Memanfaatkan soft ambient blur shadow premium baru
        style={styles.cardLayout}
      >
        <View style={styles.radarHUD}>
          
          {/* RADAR GRAPHIC LAYER (Clean Ambient Circles) */}
          <View style={[styles.radarCircleOuter, { borderColor: borderDefault }]}>
            {/* Dashed Mid Ring */}
            <View style={[styles.radarCircleMid, { borderColor: borderDefault, opacity: 0.6 }]} />
            {/* Solid Inner Base Container */}
            <View style={[styles.radarCircleInner, { backgroundColor: paperBg, borderColor: borderDefault }]} />
            
            {/* Animated Sweeper Arm */}
            <Animated.View style={[styles.sweepArmWrapper, { transform: [{ rotate: sweepRotation }] }]}>
              <View style={[styles.sweepArmLine, { backgroundColor: mintDark }]} />
            </Animated.View>

            {/* Incident Pings — Soft Pastel Ambient Dots */}
            <View style={[styles.ping, { top: 16, left: 32, backgroundColor: accentColor, borderColor: cardBg }]} />
            <View style={[styles.ping, { bottom: 24, right: 24, backgroundColor: warningColor, borderColor: cardBg }]} />
            
            {/* Center Master Position Node */}
            <View style={[styles.radarCenter, { backgroundColor: primaryTint, borderColor: cardBg }]} />
          </View>

          {/* RADAR INFO TEXT (COMPASSIONATE COPYWRITING) */}
          <View style={styles.radarTerminal}>
            <View style={[styles.incidentAlertBadge, { backgroundColor: subtleBgAccent, borderColor: 'transparent' }]}>
              <Ionicons name="alert-circle" size={14} color={subtleTextAccent} />
              <Text style={[styles.termText, { color: subtleTextAccent }]}>2 Reports Nearby</Text>
            </View>
            
            {/* Info Subtitle Area */}
            <View style={[styles.consoleRow, { borderLeftColor: mintDark }]}>
              <Text style={[styles.termSub, { color: textSecondaryColor }]}>
                Scanning within 5.0 km
              </Text>
              <Text style={[styles.termMeshText, { color: subtleTextSuccess }]}>
                System Active
              </Text>
            </View>
          </View>

        </View>
      </BentoCard>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - RE-DESIGNED FOR SOFT CLEAN MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    marginBottom: THEME.spacing.lg,
    width: '100%',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing.sm,
    paddingHorizontal: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    marginRight: 6,
  },
  sectionTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 16,
    letterSpacing: -0.3,
  },
  cardLayout: {
    height: 144,
  },
  radarHUD: { 
    flex: 1, 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: THEME.spacing.md,
  },
  radarCircleOuter: {
    width: 100, 
    height: 100, 
    borderRadius: 50,
    borderWidth: 1,
    justifyContent: 'center', 
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  radarCircleMid: {
    position: 'absolute',
    width: 66,
    height: 66,
    borderRadius: 33,
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  radarCircleInner: {
    position: 'absolute',
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
  },
  sweepArmWrapper: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sweepArmLine: {
    position: 'absolute',
    top: 0,
    width: 2,
    height: '50%',
    opacity: 0.4, // Dibuat lebih transparan agar sapuan radar terasa teduh
  },
  radarCenter: { 
    width: 8, 
    height: 8, 
    borderRadius: 4, 
    borderWidth: 1,
    zIndex: 10,
  },
  ping: {
    position: 'absolute', 
    width: 10, 
    height: 10,
    borderRadius: 5, 
    borderWidth: 1.5,
    zIndex: 5,
  },
  radarTerminal: { 
    marginLeft: THEME.spacing.lg, 
    flex: 1, 
    justifyContent: 'center',
    gap: 10,
  },
  incidentAlertBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20, // Kapsul membulat penuh sesuai CTA Button guide gambar 4
    gap: 4,
  },
  termText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 12, 
  },
  consoleRow: {
    paddingLeft: 10,
    borderLeftWidth: 2,
    gap: 3,
  },
  termSub: { 
    fontFamily: THEME.font.regular, // Menggunakan font rileks untuk kenyamanan baca data
    fontSize: 12, 
  },
  termMeshText: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
  },
});
