// file: @/features/animal/components/PetStatsCard.tsx
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { THEME } from '@/constants/Theme';
import { ThemeColors } from '@/features/animal/types';

interface PetStatsCardProps {
  totalPets: number;
  registeredPetsCount: number;
  adoptedPetsCount: number;
  colors: ThemeColors;
  cardShadow: any;
  onPressCard?: (type: 'ALL' | 'REGISTERED' | 'ADOPTED') => void;
}

export default function PetStatsCard({ 
  totalPets, 
  registeredPetsCount, 
  adoptedPetsCount, 
  colors, 
  cardShadow,
  onPressCard 
}: PetStatsCardProps) {
  return (
    <View style={styles.container}>
      
      {/* ── KARTU KIRI: TALL CARD (Total Pets) ── */}
      <Pressable
        style={({ pressed }) => [
          styles.tallCard,
          { backgroundColor: colors.cardBg },
          cardShadow,
          pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] }
        ]}
        onPress={() => {
          Haptics.selectionAsync();
          onPressCard?.('ALL');
        }}
      >
        {/* Watermark Icon di Background */}
        <Ionicons 
          name="paw" 
          size={90} 
          color={colors.primaryTint} 
          style={styles.watermarkIcon} 
        />

        <View style={[styles.iconCircle, { backgroundColor: colors.subtleBgPrimary }]}>
          <Ionicons name="apps" size={22} color={colors.primaryTint} />
        </View>
        
        <View style={styles.tallCardContent}>
          <Text style={[styles.bigNumber, { color: colors.text }]}>{totalPets}</Text>
          <Text style={[styles.softLabel, { color: colors.textSecondary }]}>All Pets</Text>
        </View>
      </Pressable>

      {/* ── KOLOM KANAN: STACKED CARDS ── */}
      <View style={styles.rightColumn}>
        
        {/* Kartu Atas: My Own */}
        <Pressable
          style={({ pressed }) => [
            styles.shortCard,
            { backgroundColor: colors.cardBg },
            cardShadow,
            pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] }
          ]}
          onPress={() => {
            Haptics.selectionAsync();
            onPressCard?.('REGISTERED');
          }}
        >
          <View style={styles.shortCardLeft}>
            <View style={[styles.smallIconCircle, { backgroundColor: colors.subtleBgPrimary }]}>
              <Ionicons name="home" size={14} color={colors.primaryTint} />
            </View>
            <Text style={[styles.shortCardLabel, { color: colors.textSecondary }]}>My Own</Text>
          </View>
          <Text style={[styles.shortCardNumber, { color: colors.text }]}>{registeredPetsCount}</Text>
        </Pressable>

        {/* Kartu Bawah: Adopted */}
        <Pressable
          style={({ pressed }) => [
            styles.shortCard,
            { backgroundColor: colors.cardBg },
            cardShadow,
            pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] }
          ]}
          onPress={() => {
            Haptics.selectionAsync();
            onPressCard?.('ADOPTED');
          }}
        >
          <View style={styles.shortCardLeft}>
            <View style={[styles.smallIconCircle, { backgroundColor: colors.subtleBgInfo }]}>
              <Ionicons name="heart" size={14} color={colors.info} />
            </View>
            <Text style={[styles.shortCardLabel, { color: colors.textSecondary }]}>Adopted</Text>
          </View>
          <Text style={[styles.shortCardNumber, { color: colors.text }]}>{adoptedPetsCount}</Text>
        </Pressable>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: THEME.container.padding,
    marginTop: THEME.spacing.md,
    gap: 12, // Jarak antar kolom
  },
  
  // -- TALL CARD (Kiri) --
  tallCard: {
    flex: 1,
    borderRadius: 24, // Radius besar agar empuk/tidak kaku
    padding: 18,
    minHeight: 140,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  watermarkIcon: {
    position: 'absolute',
    bottom: -15,
    right: -15,
    opacity: 0.1, // Transparan
    transform: [{ rotate: '-15deg' }],
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tallCardContent: {
    marginTop: 16,
  },
  bigNumber: {
    fontFamily: THEME.font.bold,
    fontSize: 34,
    letterSpacing: -1,
    marginBottom: 2,
  },
  softLabel: {
    fontFamily: THEME.font.medium,
    fontSize: 13,
  },

  // -- RIGHT COLUMN (Kanan) --
  rightColumn: {
    flex: 1,
    gap: 12, // Jarak antar kartu atas & bawah
    justifyContent: 'space-between',
  },
  shortCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 20, // Radius besar yang senada
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  shortCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  smallIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 12, // Squircle shape
    alignItems: 'center',
    justifyContent: 'center',
  },
  shortCardLabel: {
    fontFamily: THEME.font.medium,
    fontSize: 12.5,
  },
  shortCardNumber: {
    fontFamily: THEME.font.bold,
    fontSize: 20,
    letterSpacing: -0.5,
  },
});
