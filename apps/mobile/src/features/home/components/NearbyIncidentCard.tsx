import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';

export function NearbyIncidentCard() {
  // Extract automated, dynamic design tokens for light/dark theme harmony
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const paperBg = useThemeColor({}, 'background');
  
  const accentColor = useThemeColor({}, 'accent');       // Coral
  const primaryColor = useThemeColor({}, 'primary');     // Yellow
  const secondaryColor = useThemeColor({}, 'secondary'); // Teal

  return (
    <View style={styles.container}>
      {/* ================= SECTION HEADER ================= */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>NEARBY INCIDENTS</Text>
        <Pressable style={({ pressed }) => pressed && styles.linkPressed}>
          <Text style={[styles.sectionLink, { color: accentColor }]}>[ Live Map ]</Text>
        </Pressable>
      </View>

      {/* ================= HERO INCIDENT LIVE CARD ================= */}
      <BentoCard
        bg={cardBg}
        shadowBg={borderColor}
        radius={THEME.border.radius}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          console.log('Monitor Active Incident');
        }}
        style={{ borderColor: borderColor, borderWidth: THEME.border.width, padding: THEME.spacing.md }}
      >
        {/* Header Bar internal kartu */}
        <View style={styles.heroHeader}>
          <View style={styles.liveTag}>
            <View style={[styles.liveDot, { backgroundColor: accentColor }]} />
            <Text style={[styles.liveText, { color: textColor }]}>Active Rescue</Text>
          </View>
          <Text style={[styles.timerText, { backgroundColor: primaryColor, color: PALETTE.ink }]}>
            T-MINUS 00:12:45
          </Text>
        </View>

        {/* Konten Utama */}
        <View style={styles.heroBody}>
          {/* Kontainer Gambar Kamera Pemantau */}
          <View style={[styles.heroImgContainer, { borderColor: borderColor }]}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
              }}
              style={styles.heroImg}
            />
            <View style={[styles.camLabel, { backgroundColor: borderColor }]}>
              <Text style={styles.camText}>CAM_04</Text>
            </View>
          </View>

          {/* Informasi Detail Insiden */}
          <View style={styles.heroInfo}>
            <View>
              <Text style={[styles.incidentId, { color: textColor }]}>#INC-9902</Text>
              <Text style={[styles.incidentTitle, { color: textColor }]} numberOfLines={1}>
                Feline Trapped in High-Rise
              </Text>
              
              <View style={styles.locRow}>
                <Ionicons name="location" size={12} color={textColor} style={styles.metaIconOpacity} />
                <Text style={[styles.locText, { color: textColor }]}>WEST BEKASI · 2.4 KM</Text>
              </View>
            </View>

            {/* Indikator Progress Penyelamatan */}
            <View style={styles.progressSection}>
              <View style={styles.progressHeader}>
                <Text style={[styles.progressLabel, { color: textColor }]}>RESCUE PROGRESS</Text>
                <Text style={[styles.progressPct, { color: textColor }]}>65%</Text>
              </View>
              <View style={[styles.progressTrack, { backgroundColor: paperBg, borderColor: borderColor }]}>
                <View style={[styles.progressFill, { width: '65%', backgroundColor: secondaryColor }]} />
              </View>
            </View>
          </View>
        </View>
      </BentoCard>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES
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
    paddingLeft: 2,
  },
  sectionTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
    letterSpacing: 0.5,
    opacity: 0.6,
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
    borderBottomWidth: 1,
    // Menggunakan pemisah tipis berbasis opasitas halus menggantikan garis hitam pekat kaku
    borderBottomColor: 'rgba(156, 163, 175, 0.08)', 
    paddingBottom: THEME.spacing.sm,
  },
  liveTag: { flexDirection: 'row', alignItems: 'center' },
  liveDot: {
    width: 6, 
    height: 6, 
    borderRadius: 3,
    marginRight: 6,
  },
  liveText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 11, 
    letterSpacing: 0.2 
  },
  timerText: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 10, 
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  heroBody: { flexDirection: 'row', alignItems: 'stretch' },
  heroImgContainer: {
    width: 96, 
    height: 96, 
    borderRadius: 12,
    overflow: 'hidden', 
    borderWidth: 1,
    marginRight: THEME.spacing.md,
    position: 'relative',
  },
  heroImg: { width: '100%', height: '100%' },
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
    color: '#FFFFFF', 
    letterSpacing: 0.5 
  },
  heroInfo: { flex: 1, justifyContent: 'space-between' },
  incidentId: { 
    fontFamily: THEME.font.mono, 
    fontSize: 10, 
    opacity: 0.4,
    marginBottom: 1 
  },
  incidentTitle: {
    fontFamily: THEME.font.bold, 
    fontSize: 16,
    letterSpacing: -0.3,
    lineHeight: 20,
  },
  locRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginTop: 2, 
  },
  locText: {
    fontFamily: THEME.font.mono, 
    fontSize: 10,
    opacity: 0.5,
    marginLeft: 4, 
  },
  metaIconOpacity: { opacity: 0.4 },
  progressSection: { width: '100%', marginTop: 6 },
  progressHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: 4 
  },
  progressLabel: { 
    fontFamily: THEME.font.bold, 
    fontSize: 8, 
    opacity: 0.4,
    letterSpacing: 0.4 
  },
  progressPct: { 
    fontFamily: THEME.font.bold, 
    fontSize: 10, 
  },
  progressTrack: { 
    height: 6, 
    borderRadius: 3, 
    borderWidth: 1,
    overflow: 'hidden' 
  },
  progressFill: { 
    height: '100%', 
  },
});
