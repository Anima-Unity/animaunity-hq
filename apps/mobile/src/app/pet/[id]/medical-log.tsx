import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Pressable,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useAlertStore } from '@/store/useAlertStore';
import { useNotificationStore } from '@/store/useNotificationStore';
import { animalApi } from '@/features/animal/services/animalApi';
import { PetProfile, MedicalRecord, CreateMedicalRecordPayload } from '@/features/animal/types';

import { MedicalSummaryCard } from '@/features/animal/components/MedicalSummaryCard';
import { MedicalFilterTabs, CategoryFilter } from '@/features/animal/components/MedicalFilterTabs';
import { MedicalRecordCard } from '@/features/animal/components/MedicalRecordCard';
import { CreateMedicalRecordModal } from '@/features/animal/components/CreateMedicalRecordModal';

export default function PetMedicalLogScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const showAlert = useAlertStore((state) => state.showAlert);
  const hideAlert = useAlertStore((state) => state.hideAlert);
  const addNotification = useNotificationStore((state) => state.addNotification);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [pet, setPet] = useState<PetProfile | null>(null);
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<CategoryFilter>('ALL');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Theme Tokens
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const dividerColor = useThemeColor({}, 'divider');
  const primaryTint = useThemeColor({}, 'tint');
  const appBackground = useThemeColor({}, 'background');

  const fetchData = useCallback(async () => {
    if (!id) return;
    try {
      const [petData, recordsData] = await Promise.all([
        animalApi.getPetById(id),
        animalApi.getMedicalRecords(id).catch(() => []),
      ]);
      setPet(petData);
      setRecords(recordsData.length > 0 ? recordsData : (petData.medicalRecords || []));
    } catch (err: any) {
      showAlert({
        type: 'error',
        title: 'GAGAL MEMUAT',
        message: err?.response?.data?.message || 'Gagal memuat data rekam medis.',
        buttons: [{ text: 'Kembali', variant: 'primary', onPress: () => { hideAlert(); router.back(); } }],
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [id, showAlert, hideAlert, router]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  const filteredRecords = useMemo(() => {
    if (selectedFilter === 'ALL') return records;
    return records.filter((r) => r.type === selectedFilter);
  }, [records, selectedFilter]);

  const latestVaccine = useMemo(() => {
    return records.find((r) => r.type === 'VACCINE');
  }, [records]);

  const nextUpcomingSchedule = useMemo(() => {
    const withDueDate = records.filter((r) => Boolean(r.nextDueDate));
    return withDueDate.length > 0 ? withDueDate[0] : null;
  }, [records]);

  const handleCreateRecord = async (payload: CreateMedicalRecordPayload) => {
    if (!id) return;
    try {
      setSaving(true);
      const savedRecord = await animalApi.createMedicalRecord(id, payload);
      setRecords((prev) => [savedRecord, ...prev]);

      if (payload.nextDueDate && addNotification) {
        addNotification({
          id: `med-${Date.now()}`,
          title: `Pengingat Medis: ${pet?.name || 'Anabul'}`,
          message: `Jadwal ${payload.title} dijadwalkan pada ${payload.nextDueDate}.`,
          type: 'INFO',
          createdAt: new Date().toISOString(),
          isRead: false,
        });
      }

      setIsAddModalOpen(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      showAlert({
        type: 'success',
        title: 'LOG TERCATAT',
        message: 'Rekam medis baru berhasil disimpan dan disinkronkan.',
        buttons: [{ text: 'Selesai', variant: 'primary', onPress: hideAlert }],
      });
    } catch (err: any) {
      showAlert({
        type: 'error',
        title: 'GAGAL MENYIMPAN',
        message: err?.response?.data?.message || 'Gagal menyimpan rekam medis.',
        buttons: [{ text: 'OK', variant: 'primary', onPress: hideAlert }],
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteRecord = (recordId: string) => {
    if (!id) return;
    showAlert({
      type: 'warning',
      title: 'HAPUS REKAM MEDIS',
      message: 'Apakah Anda yakin ingin menghapus catatan rekam medis ini?',
      buttons: [
        { text: 'Batal', variant: 'secondary', onPress: hideAlert },
        {
          text: 'Hapus',
          variant: 'danger',
          onPress: async () => {
            hideAlert();
            try {
              await animalApi.deleteMedicalRecord(id, recordId);
              setRecords((prev) => prev.filter((r) => r.id !== recordId));
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            } catch (err: any) {
              showAlert({
                type: 'error',
                title: 'GAGAL MENGHAPUS',
                message: err?.response?.data?.message || 'Gagal menghapus rekam medis.',
                buttons: [{ text: 'OK', variant: 'primary', onPress: hideAlert }],
              });
            }
          },
        },
      ],
    });
  };

  if (loading || !pet) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: appBackground }]}>
        <ActivityIndicator size="large" color={primaryTint} />
        <Text style={[styles.loadingText, { color: textSecondary }]}>Menyiapkan rekam medis...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
      {/* HEADER BAR */}
      <View style={[styles.headerBar, { borderBottomColor: dividerColor }]}>
        <Pressable
          onPress={() => {
            Haptics.selectionAsync();
            router.back();
          }}
          style={[styles.backBtn, { backgroundColor: cardBg, borderColor: borderDefault }]}
          hitSlop={10}
        >
          <Ionicons name="arrow-back" size={18} color={textColor} />
        </Pressable>
        <View style={styles.headerTitleWrap}>
          <Text style={[styles.headerTitle, { color: textColor }]}>Rekam Medis & Vaksin</Text>
          <Text style={[styles.headerSub, { color: textSecondary }]}>
            {pet.name} · #{pet.microchipId || pet.id.slice(0, 8).toUpperCase()}
          </Text>
        </View>
        <Pressable
          onPress={() => {
            Haptics.selectionAsync();
            setIsAddModalOpen(true);
          }}
          style={[styles.addBtn, { backgroundColor: primaryTint }]}
        >
          <Ionicons name="add" size={20} color="#FFF" />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={primaryTint} />}
      >
        <MedicalSummaryCard
  latestVaccine={latestVaccine}
  nextUpcomingSchedule={nextUpcomingSchedule}
  totalRecordsCount={records.length}
/>


        <MedicalFilterTabs selectedFilter={selectedFilter} onSelectFilter={setSelectedFilter} />

        <View style={styles.sectionHeaderRow}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Riwayat Tindakan</Text>
          <Text style={[styles.sectionCounter, { color: textSecondary }]}>{filteredRecords.length} Catatan</Text>
        </View>

        {filteredRecords.length === 0 ? (
          <View style={[styles.emptyContainer, { backgroundColor: cardBg, borderColor: borderDefault }]}>
            <Ionicons name="medkit-outline" size={32} color={textSecondary} />
            <Text style={[styles.emptyTitle, { color: textColor }]}>Belum Ada Catatan Medis</Text>
            <Text style={[styles.emptySub, { color: textSecondary }]}>
              Ketuk tombol (+) di pojok kanan atas untuk menambahkan log vaksin atau kontrol dokter.
            </Text>
          </View>
        ) : (
          <View style={styles.timelineList}>
            {filteredRecords.map((item, index) => (
              <MedicalRecordCard
                key={item.id || index}
                item={item}
                isLast={index === filteredRecords.length - 1}
                onDelete={handleDeleteRecord}
              />
            ))}
          </View>
        )}
      </ScrollView>

      <CreateMedicalRecordModal
        visible={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleCreateRecord}
        saving={saving}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 12, fontFamily: THEME.font.medium, fontSize: 14 },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: THEME.container.padding,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleWrap: { alignItems: 'center' },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 15.5 },
  headerSub: { fontFamily: THEME.font.medium, fontSize: 11, marginTop: 1 },
  addBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: { padding: THEME.container.padding, gap: 16 },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontFamily: THEME.font.bold, fontSize: 14.5, letterSpacing: -0.2 },
  sectionCounter: { fontFamily: THEME.font.medium, fontSize: 12 },
  emptyContainer: {
    padding: 24,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    gap: 8,
  },
  emptyTitle: { fontFamily: THEME.font.bold, fontSize: 14 },
  emptySub: { fontFamily: THEME.font.regular, fontSize: 12, textAlign: 'center', lineHeight: 17 },
  timelineList: { gap: 10 },
});