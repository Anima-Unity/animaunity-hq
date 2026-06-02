import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { BentoCard } from '@/components/ui';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

export function ProfileImpactSection() {
  // Synchronize dynamic global text, card, and outline tokens
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const tealColor = useThemeColor({}, 'secondary'); // Maps cleanly to PALETTE.teal

  // Fetch specialized colors for micro counter texts
  const rescueColor = useThemeColor({}, 'accent');  // Coral
  const adoptionColor = useThemeColor({}, 'success'); // Green
  const donateColor = useThemeColor({}, 'primary');  // Yellow

  return (
    <View style={styles.sectionWrap}>
      {/* SECTION HEADER WITH INTERACTIVE LINK */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>MY IMPACT</Text>
        <Pressable style={({ pressed }) => pressed && styles.linkPressed}>
          <Text style={[styles.sectionLink, { color: tealColor }]}>[ See All ]</Text>
        </Pressable>
      </View>

      {/* 3-COLUMN COMPACT OKR GRID */}
      <View style={styles.okrGrid}>
        
        {/* COLUMN 1: RESCUES */}
        <View style={styles.okrCol}>
          <BentoCard 
            bg={cardBg} 
            shadowBg={borderColor} 
            radius={THEME.border.smallRadius}
            style={[styles.okrCard, { borderColor: borderColor, borderWidth: THEME.border.width }]}
          >
            <Text style={[styles.okrValue, { color: rescueColor }]}>0</Text>
            <Text style={[styles.okrLabel, { color: textColor }]}>RESCUES</Text>
          </BentoCard>
        </View>

        {/* COLUMN 2: ADOPTIONS */}
        <View style={styles.okrCol}>
          <BentoCard 
            bg={cardBg} 
            shadowBg={borderColor} 
            radius={THEME.border.smallRadius}
            style={[styles.okrCard, { borderColor: borderColor, borderWidth: THEME.border.width }]}
          >
            <Text style={[styles.okrValue, { color: adoptionColor }]}>0</Text>
            <Text style={[styles.okrLabel, { color: textColor }]}>ADOPTIONS</Text>
          </BentoCard>
        </View>

        {/* COLUMN 3: DONATIONS */}
        <View style={styles.okrCol}>
          <BentoCard 
            bg={cardBg} 
            shadowBg={borderColor} 
            radius={THEME.border.smallRadius}
            style={[styles.okrCard, { borderColor: borderColor, borderWidth: THEME.border.width }]}
          >
            <Text style={[styles.okrValue, { color: donateColor }]}>0</Text>
            <Text style={[styles.okrLabel, { color: textColor }]}>DONATED</Text>
          </BentoCard>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionWrap: {
    // FIX: Mengunci jarak horizontal terluar agar presisi mengikuti grid atasnya
    marginRight: THEME.shadow.offset, 
    width: '100%',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing.sm,
    marginTop: THEME.spacing.sm,
  },
  sectionTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    opacity: 0.6,
  },
  sectionLink: {
    fontFamily: THEME.font.monoBold,
    fontSize: 10,
    letterSpacing: 0.2,
  },
  linkPressed: {
    opacity: 0.6,
  },
  okrGrid: {
    flexDirection: 'row',
    gap: THEME.spacing.sm, // Menggunakan token spacing seragam terpusat
    marginBottom: THEME.spacing.lg,
  },
  okrCol: {
    flex: 1,
  },
  okrCard: {
    paddingVertical: THEME.spacing.md,
    paddingHorizontal: THEME.spacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
  okrValue: {
    fontFamily: THEME.font.bold,
    fontSize: 26,
    letterSpacing: -0.5,
  },
  okrLabel: {
    fontFamily: THEME.font.bold, // Menyelaraskan ke font bold utama agar seragam dengan badge lainnya
    fontSize: 8,
    letterSpacing: 0.4,
    marginTop: 2,
    opacity: 0.4, // Kepadatan label diredam tipis agar angka statistik menjadi focal point
  },
});
