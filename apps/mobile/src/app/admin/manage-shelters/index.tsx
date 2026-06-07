// src/app/admin/manage-shelters/index.tsx
import React from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
  SafeAreaView,
  Pressable,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { BentoCard } from '@/components/ui';

// ─── Mock Types (ganti dengan types & hook aktual) ────────────────────────────
interface ShelterResponse {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  city: string | null;
  country: string | null;
  is_verified: boolean;
  deleted_at: string | null;
}

const MOCK_SHELTERS: ShelterResponse[] = [
  { id: 'a1b2c3d4-0000-0000-0000-000000000001', name: 'Paws & Hope Shelter', email: 'paws@shelter.id', phone: '081234567890', city: 'Jakarta', country: 'Indonesia', is_verified: true, deleted_at: null },
  { id: 'a1b2c3d4-0000-0000-0000-000000000002', name: 'Furry Friends House', email: 'furry@friends.id', phone: '082345678901', city: 'Bandung', country: 'Indonesia', is_verified: false, deleted_at: null },
  { id: 'a1b2c3d4-0000-0000-0000-000000000003', name: 'Anima Rescue Center', email: 'rescue@anima.id', phone: null, city: 'Surabaya', country: 'Indonesia', is_verified: true, deleted_at: null },
  { id: 'a1b2c3d4-0000-0000-0000-000000000004', name: 'Safe Haven Pets', email: 'safe@haven.id', phone: '083456789012', city: 'Yogyakarta', country: 'Indonesia', is_verified: false, deleted_at: '2024-12-01T00:00:00Z' },
];

// ─── Screen ───────────────────────────────────────────────────────────────────
export default function ManageSheltersScreen() {
  // ----- THEME -----
  const textColor          = useThemeColor({}, 'text');
  const cardBg             = useThemeColor({}, 'card');
  const borderColor        = useThemeColor({}, 'border');
  const paperBg            = useThemeColor({}, 'background');
  const accentColor        = useThemeColor({}, 'accent');
  const textSecondaryColor = useThemeColor({}, 'textSecondary');
  const textSubtleAccent   = useThemeColor({}, 'subtleTextAccent');
  const subtleBgSuccess    = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgAccent     = useThemeColor({}, 'subtleBgAccent');
  const textSuccessColor   = useThemeColor({}, 'subtleTextSuccess');

  // ----- MOCK STATE (ganti dengan hook aktual) -----
  const shelters = MOCK_SHELTERS;
  const loading  = false;
  const error    = null;
  const refetch  = () => {};

  const handleShelterPress = (shelterName: string, isVerified: boolean) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Alert.alert(
      'MANAGE_SHELTER_NODE',
      `Tindakan untuk shelter: ${shelterName}`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: isVerified ? 'Cabut Verifikasi' : 'Verifikasi Shelter',
          onPress: () => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            Alert.alert('SUCCESS', 'Status shelter berhasil diubah (Mock).');
          },
        },
        {
          text: 'Hapus Shelter',
          style: 'destructive',
          onPress: () =>
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error),
        },
      ]
    );
  };

  // ----- LOADING STATE -----
  if (loading && (!shelters || shelters.length === 0)) {
    return (
      <View style={[styles.center, { backgroundColor: paperBg }]}>
        <ActivityIndicator size="large" color={textColor} />
        <Text style={[styles.loadingText, { color: textSecondaryColor }]}>
          SYNCHRONIZING SHELTER DATABASE...
        </Text>
      </View>
    );
  }

  // ----- ERROR STATE -----
  if (error && (!shelters || shelters.length === 0)) {
    return (
      <View style={[styles.center, { backgroundColor: paperBg }]}>
        <Ionicons name="alert-circle-sharp" size={44} color={accentColor} style={{ marginBottom: 12 }} />
        <Text style={[styles.errorText, { color: textColor }]}>INTEGRATION_ERROR</Text>
        <Text style={[styles.errorDetail, { color: textSecondaryColor }]}>{error}</Text>
      </View>
    );
  }

  // ----- MAIN RENDER -----
  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: paperBg }]}
      edges={['left', 'right', 'bottom']}
    >
      <FlatList
        data={shelters}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: THEME.spacing.sm }} />}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={refetch}
            tintColor={textColor}
            colors={[borderColor]}
          />
        }
        ListEmptyComponent={
          <View style={[styles.emptyStateContainer, { backgroundColor: cardBg, borderColor, borderWidth: THEME.border.width }]}>
            <Ionicons name="alert-circle-sharp" size={44} color={accentColor} />
            <Text style={[styles.emptyText, { color: textColor }]}>NO SHELTER RECORDS</Text>
            <Text style={[styles.emptySubText, { color: textSecondaryColor }]}>
              Server data array returned empty or authorization link dropped.
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const isDeleted    = !!item.deleted_at;
          const isVerified   = item.is_verified;

          // Badge verifikasi
          const verifiedBg  = isVerified ? subtleBgSuccess : subtleBgAccent;
          const verifiedTxt = isVerified ? textSuccessColor : textSubtleAccent;
          const verifiedLabel = isVerified ? '✓ Verified' : 'Unverified';

          // Badge status aktif/deleted
          const statusBg  = isDeleted ? subtleBgAccent : subtleBgSuccess;
          const statusTxt = isDeleted ? textSubtleAccent : textSuccessColor;
          const statusLabel = isDeleted ? 'Deleted' : 'Active';

          return (
            <Pressable
              onPress={() => handleShelterPress(item.name, item.is_verified)}
              style={({ pressed }) => [pressed && styles.cardPressedEffect]}
            >
              <BentoCard
                bg={cardBg}
                shadowBg={borderColor}
                radius={THEME.border.radius}
                style={[styles.card, { borderWidth: THEME.border.width, borderColor }]}
              >
                {/* KIRI: Info utama */}
                <View style={styles.infoSection}>
                  <Text style={[styles.primaryText, { color: textColor }]} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={[styles.secondaryText, { color: textSecondaryColor }]} numberOfLines={1}>
                    {item.email}
                  </Text>

                  {/* Lokasi */}
                  <View style={styles.metaRow}>
                    <Ionicons name="location-sharp" size={10} color={textSecondaryColor} />
                    <Text style={[styles.metaText, { color: textSecondaryColor }]} numberOfLines={1}>
                      {[item.city, item.country].filter(Boolean).join(', ') || 'Lokasi tidak tersedia'}
                    </Text>
                  </View>

                  {/* Phone */}
                  <View style={styles.metaRow}>
                    <Ionicons name="call-sharp" size={10} color={textSecondaryColor} />
                    <Text style={[styles.metaText, { color: textSecondaryColor }]}>
                      {item.phone || 'Tidak ada nomor'}
                    </Text>
                  </View>

                  {/* UUID chip */}
                  <View style={[styles.idChip, { backgroundColor: paperBg, borderColor }]}>
                    <Text style={[styles.idText, { color: textColor }]}>
                      UUID: {item.id.substring(0, 8).toUpperCase()}
                    </Text>
                  </View>
                </View>

                {/* KANAN: Badge */}
                <View style={styles.badgeSection}>
                  <View style={[styles.badge, { backgroundColor: verifiedBg, borderColor: verifiedTxt }]}>
                    <Text style={[styles.badgeText, { color: verifiedTxt }]}>{verifiedLabel}</Text>
                  </View>
                  <View style={[styles.badge, { backgroundColor: statusBg, borderColor: statusTxt }]}>
                    <Text style={[styles.badgeText, { color: statusTxt }]}>{statusLabel}</Text>
                  </View>
                </View>
              </BentoCard>
            </Pressable>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  loadingText: { fontFamily: THEME.font.monoBold, fontSize: 11, letterSpacing: 0.2, marginTop: 12 },
  errorText: { fontFamily: THEME.font.bold, fontSize: 18, letterSpacing: -0.3, marginBottom: 4 },
  errorDetail: { fontFamily: THEME.font.mono, fontSize: 12, textAlign: 'center' },

  listContainer: {
    paddingHorizontal: THEME.spacing.md,
    paddingTop: THEME.spacing.md,
    paddingBottom: 100,
  },

  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.sm + 2,
  },
  cardPressedEffect: {
    opacity: 0.85,
    transform: [{ scale: 0.985 }],
  },

  infoSection: { flex: 1, marginRight: 12, gap: 3, justifyContent: 'center' },
  primaryText: { fontFamily: THEME.font.bold, fontSize: 15, letterSpacing: -0.3 },
  secondaryText: { fontFamily: THEME.font.mono, fontSize: 11 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 1 },
  metaText: { fontFamily: THEME.font.mono, fontSize: 10, flex: 1 },
  idChip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderWidth: 1,
    borderRadius: 3,
    marginTop: 3,
  },
  idText: { fontFamily: THEME.font.monoBold, fontSize: 9 },

  badgeSection: { width: 80, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', gap: 5 },
  badge: { paddingHorizontal: 6, paddingVertical: 4, borderRadius: 6, borderWidth: 1.5, width: 76, alignItems: 'center' },
  badgeText: { fontFamily: THEME.font.bold, fontSize: 10, letterSpacing: 0.3 },

  emptyStateContainer: {
    paddingVertical: THEME.spacing.xl,
    paddingHorizontal: THEME.spacing.md,
    borderRadius: THEME.border.radius,
    alignItems: 'center',
    justifyContent: 'center',
    gap: THEME.spacing.sm,
  },
  emptyText: { fontFamily: THEME.font.bold, fontSize: 14, letterSpacing: 0.2, marginTop: 4 },
  emptySubText: { fontFamily: THEME.font.mono, fontSize: 10, lineHeight: 14, textAlign: 'center', maxWidth: '80%' },
});
