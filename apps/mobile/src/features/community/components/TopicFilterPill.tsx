import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';
import { TopicFilter } from '../hooks/useCommunity';

interface TopicFilterPillProps {
  type: TopicFilter;
  label: string;
  shadowColor: string;
  isSelected: boolean;
  onPress: () => void;
}

export function TopicFilterPill({ type, label, shadowColor, isSelected, onPress }: TopicFilterPillProps) {
  return (
    <View style={styles.filterWrap}>
      <BentoCard 
        bg={isSelected ? PALETTE.ink : PALETTE.card} 
        shadowBg={shadowColor} 
        radius={20} 
        style={styles.filterPill}
        onPress={onPress}
      >
        <Text style={[styles.filterText, { color: isSelected ? '#FFFFFF' : PALETTE.ink }]}>
          {label}
        </Text>
      </BentoCard>
    </View>
  );
}

const styles = StyleSheet.create({
  filterWrap: { marginRight: 12, paddingBottom: 8 },
  filterPill: { paddingHorizontal: 14, paddingVertical: 8 },
  filterText: { fontFamily: THEME.font.monoBold, fontSize: 10, letterSpacing: 0.5 },
});
