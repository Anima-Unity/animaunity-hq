// file: @/features/animal/components/PetSearchAndFilter.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { THEME } from '@/constants/Theme';
import { ThemeColors } from '@/features/animal/types';

export type FilterTab = 'ALL' | 'REGISTERED' | 'ADOPTED';

const TABS: { key: FilterTab; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'ALL', label: 'Semua Anabul', icon: 'apps-outline' },
  { key: 'REGISTERED', label: 'Peliharaan', icon: 'shield-checkmark-outline' },
  { key: 'ADOPTED', label: 'Adopsi', icon: 'heart-outline' },
];

interface PetSearchAndFilterProps {
  searchQuery: string;
  onSearchChange: (text: string) => void;
  activeTab: FilterTab;
  onTabChange: (tab: FilterTab) => void;
  colors: ThemeColors;
  cardShadow?: StyleProp<ViewStyle>;
}

export default function PetSearchAndFilter({
  searchQuery,
  onSearchChange,
  activeTab,
  onTabChange,
  colors,
}: PetSearchAndFilterProps) {
  const [isFocused, setIsFocused] = useState(false);

  const handleClear = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onSearchChange('');
  };

  const handleTabPress = (tab: FilterTab) => {
    if (activeTab === tab) return;
    Haptics.selectionAsync();
    onTabChange(tab);
  };

  return (
    <View style={styles.container}>
      {/* ── 1. MODERN FLOATING SEARCH INPUT ── */}
      <View
        style={[
          styles.searchWrapper,
          {
            backgroundColor: colors.cardBg,
            borderColor: isFocused
              ? colors.primaryTint
              : colors.borderDefault || 'rgba(0, 0, 0, 0.08)',
          },
          isFocused && styles.searchFocusedGlow,
        ]}
      >
        <View
          style={[
            styles.searchIconBox,
            { backgroundColor: isFocused ? colors.subtleBgPrimary : 'transparent' },
          ]}
        >
          <Ionicons
            name="search-outline"
            size={17}
            color={isFocused ? colors.primaryTint : colors.textSecondary}
          />
        </View>

        <TextInput
          placeholder="Cari nama, ras, atau microchip ID..."
          placeholderTextColor={colors.textSecondary}
          style={[styles.inputField, { color: colors.text }]}
          value={searchQuery}
          onChangeText={onSearchChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          returnKeyType="search"
          autoCorrect={false}
          accessibilityLabel="Kolom pencarian hewan"
        />

        {searchQuery.length > 0 && (
          <Pressable
            onPress={handleClear}
            hitSlop={10}
            style={styles.clearBtn}
            accessibilityRole="button"
            accessibilityLabel="Hapus pencarian"
          >
            <Ionicons name="close-circle" size={18} color={colors.textSecondary} />
          </Pressable>
        )}
      </View>

      {/* ── 2. 2026 PILL SEGMENTED CONTROL ── */}
      <View
        style={[
          styles.segmentedTrack,
          {
            backgroundColor: colors.subtleBgPrimary || 'rgba(16, 185, 129, 0.08)',
            borderColor: colors.borderDefault || 'transparent',
          },
        ]}
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <Pressable
              key={tab.key}
              style={({ pressed }) => [
                styles.segmentItem,
                isActive && [
                  styles.segmentItemActive,
                  {
                    backgroundColor: colors.cardBg,
                    borderColor: 'rgba(0, 0, 0, 0.04)',
                  },
                ],
                pressed && { opacity: 0.85 },
              ]}
              onPress={() => handleTabPress(tab.key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
            >
              <Ionicons
                name={tab.icon}
                size={13}
                color={isActive ? colors.primaryTint : colors.textSecondary}
              />
              <Text
                style={[
                  styles.segmentText,
                  {
                    color: isActive ? colors.primaryTint : colors.textSecondary,
                    fontFamily: isActive ? THEME.font.bold : THEME.font.medium,
                  },
                ]}
                numberOfLines={1}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: THEME.container.padding,
    marginTop: 18,
    gap: 12,
  },

  // ── SEARCH BAR ──
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderRadius: 18,
    borderWidth: 1.2,
    paddingHorizontal: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 1,
  },
  searchFocusedGlow: {
    shadowColor: '#10B981',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 2,
  },
  searchIconBox: {
    width: 28,
    height: 28,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  inputField: {
    flex: 1,
    fontFamily: THEME.font.medium,
    fontSize: 13.5,
    paddingVertical: 0,
  },
  clearBtn: {
    padding: 4,
  },

  // ── SEGMENTED CONTROL ──
  segmentedTrack: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: 4,
    borderWidth: 1,
  },
  segmentItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 8.5,
    borderRadius: 12,
  },
  segmentItemActive: {
    borderWidth: 1,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  segmentText: {
    fontSize: 12,
    letterSpacing: -0.1,
  },
});
