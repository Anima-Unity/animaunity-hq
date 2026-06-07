// features/home/components/AreaScanner.tsx
import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';

export function AreaScanner() {
  // ===== MASTER ADAPTIVE DESIGN TOKENS =====
  const textColor           = useThemeColor({}, 'text');
  const cardBg              = useThemeColor({}, 'card');
  const borderColor         = useThemeColor({}, 'border');
  const paperBg             = useThemeColor({}, 'background');
  
  const accentColor         = useThemeColor({}, 'accent');       // Solid Coral
  const primaryColor        = useThemeColor({}, 'primary');      // Solid Yellow
  const secondaryColor      = useThemeColor({}, 'secondary');    // Solid Teal

  // Accessible Typography & Component Custom Tokens
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const textSuccessColor    = useThemeColor({}, 'subtleTextSuccess');
  const dividerColor        = useThemeColor({}, 'divider');

  // Radar Continuous Sweep Infinite Animation
  const sweepAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(sweepAnim, {
        toValue: 1,
        duration: 3500,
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
      {/* ================= SECTION HEADER ================= */}
      <View style={styles.sectionHeader}>
        <View style={[styles.titleStamp, { backgroundColor: secondaryColor, borderColor }]}>
          <Ionicons name="radar-outline" size={12} color={cardBg} style={styles.headerIcon} />
          <Text style={[styles.sectionTitle, { color: cardBg }]}>AREA SCANNER</Text>
        </View>
      </View>

      {/* ================= TACTICAL RADAR INSTRUMENT CARD ================= */}
      <BentoCard
        bg={cardBg}
        shadowBg={borderColor}
        radius={THEME.border.radius}
        onPress={() => console.log('Open Full Radar')}
        style={{ borderColor: borderColor, borderWidth: THEME.border.width, height: 160 }}
      >
        <View style={styles.radarHUD}>
          
          {/* RADAR CORE GRAPHIC LAYER (Asymmetric Layer Stacking) */}
          <View style={[styles.radarCircleOuter, { borderColor }]}>
            {/* Dashed Mid Ring */}
            <View style={[styles.radarCircleMid, { borderColor: textSecondaryColor }]} />
            {/* Solid Inner Base Container */}
            <View style={[styles.radarCircleInner, { backgroundColor: paperBg, borderColor }]} />
            
            {/* Animated Sweeper Arm */}
            <Animated.View style={[styles.sweepArmWrapper, { transform: [{ rotate: sweepRotation }] }]}>
              <View style={[styles.sweepArmLine, { backgroundColor: secondaryColor }]} />
            </Animated.View>

            {/* Tactical Incident Pings — Solid Hard Bordered Dots */}
            <View style={[styles.ping, { top: 12, left: 28, backgroundColor: accentColor, borderColor }]} />
            <View style={[styles.ping, { bottom: 22, right: 20, backgroundColor: primaryColor, borderColor }]} />
            
            {/* Center Master Position Node */}
            <View style={[styles.radarCenter, { backgroundColor: borderColor, borderColor: cardBg }]} />
          </View>

          {/* RADAR TERMINAL MONITOR TEXT */}
          <View style={styles.radarTerminal}>
            <View style={[styles.incidentAlertBadge, { backgroundColor: useThemeColor({}, 'subtleBgAccent'), borderColor: accentColor }]}>
              <Ionicons name="warning-sharp" size={12} color={useThemeColor({}, 'subtleTextAccent')} />
              <Text style={[styles.termText, { color: textColor }]}>2 INCIDENTS DETECTED</Text>
            </View>
            
            {/* Console Subtitle Ticker Area */}
            <View style={[styles.consoleRow, { borderLeftColor: secondaryColor }]}>
              <Text style={[styles.termSub, { color: textSecondaryColor }]}>
                RANGE: SCANNING 5.0 KM
              </Text>
              <Text style={[styles.termMeshText, { color: textSuccessColor }]}>
                SECURE_MESH_NODE: OK
              </Text>
            </View>
          </View>

        </View>
      </BentoCard>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - REINVENTED FOR IMMERSIVE TACTICAL FEEL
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
  },
  titleStamp: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: THEME.border.width,
    borderRadius: THEME.border.smallRadius / 2,
    transform: [{ rotate: '0.5deg' }],
  },
  headerIcon: {
    marginRight: 6,
  },
  sectionTitle: {
    fontFamily: THEME.font.monoBold,
    fontSize: 12,
    letterSpacing: 0.8,
  },
  radarHUD: { 
    flex: 1, 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: THEME.spacing.md + 4,
  },
  radarCircleOuter: {
    width: 114, 
    height: 114, 
    borderRadius: 57,
    borderWidth: THEME.border.width,
    justifyContent: 'center', 
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  radarCircleMid: {
    position: 'absolute',
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 1.5,
    borderStyle: 'dashed',
  },
  radarCircleInner: {
    position: 'absolute',
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: THEME.border.width,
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
    width: 2.5,
    height: '50%',
    opacity: 0.7,
  },
  radarCenter: { 
    width: 10, 
    height: 10, 
    borderRadius: 5, 
    borderWidth: 1.5,
    zIndex: 10,
  },
  ping: {
    position: 'absolute', 
    width: 12, 
    height: 12,
    borderRadius: 6, 
    borderWidth: THEME.border.width,
    zIndex: 5,
  },
  radarTerminal: { 
    marginLeft: THEME.spacing.md + 4, 
    flex: 1, 
    justifyContent: 'center',
    gap: THEME.spacing.sm,
  },
  incidentAlertBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderWidth: 1.5,
    borderRadius: THEME.border.smallRadius / 2,
    gap: 6,
  },
  termText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 12, 
    letterSpacing: -0.2,
  },
  consoleRow: {
    paddingLeft: 8,
    borderLeftWidth: 2,
    gap: 2,
  },
  termSub: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 9, 
    letterSpacing: 0.3,
  },
  termMeshText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 8,
    letterSpacing: 0.2,
  },
});
