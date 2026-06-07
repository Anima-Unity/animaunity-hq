// features/home/components/NearbyIncidentCard.tsx
import React, { useRef } from 'react';
import { View, Text, Image, StyleSheet, Pressable, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';

export function NearbyIncidentCard() {
  // ===== MASTER ADAPTIVE DESIGN TOKENS =====
  const textColor           = useThemeColor({}, 'text');
  const cardBg              = useThemeColor({}, 'card');
  const borderColor         = useThemeColor({}, 'border');
  const paperBg             = useThemeColor({}, 'background');
  
  const accentColor         = useThemeColor({}, 'accent');       // Solid Coral
  const primaryColor        = useThemeColor({}, 'primary');      // Solid Yellow
  const secondaryColor      = useThemeColor({}, 'secondary');    // Solid Teal

  // Accessible Typography & Component Custom Tokens
  const textAccentColor     = useThemeColor({}, 'subtleTextAccent'); 
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const dividerColor        = useThemeColor({}, 'divider');

  // Micro-interaction Animation Scale
  const pressedAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(pressedAnim, {
      toValue: 0.98,
      tension: THEME.animation.spring.tension,
      friction: THEME.animation.spring.friction,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(pressedAnim, {
      toValue: 1,
      tension: THEME.animation.spring.tension,
      friction: THEME.animation.spring.friction,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.container}>
      {/* ================= SECTION HEADER ================= */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>NEARBY INCIDENTS</Text>
        <Pressable style={({ pressed }) => pressed && styles.linkPressed}>
          <Text style={[styles.sectionLink, { color: textAccentColor }]}>[ Live Map ]</Text>
        </Pressable>
      </View>

      {/* ================= HERO INCIDENT LIVE CARD ================= */}
      <Animated.View style={{ transform: [{ scale: pressedAnim }] }}>
        <BentoCard
          bg={cardBg}
          shadowBg={borderColor}
          radius={THEME.border.radius}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          }}
          style={{ borderColor: borderColor, borderWidth: THEME.border.width, padding: THEME.spacing.md }}
        >
          {/* Header Bar internal kartu */}
          <View style={[styles.heroHeader, { borderBottomColor: dividerColor }]}>
            <View style={[styles.liveTag, { backgroundColor: textAccentColor, borderColor }]}>
              <View style={[styles.liveDot, { backgroundColor: primaryColor }]} />
              <Text style={[styles.liveText, { color: cardBg }]}>ACTIVE RESCUE</Text>
            </View>
            <Text style={[styles.timerText, { backgroundColor: primaryColor, color: borderColor, borderColor }]}>
              T-MINUS 00:12:45
            </Text>
          </View>

          {/* Konten Utama - Asymmetric Flow Layout */}
          <View style={styles.heroBody}>
            
            {/* Kiri: Kontainer Gambar Taktis */}
            <View style={styles.bodyLeft}>
              <View style={[styles.heroImgContainer, { borderColor: borderColor }]}>
                <Image
                  source={{
                    uri: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
                  }}
                  style={styles.heroImg}
                />
                <View style={[styles.camLabel, { backgroundColor: borderColor }]}>
                  <Text style={[styles.camText, { color: cardBg }]}>CAM_04</Text>
                </View>
              </View>
              
              {/* Info ID diletakkan sebagai badge jangkar bawah gambar */}
              <View style={[styles.idBadge, { backgroundColor: paperBg, borderColor }]}>
                <Text style={[styles.incidentId, { color: borderColor }]}>#INC-9902</Text>
              </View>
            </View>

            {/* Kanan: Pusat Informasi Detail & Progress */}
            <View style={styles.heroInfo}>
              <View style={styles.metaTop}>
                <Text style={[styles.incidentTitle, { color: textColor }]} numberOfLines={2}>
                  Feline Trapped in High-Rise Complex
                </Text>
                
                <View style={[styles.locRow, { backgroundColor: useThemeColor({}, 'subtleBgSecondary') }]}>
                  <Ionicons name="location" size={12} color={textSecondaryColor} />
                  <Text style={[styles.locText, { color: textSecondaryColor }]}>WEST BEKASI · 2.4 KM</Text>
                </View>
              </View>

              {/* Indikator Progress Penyelamatan Bergaya Instrumen Lapangan */}
              <View style={styles.progressSection}>
                <View style={styles.progressHeader}>
                  <Text style={[styles.progressLabel, { color: textSecondaryColor }]}>RESCUE PROGRESS</Text>
                  <View style={[styles.pctBadge, { backgroundColor: borderColor }]}>
                    <Text style={[styles.progressPct, { color: cardBg }]}>65%</Text>
                  </View>
                </View>
                <View style={[styles.progressTrack, { backgroundColor: paperBg, borderColor: borderColor }]}>
                  <View style={[styles.progressFill, { width: '65%', backgroundColor: secondaryColor }]} />
                </View>
              </View>
            </View>

          </View>
        </BentoCard>
      </Animated.View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - REINVENTED hierarchy
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { 
    marginBottom: THEME.spacing.lg,
    width: '100%' 
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing.sm,
    paddingHorizontal: 2,
  },
  sectionTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
    letterSpacing: 0.5,
  },
  sectionLink: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 10, 
    letterSpacing: 0.2 
  },
  linkPressed: { opacity: 0.6 },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing.md,
    borderBottomWidth: THEME.border.width,
    paddingBottom: THEME.spacing.sm,
  },
  liveTag: { 
    flexDirection: 'row', 
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: THEME.border.smallRadius / 1.5,
    borderWidth: THEME.border.width,
  },
  liveDot: {
    width: 6, 
    height: 6, 
    borderRadius: 3,
    marginRight: 6,
  },
  liveText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 9, 
    letterSpacing: 0.5 
  },
  timerText: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 10, 
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: THEME.border.smallRadius / 1.5,
    borderWidth: THEME.border.width,
  },
  heroBody: { 
    flexDirection: 'row', 
    alignItems: 'stretch',
    gap: THEME.spacing.md,
  },
  bodyLeft: {
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  heroImgContainer: {
    width: 100, 
    height: 100, 
    borderRadius: THEME.border.smallRadius,
    overflow: 'hidden', 
    borderWidth: THEME.border.width,
    position: 'relative',
  },
  heroImg: { 
    width: '100%', 
    height: '100%' 
  },
  camLabel: {
    position: 'absolute', 
    bottom: 0, 
    left: 0, 
    right: 0,
    paddingVertical: 2, 
    alignItems: 'center',
  },
  camText: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 8, 
    letterSpacing: 0.5 
  },
  idBadge: {
    marginTop: THEME.spacing.sm,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderWidth: THEME.border.width,
    borderRadius: THEME.border.smallRadius / 2,
    width: '100%',
    alignItems: 'center',
  },
  incidentId: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 9, 
  },
  heroInfo: { 
    flex: 1, 
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  metaTop: {
    gap: THEME.spacing.xs,
  },
  incidentTitle: {
    fontFamily: THEME.font.bold, 
    fontSize: 15,
    letterSpacing: -0.2,
    lineHeight: 19,
  },
  locRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: THEME.border.smallRadius / 2,
  },
  locText: {
    fontFamily: THEME.font.monoBold, 
    fontSize: 9,
    marginLeft: 4, 
  },
  progressSection: { 
    width: '100%', 
    marginTop: THEME.spacing.sm,
  },
  progressHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    marginBottom: THEME.spacing.xs, 
  },
  progressLabel: { 
    fontFamily: THEME.font.bold, 
    fontSize: 8, 
    letterSpacing: 0.4,
  },
  pctBadge: {
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 4,
  },
  progressPct: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 9, 
  },
  progressTrack: { 
    height: 8, 
    borderRadius: THEME.border.pillRadius, 
    borderWidth: THEME.border.width,
    overflow: 'hidden' 
  },
  progressFill: { 
    height: '100%', 
  },
});
