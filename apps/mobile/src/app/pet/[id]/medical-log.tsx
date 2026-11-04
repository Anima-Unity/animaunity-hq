import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';

import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Pressable,
  ActivityIndicator,
  RefreshControl,
  Animated,
  Easing,
  LayoutAnimation,
  Platform,
  UIManager,
  AccessibilityInfo,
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
import { useUpcomingAppointment } from '@/features/animal/hooks/useUpcomingAppointment';

import { MedicalSummaryCard } from '@/features/animal/components/MedicalSummaryCard';
import { MedicalFilterTabs, CategoryFilter } from '@/features/animal/components/MedicalFilterTabs';
import { MedicalRecordCard } from '@/features/animal/components/MedicalRecordCard';
import { CreateMedicalRecordModal } from '@/features/animal/components/CreateMedicalRecordModal';
import { vetApi } from '@/features/vet/services/vetApi';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

/* ────────────────────────────────────────────────────────────
 * Gerak: entrance berurutan (fade + naik)
 * ──────────────────────────────────────────────────────────── */

function useReveal(trigger: boolean, index: number, reduceMotion: boolean) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!trigger) return;
    if (reduceMotion) {
      v.setValue(1);
      return;
    }
    const anim = Animated.timing(v, {
      toValue: 1,
      duration: 450,
      delay: index * 80,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    anim.start();
    return () => anim.stop();
  }, [trigger, index, reduceMotion, v]);

  return {
    opacity: v,
    transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [16, 0] }) }],
  };
}

/** Pembungkus tiap catatan: hanya animasi saat item baru muncul (key = id). */
function RecordReveal({
  index,
  reduceMotion,
  children,
}: {
  index: number;
  reduceMotion: boolean;
  children: React.ReactNode;
}) {
  const style = useReveal(true, 3 + Math.min(index, 8) * 0.75, reduceMotion);
  return <Animated.View style={style}>{children}</Animated.View>;
}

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
  const [rawAppointment, setRawAppointment] = useState<any | null>(null);

  // Hook untuk mengambil teks jadwal mendatang dari antrean klinik
  const { upcomingText, refetch: refetchUpcoming } = useUpcomingAppointment(id);

  // UI-only state
  const [reduceMotion, setReduceMotion] = useState(false);
  const [showTop, setShowTop] = useState(false);

  // Theme Tokens
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const dividerColor = useThemeColor({}, 'divider');
  const primaryTint = useThemeColor({}, 'tint');
  const appBackground = useThemeColor({}, 'background');

  /* ── Nilai animasi ── */
  const scrollRef = useRef<ScrollView>(null);
  const scrollY = useRef(new Animated.Value(0)).current;
  const topAnim = useRef(new Animated.Value(0)).current; // tombol "ke atas"
  const addPulse = useRef(new Animated.Value(0)).current; // ring tombol + saat kosong
  const skel = useRef(new Animated.Value(0)).current;

  const ready = !loading && !!pet;
  const headerReveal = useReveal(ready, 0, reduceMotion);
  const summaryReveal = useReveal(ready, 1, reduceMotion);
  const tabsReveal = useReveal(ready, 2, reduceMotion);
  const sectionReveal = useReveal(ready, 3, reduceMotion);

  /* Hormati pengaturan Reduce Motion sistem */
  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled().then((v) => {
      if (mounted) setReduceMotion(v);
    });
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => {
      mounted = false;
      sub.remove();
    };
  }, []);

  /* Skeleton berdenyut saat loading */
  useEffect(() => {
    if (!loading || reduceMotion) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(skel, { toValue: 1, duration: 750, useNativeDriver: true }),
        Animated.timing(skel, { toValue: 0, duration: 750, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [loading, reduceMotion, skel]);

  /* Tombol "ke atas" muncul setelah scroll cukup jauh */
  useEffect(() => {
    Animated.spring(topAnim, {
      toValue: showTop ? 1 : 0,
      tension: 140,
      friction: 12,
      useNativeDriver: true,
    }).start();
  }, [showTop, topAnim]);

  const onScroll = Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
    useNativeDriver: true,
    listener: (e: any) => {
      const next = e.nativeEvent.contentOffset.y > 360;
      setShowTop((prev) => (prev === next ? prev : next));
    },
  });

  /* Reflow halus saat daftar berubah (filter / tambah / hapus) */
  const smooth = useCallback(() => {
    if (reduceMotion) return;
    LayoutAnimation.configureNext(
      LayoutAnimation.create(220, LayoutAnimation.Types.easeInEaseOut, LayoutAnimation.Properties.opacity)
    );
  }, [reduceMotion]);

  const fetchData = useCallback(async () => {
    if (!id) return;
    try {
      const [petData, recordsData, allAppointments] = await Promise.all([
        animalApi.getPetById(id),
        animalApi.getMedicalRecords(id).catch(() => []),
        vetApi.getMyAppointments().catch(() => []),
      ]);
      setPet(petData);
      setRecords(recordsData.length > 0 ? recordsData : (petData.medicalRecords || []));

      // Cari appointment aktif untuk pet ini
      const matchedApt = allAppointments.find(
        (apt) => apt.petId === id && (apt.status === 'PENDING' || apt.status === 'CONFIRMED')
      );
      setRawAppointment(matchedApt || null);
    } catch (err: any) {
      showAlert({
        type: 'ERROR',
        title: 'GAGAL MEMUAT',
        message: err?.response?.data?.message || 'Gagal memuat data rekam medis.',
        buttons: [{ text: 'Kembali', onPress: () => { hideAlert(); router.back(); } }],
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
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setRefreshing(true);
    fetchData();
    refetchUpcoming();
  };

  const handleSelectFilter = (filter: CategoryFilter) => {
    smooth();
    setSelectedFilter(filter);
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

  /* Ring denyut pada tombol (+) hanya saat belum ada catatan sama sekali */
  const isEmptyAll = ready && records.length === 0;
  useEffect(() => {
    if (!isEmptyAll || reduceMotion) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(addPulse, {
          toValue: 1,
          duration: 1500,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(addPulse, { toValue: 0, duration: 0, useNativeDriver: true }),
        Animated.delay(700),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [isEmptyAll, reduceMotion, addPulse]);

  const handleCreateRecord = async (payload: CreateMedicalRecordPayload) => {
    if (!id) return;
    try {
      setSaving(true);
      const savedRecord = await animalApi.createMedicalRecord(id, payload);
      smooth();
      setRecords((prev) => [savedRecord, ...prev]);

      if (payload.nextDueDate && addNotification) {
        addNotification({
          id: `med-${Date.now()}`,
          title: `Pengingat Medis: ${pet?.name || 'Anabul'}`,
          body: `Jadwal ${payload.title} dijadwalkan pada ${payload.nextDueDate}.`,
          type: 'INFO',
        });
      }

      setIsAddModalOpen(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      showAlert({
        type: 'SUCCESS',
        title: 'LOG TERCATAT',
        message: 'Rekam medis baru berhasil disimpan dan disinkronkan.',
        buttons: [{ text: 'Selesai', onPress: hideAlert }],
      });
    } catch (err: any) {
      showAlert({
        type: 'ERROR',
        title: 'GAGAL MENYIMPAN',
        message: err?.response?.data?.message || 'Gagal menyimpan rekam medis.',
        buttons: [{ text: 'OK', onPress: hideAlert }],
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteRecord = (recordId: string) => {
    if (!id) return;
    showAlert({
      type: 'WARNING',
      title: 'HAPUS REKAM MEDIS',
      message: 'Apakah Anda yakin ingin menghapus catatan rekam medis ini?',
      buttons: [
        { text: 'Batal', onPress: hideAlert },
        {
          text: 'Hapus',
          onPress: async () => {
            hideAlert();
            try {
              await animalApi.deleteMedicalRecord(id, recordId);
              smooth();
              setRecords((prev) => prev.filter((r) => r.id !== recordId));
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            } catch (err: any) {
              showAlert({
                type: 'ERROR',
                title: 'GAGAL MENGHAPUS',
                message: err?.response?.data?.message || 'Gagal menghapus rekam medis.',
                buttons: [{ text: 'OK', onPress: hideAlert }],
              });
            }
          },
        },
      ],
    });
  };

  const openAddModal = () => {
    Haptics.selectionAsync();
    setIsAddModalOpen(true);
  };

  const scrollToTop = () => {
    Haptics.selectionAsync();
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  };

  /* ── Loading: skeleton yang meniru susunan layar ── */
  if (loading || !pet) {
    const skelOpacity = skel.interpolate({ inputRange: [0, 1], outputRange: [0.45, 1] });
    const block = { backgroundColor: borderDefault };
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: appBackground, paddingTop: insets.top + 12, padding: THEME.container.padding },
        ]}
      >
        <Animated.View style={[styles.skeletonWrap, { opacity: skelOpacity }]}>
          <View style={styles.skelHeaderRow}>
            <View style={[styles.skelBlock, { width: 36, height: 36, borderRadius: 12 }, block]} />
            <View style={{ alignItems: 'center', gap: 6 }}>
              <View style={[styles.skelBlock, { width: 130, height: 12 }, block]} />
              <View style={[styles.skelBlock, { width: 90, height: 9 }, block]} />
            </View>
            <View style={[styles.skelBlock, { width: 36, height: 36, borderRadius: 12 }, block]} />
          </View>

          <View style={[styles.skelBlock, { height: 120, borderRadius: 20 }, block]} />

          <View style={styles.skelTabsRow}>
            {[64, 78, 70, 82].map((w, i) => (
              <View key={i} style={[styles.skelBlock, { width: w, height: 32, borderRadius: 16 }, block]} />
            ))}
          </View>

          {[0, 1, 2].map((i) => (
            <View
              key={i}
              style={[styles.skelRecord, { backgroundColor: cardBg, borderColor: borderDefault }]}
            >
              <View style={[styles.skelBlock, { width: 36, height: 36, borderRadius: 12 }, block]} />
              <View style={{ flex: 1, gap: 7 }}>
                <View style={[styles.skelBlock, { width: '60%', height: 12 }, block]} />
                <View style={[styles.skelBlock, { width: '85%', height: 9 }, block]} />
              </View>
            </View>
          ))}
        </Animated.View>

        <View style={styles.loadingRow}>
          <ActivityIndicator size="small" color={primaryTint} />
          <Text style={[styles.loadingText, { color: textSecondary }]}>Menyiapkan rekam medis...</Text>
        </View>
      </View>
    );
  }

  const isFilteredEmpty = records.length > 0 && filteredRecords.length === 0;
  const headerLineOpacity = scrollY.interpolate({
    inputRange: [0, 14],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });
  const addPulseScale = addPulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.7] });
  const addPulseOpacity = addPulse.interpolate({ inputRange: [0, 1], outputRange: [0.4, 0] });

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
      {/* HEADER BAR */}
      <Animated.View style={[styles.headerBar, headerReveal]}>
        <Pressable
          onPress={() => {
            Haptics.selectionAsync();
            router.back();
          }}
          style={({ pressed }) => [
            styles.backBtn,
            {
              backgroundColor: cardBg,
              borderColor: borderDefault,
              transform: [{ scale: pressed ? 0.92 : 1 }],
            },
          ]}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Kembali"
        >
          <Ionicons name="arrow-back" size={18} color={textColor} />
        </Pressable>
        <View style={styles.headerTitleWrap}>
          <Text style={[styles.headerTitle, { color: textColor }]}>Rekam Medis & Vaksin</Text>
          <Text style={[styles.headerSub, { color: textSecondary }]}>
            {pet.name} · #{pet.microchipId || pet.id.slice(0, 8).toUpperCase()}
          </Text>
        </View>

        <View>
          {isEmptyAll && !reduceMotion && (
            <Animated.View
              pointerEvents="none"
              style={[
                styles.addPulse,
                {
                  backgroundColor: primaryTint,
                  opacity: addPulseOpacity,
                  transform: [{ scale: addPulseScale }],
                },
              ]}
            />
          )}
          <Pressable
            onPress={openAddModal}
            style={({ pressed }) => [
              styles.addBtn,
              { backgroundColor: primaryTint, transform: [{ scale: pressed ? 0.92 : 1 }] },
            ]}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Tambah rekam medis"
          >
            <Ionicons name="add" size={20} color="#FFF" />
          </Pressable>
        </View>

        {/* Garis pemisah: muncul halus saat daftar di-scroll */}
        <Animated.View
          pointerEvents="none"
          style={[styles.headerLine, { backgroundColor: dividerColor, opacity: headerLineOpacity }]}
        />
      </Animated.View>

      <Animated.ScrollView
        ref={scrollRef as any}
        onScroll={onScroll}
        scrollEventThrottle={16}
        stickyHeaderIndices={[1]}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={primaryTint} />}
      >
        <Animated.View style={summaryReveal}>
          <MedicalSummaryCard
            latestVaccine={latestVaccine}
            nextUpcomingSchedule={nextUpcomingSchedule}
            totalRecordsCount={records.length}
            upcomingAppointmentText={upcomingText}
            appointmentStatus={rawAppointment?.status}
          />
        </Animated.View>

        {/* Filter menempel di atas saat daftar di-scroll */}
        <Animated.View style={[styles.stickyBar, { backgroundColor: appBackground }, tabsReveal]}>
          <MedicalFilterTabs selectedFilter={selectedFilter} onSelectFilter={handleSelectFilter} />
        </Animated.View>

        <Animated.View style={[styles.sectionHeaderRow, sectionReveal]}>
          <View style={styles.sectionTitleWrap}>
            <View style={[styles.sectionDot, { backgroundColor: primaryTint }]} />
            <Text style={[styles.sectionTitle, { color: textColor }]}>Riwayat Tindakan</Text>
          </View>
          <View style={[styles.counterPill, { backgroundColor: cardBg, borderColor: borderDefault }]}>
            <Text style={[styles.sectionCounter, { color: textSecondary }]}>
              {filteredRecords.length} Catatan
            </Text>
          </View>
        </Animated.View>

        {filteredRecords.length === 0 ? (
          <View style={[styles.emptyContainer, { backgroundColor: cardBg, borderColor: borderDefault }]}>
            <View style={styles.emptyIconWrap}>
              <View style={[styles.emptyOrb, { backgroundColor: primaryTint }]} />
              <Ionicons
                name={isFilteredEmpty ? 'funnel-outline' : 'medkit-outline'}
                size={32}
                color={isFilteredEmpty ? textSecondary : primaryTint}
              />
            </View>

            {isFilteredEmpty ? (
              <>
                <Text style={[styles.emptyTitle, { color: textColor }]}>Tidak Ada Catatan di Kategori Ini</Text>
                <Text style={[styles.emptySub, { color: textSecondary }]}>
                  Coba pilih kategori lain atau tampilkan semua catatan medis.
                </Text>
                <Pressable
                  onPress={() => {
                    Haptics.selectionAsync();
                    handleSelectFilter('ALL');
                  }}
                  style={({ pressed }) => [
                    styles.emptyBtnOutline,
                    { borderColor: borderDefault, transform: [{ scale: pressed ? 0.97 : 1 }] },
                  ]}
                  accessibilityRole="button"
                >
                  <Text style={[styles.emptyBtnOutlineText, { color: textColor }]}>Tampilkan Semua</Text>
                </Pressable>
              </>
            ) : (
              <>
                <Text style={[styles.emptyTitle, { color: textColor }]}>Belum Ada Catatan Medis</Text>
                <Text style={[styles.emptySub, { color: textSecondary }]}>
                  Ketuk tombol (+) di pojok kanan atas untuk menambahkan log vaksin atau kontrol dokter.
                </Text>
                <Pressable
                  onPress={openAddModal}
                  style={({ pressed }) => [
                    styles.emptyBtn,
                    {
                      backgroundColor: primaryTint,
                      opacity: pressed ? 0.88 : 1,
                      transform: [{ scale: pressed ? 0.97 : 1 }],
                    },
                  ]}
                  accessibilityRole="button"
                >
                  <Ionicons name="add" size={16} color="#FFF" />
                  <Text style={styles.emptyBtnText}>Tambah Catatan</Text>
                </Pressable>
              </>
            )}
          </View>
        ) : (
          <View style={styles.timelineList}>
            {filteredRecords.map((item, index) => (
              <RecordReveal key={item.id || index} index={index} reduceMotion={reduceMotion}>
                <MedicalRecordCard
                  item={item}
                  isLast={index === filteredRecords.length - 1}
                  onDelete={handleDeleteRecord}
                />
              </RecordReveal>
            ))}
          </View>
        )}
      </Animated.ScrollView>

      {/* Tombol "ke atas" untuk riwayat yang panjang */}
      <Animated.View
        pointerEvents={showTop ? 'auto' : 'none'}
        style={[
          styles.topFab,
          {
            right: THEME.container.padding,
            bottom: insets.bottom + 20,
            backgroundColor: cardBg,
            borderColor: borderDefault,
            opacity: topAnim,
            transform: [
              { scale: topAnim.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }) },
            ],
          },
        ]}
      >
        <Pressable
          onPress={scrollToTop}
          style={styles.topFabInner}
          accessibilityRole="button"
          accessibilityLabel="Kembali ke atas"
        >
          <Ionicons name="chevron-up" size={18} color={textColor} />
        </Pressable>
      </Animated.View>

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
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 20,
  },
  loadingText: { fontFamily: THEME.font.medium, fontSize: 14 },

  // Skeleton
  skeletonWrap: { gap: 16 },
  skelHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  skelBlock: { borderRadius: 6 },
  skelTabsRow: { flexDirection: 'row', gap: 8 },
  skelRecord: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
  },

  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: THEME.container.padding,
    paddingVertical: 12,
  },
    headerLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: StyleSheet.hairlineWidth,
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
  addPulse: {
    position: 'absolute',
    width: 36,
    height: 36,
    borderRadius: 12,
  },
  scrollContent: { padding: THEME.container.padding, gap: 16 },
  stickyBar: {
    marginHorizontal: -THEME.container.padding,
    paddingHorizontal: THEME.container.padding,
    paddingVertical: 6,
  },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitleWrap: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sectionDot: { width: 6, height: 6, borderRadius: 3 },
  sectionTitle: { fontFamily: THEME.font.bold, fontSize: 14.5, letterSpacing: -0.2 },
  counterPill: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    borderWidth: 1,
  },
  sectionCounter: { fontFamily: THEME.font.medium, fontSize: 12 },
  emptyContainer: {
    padding: 24,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    gap: 8,
  },
  emptyIconWrap: {
    width: 72,
    height: 72,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  emptyOrb: {
    position: 'absolute',
    width: 72,
    height: 72,
    borderRadius: 36,
    opacity: 0.1,
  },
  emptyTitle: { fontFamily: THEME.font.bold, fontSize: 14, textAlign: 'center' },
  emptySub: { fontFamily: THEME.font.regular, fontSize: 12, textAlign: 'center', lineHeight: 17 },
  emptyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: THEME.border.pillRadius,
  },
  emptyBtnText: { color: '#FFFFFF', fontFamily: THEME.font.bold, fontSize: 13 },
  emptyBtnOutline: {
    marginTop: 8,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: THEME.border.pillRadius,
    borderWidth: 1,
  },
  emptyBtnOutlineText: { fontFamily: THEME.font.bold, fontSize: 13 },
  timelineList: { gap: 10 },

  topFab: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 14,
    borderWidth: 1,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 4,
  },
  topFabInner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
