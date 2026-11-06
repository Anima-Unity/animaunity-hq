import React from 'react';
import { StyleSheet, ScrollView, Pressable, Text } from 'react-native';
import * as Haptics from 'expo-haptics';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { MedicalRecordType } from '../types';

export type CategoryFilter = 'ALL' | MedicalRecordType;

interface MedicalFilterTabsProps {
  selectedFilter: CategoryFilter;
  onSelectFilter: (filter: CategoryFilter) => void;
}

const FILTER_ITEMS: { key: CategoryFilter; label: string }[] = [
  { key: 'ALL', label: 'Semua Log' },
  { key: 'VACCINE', label: 'Vaksin' },
  { key: 'CHECKUP', label: 'Kontrol Rutin' },
  { key: 'TREATMENT', label: 'Pengobatan' },
  { key: 'SURGERY', label: 'Operasi / Steril' },
  { key: 'WEIGHT', label: 'Timbangan' },
];

export function MedicalFilterTabs({ selectedFilter, onSelectFilter }: MedicalFilterTabsProps) {
  const cardBg = useThemeColor({}, 'card');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const primaryTint = useThemeColor({}, 'tint');

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
      {FILTER_ITEMS.map((tab) => {
        const isActive = selectedFilter === tab.key;
        return (
          <Pressable
            key={tab.key}
            onPress={() => {
              Haptics.selectionAsync();
              onSelectFilter(tab.key);
            }}
            style={[
              styles.filterPill,
              { backgroundColor: cardBg, borderColor: borderDefault },
              isActive && { backgroundColor: primaryTint, borderColor: primaryTint },
            ]}
          >
            <Text style={[styles.filterPillText, { color: isActive ? '#FFF' : textSecondary }]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  filterScroll: { gap: 8, paddingVertical: 2 },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 99,
    borderWidth: 1,
  },
  filterPillText: { fontFamily: THEME.font.bold, fontSize: 11 },
});
