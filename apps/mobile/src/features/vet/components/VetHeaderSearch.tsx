import React from 'react';
import { StyleSheet, View, Text, TextInput, Pressable, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

export const FILTER_CATEGORIES = [
  { id: 'all', label: 'Semua', icon: 'apps-outline' },
  { id: 'emergency', label: 'IGD 24 Jam', icon: 'flash' },
  { id: 'open_now', label: 'Buka Sekarang', icon: 'time-outline' },
  { id: 'cat_specialist', label: 'Spesialis Kucing', icon: 'paw' },
  { id: 'surgery_lab', label: 'Bedah & Lab', icon: 'medkit-outline' },
  { id: 'exotic', label: 'Satwa Eksotis', icon: 'leaf-outline' },
];

interface VetHeaderSearchProps {
  locationLabel: string;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  onBack: () => void;
  onRecenterGPS: () => void;
}

export function VetHeaderSearch({
  locationLabel,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  onBack,
  onRecenterGPS,
}: VetHeaderSearchProps) {
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');

  return (
    <SafeAreaView edges={['top']} style={styles.topOverlay} pointerEvents="box-none">
      <View style={styles.searchHeaderWrapper}>
        <View style={styles.titleRow}>
          <Pressable
            onPress={() => {
              Haptics.selectionAsync();
              onBack();
            }}
            style={[styles.backButton, { backgroundColor: cardBg, borderColor: borderDefault }]}
            hitSlop={10}
          >
            <Ionicons name="arrow-back" size={18} color={textColor} />
          </Pressable>
          <View>
            <Text style={[styles.pageTitle, { color: textColor }]}>Cari Klinik & Vet</Text>
            <View style={styles.myLocationBadge}>
              <View style={styles.greenLiveDot} />
              <Text style={[styles.myLocationText, { color: textSecondary }]}>
                {locationLabel}
              </Text>
            </View>
          </View>
        </View>

        <View style={[styles.searchBar, { backgroundColor: cardBg, borderColor: borderDefault }]}>
          <TextInput
            style={[styles.searchInput, { color: textColor }]}
            placeholder="Cari nama klinik, jalan, atau dokter..."
            placeholderTextColor={textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 ? (
            <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
              <Ionicons name="close-circle" size={18} color={textSecondary} />
            </Pressable>
          ) : (
            <Ionicons name="search" size={18} color={textSecondary} />
          )}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterChipsRow}
        >
          {FILTER_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <Pressable
                key={cat.id}
                onPress={() => {
                  Haptics.selectionAsync();
                  setSelectedCategory(cat.id);
                }}
                style={[
                  styles.filterChip,
                  {
                    backgroundColor: isSelected ? '#059669' : cardBg,
                    borderColor: isSelected ? '#059669' : borderDefault,
                  },
                ]}
              >
                <Ionicons
                  name={cat.icon as any}
                  size={13}
                  color={isSelected ? '#FFFFFF' : textSecondary}
                />
                <Text
                  style={[
                    styles.filterChipText,
                    { color: isSelected ? '#FFFFFF' : textColor },
                  ]}
                >
                  {cat.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <Pressable
        style={[styles.myLocationFab, { backgroundColor: cardBg, borderColor: borderDefault }]}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          onRecenterGPS();
        }}
        hitSlop={8}
      >
        <Ionicons name="navigate" size={18} color="#2563EB" />
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  topOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    zIndex: 20,
  },
  searchHeaderWrapper: { gap: 8 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageTitle: { fontFamily: THEME.font.bold, fontSize: 17, letterSpacing: -0.3 },
  myLocationBadge: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  greenLiveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#10B981' },
  myLocationText: { fontFamily: THEME.font.medium, fontSize: 11 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    borderRadius: 14,
    borderWidth: 1.2,
    paddingHorizontal: 14,
    gap: 10,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 10 },
      android: { elevation: 3 },
    }),
  },
  searchInput: { flex: 1, fontFamily: THEME.font.medium, fontSize: 13 },
  filterChipsRow: { gap: 8, paddingVertical: 2 },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 3 },
      android: { elevation: 2 },
    }),
  },
  filterChipText: { fontFamily: THEME.font.bold, fontSize: 11 },
  myLocationFab: {
    position: 'absolute',
    right: 16,
    bottom: -54,
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1.2,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.15, shadowRadius: 6 },
      android: { elevation: 4 },
    }),
  },
});
