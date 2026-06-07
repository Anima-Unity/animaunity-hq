// src/app/admin/manage-vets/index.tsx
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
// Join doctor_profiles + users untuk name & email
interface VetResponse {
  id: string;           // doctor_profiles.id
  user_id: string;
  name: string;         // users.name (join)
  email: string;        // users.email (join)
  license_number: string;
  specialization: string | null;
  practice_address: string | null;
  status: 'PENDING' | 'ACTIVE' | 'REJECTED' | 'SUSPENDED';
  deleted_at: string | null;
}

const MOCK_VETS: VetResponse[] = [
  { id: 'v1b2c3d4-0000-0000-0000-000000000001', user_id: 'u1', name: 'drh. Siti Rahayu', email: 'siti.rahayu@vet.id', license_number: 'SIP-VET-001234', specialization: 'Bedah Hewan', practice_address: 'Jl. Sudirman No. 12, Jakarta', status: 'ACTIVE', deleted_at: null },
  { id: 'v1b2c3d4-0000-0000-0000-000000000002', user_id: 'u2', name: 'drh. Budi Santoso', email: 'budi.s@klinik.id', license_number: 'SIP-VET-005678', specialization: 'Dermatologi', practice_address: 'Jl. Gatot Subroto No. 45, Bandung', status: 'PENDING', deleted_at: null },
  { id: 'v1b2c3d4-0000-0000-0000-000000000003', user_id: 'u3', name: 'drh. Anisa Putri', email: 'anisa@animaclinic.id', license_number: 'SIP-VET-009012', specialization: 'Penyakit Dalam', practice_address: 'Jl. Diponegoro No. 8, Surabaya', status: 'ACTIVE', deleted_at: null },
  { id: 'v1b2c3d4-0000-0000-0000-000000000004', user_id: 'u4', name: 'drh. Rizky Pratama', email: 'rizky@vetcare.id', license_number: 'SIP-VET-003456', specialization: null, practice_address: null, status: 'REJECTED', deleted_at: null },
  { id: 'v1b2c3d4-0000-0000-0000-000000000005', user_id: 'u5', name: 'drh. Maya Indira', email: 'maya.indira@vet.id', license_number: 'SIP-VET-007890', specialization: 'Ortopedi', practice_address: 'Jl. Malioboro No. 22, Yogyakarta', status: 'SUSPENDED', deleted_at: null },
];

// ─── Status config ────────────────────────────────────────────────────────────
type VetStatus = 'PENDING' | 'ACTIVE' | 'REJECTED' | 'SUSPENDED';

function useStatusConfig(status: VetStatus) {
  const subtleBgSuccess  = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgAccent   = useThemeColor({}, 'subtleBgAccent');
  const subtleBgSecondary = useThemeColor({}, 'subtleBgSecondary');
  const subtleBgPrimary  = useThemeColor({}, 'subtleBgPrimary');
  const textSuccessColor = useThemeColor({}, 'subtleTextSuccess');
  const textSubtleAccent = useThemeColor({}, 'subtleTextAccent');
  const textSubtleSecondary = useThemeColor({}, 'subtleTextSecondary');
  const textSubtlePrimary = useThemeColor({}, 'subtleTextPrimary');

  const map: Record<VetStatus, { bg: string; txt: string; label: string }> = {
    ACTIVE:    { bg: subtleBgSuccess,   txt: textSuccessColor,    label: 'Active'    },
    PENDING:   { bg: subtleBgPrimary,   txt: textSubtlePrimary,   label: 'Pending'   },
    REJECTED:  { bg: subtleBgAccent,    txt: textSubtleAccent,    label: 'Rejected'  },
    SUSPENDED: { bg: subtleBgSecondary, txt: textSubtleSecondary, label: 'Suspended' },
  };

  return map[status] ?? map.PENDING;
}

// ─── Vet Card Item ────────────────────────────────────────────────────────────
function VetCardItem({
  item,
  onPress,
  colors,
}: {
  item: VetResponse;
  onPress: () => void;
  colors: {
    cardBg: string; borderColor: string; paperBg: string;
    textColor: string; textSecondaryColor: string;
  };
}) {
  const statusConfig = useStatusConfig(item.status);
  const { cardBg, borderColor, paperBg, textColor, textSecondaryColor } = colors;

  return (
    <Pressable
      onPress={onPress}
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

          {/* Spesialisasi */}
          <View style={styles.metaRow}>
            <Ionicons name="medkit-sharp" size={10} color={textSecondaryColor} />
            <Text style={[styles.metaText, { color: textSecondaryColor }]} numberOfLines={1}>
              {item.specialization || 'Umum'}
            </Text>
          </View>

          {/* Alamat praktik */}
          <View style={styles.metaRow}>
            <Ionicons name="location-sharp" size={10} color={textSecondaryColor} />
            <Text style={[styles.metaText, { color: textSecondaryColor }]} numberOfLines={1}>
              {item.practice_address || 'Alamat tidak tersedia'}
            </Text>
          </View>

          {/* Nomor lisensi chip */}
          <View style={[styles.idChip, { backgroundColor: paperBg, borderColor }]}>
            <Text style={[styles.idText, { color: textColor }]}>
              {item.license_number}
            </Text>
          </View>
        </View>

        {/* KANAN: Badge status */}
        <View style={styles.badgeSection}>
          <View style={[styles.badge, { backgroundColor: statusConfig.bg, borderColor: statusConfig.txt }]}>
            <Text style={[styles.badgeText, { color: statusConfig.txt }]}>
              {statusConfig.label}
            </Text>
          </View>
        </View>
      </BentoCard>
    </Pressable>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────
export default function ManageVetsScreen() {
  // ----- THEME -----
  const textColor          = useThemeColor({}, 'text');
  const cardBg             = useThemeColor({}, 'card');
  const borderColor        = useThemeColor({}, 'border');
  const paperBg            = useThemeColor({}, 'background');
  const accentColor        = useThemeColor({}, 'accent');
  const textSecondaryColor = useThemeColor({}, 'textSecondary');

  // ----- MOCK STATE (ganti dengan hook aktual) -----
  const vets    = MOCK_VETS;
  const loading = false;
  const error   = null;
  const refetch = () => {};

  const cardColors = { cardBg, borderColor, paperBg, textColor, textSecondaryColor };

  const handleVetPress = (vetName: string, status: VetStatus) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Alert.alert(
      'MANAGE_VET_NODE',
      `Tindakan untuk dokter: ${vetName}`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: status === 'ACTIVE' ? 'Suspend Dokter' : 'Aktifkan Dokter',
          onPress: () => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            Alert.alert('SUCCESS', 'Status dokter berhasil diubah (Mock).');
          },
        },
        {
          text: status === 'PENDING' ? 'Tolak Pengajuan' : 'Hapus Dokter',
          style: 'destructive',
          onPress: () =>
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error),
        },
      ]
    );
  };

  // ----- LOADING STATE -----
  if (loading && (!vets || vets.length === 0)) {
    return (
      <View style={[styles.center, { backgroundColor: paperBg }]}>
        <ActivityIndicator size="large" color={textColor} />
        <Text style={[styles.loadingText, { color: textSecondaryColor }]}>
          SYNCHRONIZING VET DATABASE...
        </Text>
      </View>
    );
  }

  // ----- ERROR STATE -----
  if (error && (!vets || vets.length === 0)) {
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
        data={vets}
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
            <Text style={[styles.emptyText, { color: textColor }]}>NO VET RECORDS</Text>
            <Text style={[styles.emptySubText, { color: textSecondaryColor }]}>
              Server data array returned empty or authorization link dropped.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <VetCardItem
            item={item}
            onPress={() => handleVetPress(item.name, item.status)}
            colors={cardColors}
          />
        )}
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
