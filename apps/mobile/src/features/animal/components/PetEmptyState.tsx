// file: @/features/animal/components/PetEmptyState.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';
import { ThemeColors } from '@/features/animal/types';

interface PetEmptyStateProps {
  type: 'no-pets' | 'not-found';
  colors: ThemeColors;
}

export default function PetEmptyState({ type, colors }: PetEmptyStateProps) {
  const isNotFound = type === 'not-found';
  const icon = isNotFound ? 'search-outline' : 'paw-outline';
  const title = isNotFound ? 'No Pets Found' : 'No Pets Here Yet!';
  const subtitle = isNotFound 
    ? 'Double-check the spelling or try searching with a different name, breed, or microchip ID.'
    : 'Add your first fur baby to start keeping track of their digital passport and medical records.';

  return (
    <View style={styles.emptyState}>
      <View style={[styles.emptyIconWrap, { backgroundColor: colors.subtleBgPrimary }]}>
        <Ionicons name={icon} size={22} color={colors.primaryTint} />
      </View>
      <Text style={[styles.emptyTitle, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  emptyState: { alignItems: 'center', paddingTop: THEME.spacing.xl, paddingHorizontal: THEME.spacing.lg, gap: THEME.spacing.xs },
  emptyIconWrap: { width: 52, height: 52, borderRadius: THEME.border.radius, alignItems: 'center', justifyContent: 'center', marginBottom: THEME.spacing.xs },
  emptyTitle: { fontFamily: THEME.font.bold, fontSize: 14, marginTop: THEME.spacing.xs },
  emptySubtitle: { fontFamily: THEME.font.regular, fontSize: 12, textAlign: 'center', maxWidth: 260 },
});
