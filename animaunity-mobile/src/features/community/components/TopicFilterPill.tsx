// features/community/components/TopicFilterPill.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard'; // Menggunakan Clean Card adaptif kita
import { useThemeColor } from '@/hooks/useThemeColor';
import { TopicFilter } from '../hooks/useCommunity';

interface TopicFilterPillProps {
  type: TopicFilter;
  label: string;
  shadowColor?: string; // Dipertahankan opsional agar kompatibel dengan pemanggilan file induk
  isSelected: boolean;
  onPress: () => void;
}

export function TopicFilterPill({ label, isSelected, onPress }: TopicFilterPillProps) {
  // MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware)
  const textSecondary     = useThemeColor({}, 'textSecondary');
  const cardBg            = useThemeColor({}, 'card');
  const borderDefault     = useThemeColor({}, 'border');
  const primaryTint       = useThemeColor({}, 'tint'); // Forest Green (#1A4D33) sebagai aksen aktif

  // Konfigurasi State Gaya Dinamis
  const activeBg          = isSelected ? primaryTint : cardBg;
  const activeBorder      = isSelected ? 'transparent' : borderDefault;
  const activeTextColor   = isSelected ? '#FFFFFF' : textSecondary;

  return (
    <View style={styles.filterWrap}>
      <BentoCard 
        bg={activeBg} 
        borderColor={activeBorder} 
        radius={THEME.border.pillRadius} // Menggunakan bulat kapsul elips penuh sesuai cetakan baru
        noShadow={true} // Filter pill tampak jauh lebih mewah berkelas tanpa bayangan (flat sleek design)
        style={styles.filterPill}
        onPress={onPress}
      >
        <Text style={[styles.filterText, { color: activeTextColor }]}>
          {label}
        </Text>
      </BentoCard>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - ALIGNED FOR PREMIUM CLEAN SPATIAL RHYTHM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  filterWrap: { 
    marginRight: 8, // Mengencangkan jarak sela antar kapsul agar mengalir rapi
  },
  filterPill: { 
    paddingHorizontal: 16, 
    paddingVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterText: { 
    fontFamily: THEME.font.bold, // Menyingkirkan tipe font terminal monospaced kaku yang melelahkan mata
    fontSize: 13, 
    letterSpacing: -0.1,
  },
});
