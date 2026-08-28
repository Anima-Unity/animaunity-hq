// file: @/features/animal/components/PetSearchAndFilter.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { THEME } from '@/constants/Theme';
import { ThemeColors } from '@/features/animal/types';

export type FilterTab = 'ALL' | 'REGISTERED' | 'ADOPTED';

// 1. Ekstrak konstan ke luar komponen agar tidak di-recreate setiap re-render
const TABS: FilterTab[] = ['ALL', 'REGISTERED', 'ADOPTED'];
const TAB_LABELS: Record<FilterTab, string> = {
  ALL: 'All Pets',
  REGISTERED: 'My Own',
  ADOPTED: 'Adopted',
};

interface PetSearchAndFilterProps {
  searchQuery: string;
  onSearchChange: (text: string) => void;
  activeTab: FilterTab;
  onTabChange: (tab: FilterTab) => void;
  colors: ThemeColors;
  cardShadow: StyleProp<ViewStyle>; // 2. Ganti tipe 'any' dengan tipe bawaan React Native
}

export default function PetSearchAndFilter({
  searchQuery,
  onSearchChange,
  activeTab,
  onTabChange,
  colors,
  cardShadow,
}: PetSearchAndFilterProps) {
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const handleClearSearch = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onSearchChange('');
  };

  const handleTabPress = (tab: FilterTab) => {
    // Cegah trigger onTabChange & Haptic kalau tab yang ditekan sudah aktif
    if (activeTab === tab) return; 
    
    Haptics.selectionAsync();
    onTabChange(tab);
  };

  return (
    <View style={styles.controlsSection}>
      {/* --- Search Box --- */}
      <View
        style={[
          styles.searchBox,
          {
            backgroundColor: colors.cardBg,
            borderColor: isSearchFocused ? colors.primaryTint : colors.border,
          },
        ]}
      >
        <Ionicons
          name="search-outline"
          size={18}
          color={isSearchFocused ? colors.primaryTint : colors.textSecondary}
        />
        <TextInput
          placeholder="Search by name, breed, or ID..."
          placeholderTextColor={colors.textSecondary}
          style={[styles.searchInput, { color: colors.text }]}
          value={searchQuery}
          onChangeText={onSearchChange}
          onFocus={() => setIsSearchFocused(true)}
          onBlur={() => setIsSearchFocused(false)}
          returnKeyType="search" // 3. Ubah tombol enter di keyboard menjadi icon "Search"
          autoCorrect={false}
          accessibilityLabel="Search pets input"
        />
        {searchQuery.length > 0 && (
          <Pressable
            onPress={handleClearSearch}
            hitSlop={12} // 4. Perbesar area tap (hitSlop) agar lebih mudah ditekan
            accessibilityRole="button"
            accessibilityLabel="Clear search"
          >
            <Ionicons name="close-circle" size={18} color={colors.textSecondary} />
          </Pressable>
        )}
      </View>

      {/* --- Tab Bar --- */}
      <View style={[styles.tabBar, { backgroundColor: colors.subtleBgPrimary }]}>
        {TABS.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <Pressable
              key={tab}
              style={[
                styles.tabChip,
                isActive && { backgroundColor: colors.cardBg },
                isActive && cardShadow,
              ]}
              onPress={() => handleTabPress(tab)}
              accessibilityRole="tab" // 5. Tambahkan aksesibilitas untuk screen reader (VoiceOver/TalkBack)
              accessibilityState={{ selected: isActive }}
            >
              <Text
                style={[
                  styles.tabChipText,
                  { color: isActive ? colors.primaryTint : colors.textSecondary },
                ]}
              >
                {TAB_LABELS[tab]}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  controlsSection: { 
    paddingHorizontal: THEME.container.padding, 
    marginTop: THEME.spacing.lg 
  },
  searchBox: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    height: 46, 
    paddingHorizontal: THEME.spacing.sm + THEME.spacing.xs, 
    borderRadius: THEME.border.smallRadius, 
    borderWidth: THEME.border.width, 
    gap: THEME.spacing.xs + 2 
  },
  searchInput: { 
    flex: 1, 
    fontFamily: THEME.font.medium, 
    fontSize: 14 // Sedikit diperbesar dari 13 agar lebih legible
  },
  tabBar: { 
    flexDirection: 'row', 
    borderRadius: THEME.border.pillRadius, 
    padding: 4, 
    marginTop: THEME.spacing.sm + THEME.spacing.xs 
  },
  tabChip: { 
    flex: 1, 
    alignItems: 'center', 
    paddingVertical: THEME.spacing.xs + 2, 
    borderRadius: THEME.border.pillRadius 
  },
  tabChipText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 12 
  },
});
