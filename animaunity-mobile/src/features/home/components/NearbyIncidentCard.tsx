// features/home/components/NearbyIncidentCard.tsx
import React, { useRef } from 'react';
import { View, Text, Image, StyleSheet, Pressable, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard'; // Menggunakan Clean Card adaptif kita
import { useThemeColor } from '@/hooks/useThemeColor';

export function NearbyIncidentCard() {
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
  const subtleBgAccent      = useThemeColor({}, 'subtleBgAccent');
  const subtleTextAccent    = useThemeColor({}, 'subtleTextAccent');
  const subtleBgSecondary   = useThemeColor({}, 'subtleBgSecondary');

  // Micro-interaction Animation Scale Physics (Anti-Crash)
  const pressedAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(pressedAnim, {
      toValue: 0.97,
      tension: 140, // Mematok nilai langsung agar terbebas dari ancaman crash undefined
      friction: 14,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(pressedAnim, {
      toValue: 1,
      tension: 140,
      friction: 14,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.container}>
      {/* ================= SECTION HEADER ================= */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleRow}>
          <Ionicons name="alert-circle" size={16} color={accentColor} style={{ marginRight: 6 }} />
          <Text style={[styles.sectionTitle, { color: textColor }]}>Urgent Incidents</Text>
        </View>
        <Pressable style={({ pressed }) => pressed && styles.linkPressed} hitSlop={8}>
          <Text style={[styles.sectionLink, { color: primaryTint }]}>Live Map</Text>
        </Pressable>
      </View>

      {/* ================= HERO INCIDENT LIVE CARD ================= */}
      <Animated.View style={{ transform: [{ scale: pressedAnim }] }}>
        <Pressable
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          }}
          style={styles.pressableTarget}
        >
          <BentoCard
            bg={cardBg}
            borderColor={borderDefault}
            radius={THEME.border.radius}
            noShadow={false} // Mengaktifkan soft ambient blur shadow premium baru
            style={styles.cardLayout}
          >
            <View style={styles.cardInner}>
              
              {/* Header Bar Internal Kartu (Compassionate Info Ticker) */}
              <View style={[styles.heroHeader, { borderBottomColor: borderDefault }]}>
                <View style={[styles.liveTag, { backgroundColor: subtleBgAccent }]}>
                  <View style={[styles.liveDot, { backgroundColor: accentColor }]} />
                  <Text style={[styles.liveText, { color: subtleTextAccent }]}>Active Rescue</Text>
                </View>
                <Text style={[styles.timerText, { color: textSecondaryColor }]}>
                  Reported 12m ago
                </Text>
              </View>

              {/* Konten Utama - Smooth Fluid Flow Layout */}
              <View style={styles.heroBody}>
                
                {/* Kiri: Frame Foto Hewan */}
                <View style={styles.bodyLeft}>
                  <View style={[styles.heroImgContainer, { borderColor: borderDefault }]}>
                    <Image
                      source={{
                        uri: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
                      }}
                      style={styles.heroImg}
                    />
                  </View>
                </View>

                {/* Kanan: Pusat Informasi Detail & Progress */}
                <View style={styles.heroInfo}>
                  <View style={styles.metaTop}>
                    <Text style={[styles.incidentTitle, { color: textColor }]} numberOfLines={1}>
                      Feline Trapped in High-Rise Complex
                    </Text>
                    
                    <View style={[styles.locRow, { backgroundColor: subtleBgSecondary }]}>
                      <Ionicons name="location" size={12} color={primaryTint} />
                      <Text style={[styles.locText, { color: primaryTint }]}>West Bekasi • 2.4 km</Text>
                    </View>
                  </View>

                  {/* Indikator Progress Penyelamatan Yang Lembut */}
                  <View style={styles.progressSection}>
                    <View style={styles.progressHeader}>
                      <Text style={[styles.progressLabel, { color: textSecondaryColor }]}>Rescue Progress</Text>
                      <Text style={[styles.progressPct, { color: successColor }]}>65%</Text>
                    </View>
                    <View style={[styles.progressTrack, { backgroundColor: borderDefault + '40' }]}>
                      <View style={[styles.progressFill, { width: '65%', backgroundColor: successColor }]} />
                    </View>
                  </View>
                </View>

              </View>

            </View>
          </BentoCard>
        </Pressable>
      </Animated.View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - RE-DESIGNED FOR PREMIUM SOFT MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { 
    marginBottom: THEME.spacing.md,
    width: '100%' 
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
  sectionTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 16,
    letterSpacing: -0.3,
  },
  sectionLink: { 
    fontFamily: THEME.font.bold, 
    fontSize: 13, 
    textDecorationLine: 'underline',
  },
  linkPressed: { opacity: 0.5 },
  pressableTarget: { width: '100%' },
  cardLayout: { width: '100%' },
  cardInner: { padding: 16 },
  
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    borderBottomWidth: 1,
    paddingBottom: 10,
  },
  liveTag: { 
    flexDirection: 'row', 
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99, // Kapsul bulat penuh
  },
  liveDot: {
    width: 6, 
    height: 6, 
    borderRadius: 3,
    marginRight: 6,
  },
  liveText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 10, 
  },
  timerText: { 
    fontFamily: THEME.font.regular, 
    fontSize: 12, 
  },
  heroBody: { 
    flexDirection: 'row', 
    alignItems: 'center',
    gap: 14,
  },
  bodyLeft: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroImgContainer: {
    width: 80, 
    height: 80, 
    borderRadius: 12, // Mengikuti aturan smallRadius thumbnail mikro baru
    overflow: 'hidden', 
    borderWidth: 1,
  },
  heroImg: { 
    width: '100%', 
    height: '100%',
    resizeMode: 'cover',
  },
  heroInfo: { 
    flex: 1, 
    justifyContent: 'center',
    gap: 8,
  },
  metaTop: {
    gap: 4,
  },
  incidentTitle: {
    fontFamily: THEME.font.bold, 
    fontSize: 15,
    letterSpacing: -0.2,
  },
  locRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99, // Mengubah kaku kotak tag lokasi
  },
  locText: {
    fontFamily: THEME.font.bold, 
    fontSize: 11,
    marginLeft: 4, 
  },
  progressSection: { 
    width: '100%', 
  },
  progressHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    marginBottom: 4, 
  },
  progressLabel: { 
    fontFamily: THEME.font.bold, 
    fontSize: 11, 
  },
  progressPct: { 
    fontFamily: THEME.font.bold, 
    fontSize: 12, 
  },
  progressTrack: { 
    height: 6, // Dipertipis tipis mewah
    borderRadius: THEME.border.pillRadius, 
    overflow: 'hidden' 
  },
  progressFill: { 
    height: '100%', 
    borderRadius: THEME.border.pillRadius,
  },
});
