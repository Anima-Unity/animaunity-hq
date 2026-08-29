// apps/mobile/src/app/pet/[id]/medical-log.tsx
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useAlertStore } from '@/store/useAlertStore';
import { useNotificationStore } from '@/store/useNotificationStore';
import { animalApi } from '@/features/animal/services/animalApi';
import { PetProfile, MedicalRecord, MedicalRecordType, CreateMedicalRecordPayload } from '@/features/animal/types';

type CategoryFilter = 'ALL' | MedicalRecordType;

const formatDateToStr = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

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

  // Form State
  const [recordType, setRecordType] = useState<MedicalRecordType>('VACCINE');
  const [recordTitle, setRecordTitle] = useState('');
  const [recordDate, setRecordDate] = useState<Date>(new Date());
  const [clinicName, setClinicName] = useState('');
  const [vetName, setVetName] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [nextDueDate, setNextDueDate] = useState<Date | null>(null);
  const [notes, setNotes] = useState('');

  // DatePicker Modals
  const [showRecordDatePicker, setShowRecordDatePicker] = useState(false);
  const [showDueDatePicker, setShowDueDatePicker] = useState(false);

  // Theme Tokens
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const dividerColor = useThemeColor({}, 'divider');
  const primaryTint = useThemeColor({}, 'tint');
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgInfo = useThemeColor({}, 'subtleBgInfo');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');
  const successColor = useThemeColor({}, 'success');
  const infoColor = useThemeColor({}, 'info');
  const accentColor = useThemeColor({}, 'accent');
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

  const resetForm = () => {
    setRecordType('VACCINE');
    setRecordTitle('');
    setRecordDate(new Date());
    setClinicName('');
    setVetName('');
    setWeightKg('');
    setNextDueDate(null);
    setNotes('');
  };

  const handleRecordDateChange = (event: DateTimePickerEvent, selected?: Date) => {
    setShowRecordDatePicker(Platform.OS === 'ios');
    if (event.type === 'set' && selected) {
      setRecordDate(selected);
    }
  };

  const handleDueDateChange = (event: DateTimePickerEvent, selected?: Date) => {
    setShowDueDatePicker(Platform.OS === 'ios');
    if (event.type === 'set' && selected) {
      setNextDueDate(selected);
    }
  };

  const handleCreateRecord = async () => {
    if (!id) return;

    if (!recordTitle.trim()) {
      showAlert({
        type: 'warning',
        title: 'FORM BELUM LENGKAP',
        message: 'Judul tindakan medis / nama vaksin wajib diisi.',
        buttons: [{ text: 'OK', variant: 'primary', onPress: hideAlert }],
      });
      return;
    }

    try {
      setSaving(true);
      const parsedWeight = weightKg.trim() ? parseFloat(weightKg.replace(',', '.')) : undefined;

      const payload: CreateMedicalRecordPayload = {
        type: recordType,
        title: recordTitle.trim(),
        recordDate: formatDateToStr(recordDate),
        clinicName: clinicName.trim() || undefined,
        vetName: vetName.trim() || undefined,
        weightKg: Number.isNaN(parsedWeight) ? undefined : parsedWeight,
        nextDueDate: nextDueDate ? formatDateToStr(nextDueDate) : undefined,
        notes: notes.trim() || undefined,
      };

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
      resetForm();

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

  const getBadgeConfig = (type: MedicalRecordType) => {
    switch (type) {
      case 'VACCINE':
        return { bg: subtleBgSuccess, color: successColor, label: 'VAKSINASI', icon: 'shield-checkmark' as const };
      case 'CHECKUP':
        return { bg: subtleBgInfo, color: infoColor, label: 'KONTROL RUTIN', icon: 'fitness' as const };
      case 'SURGERY':
        return { bg: subtleBgAccent, color: accentColor, label: 'STERIL / OPERASI', icon: 'medkit' as const };
      case 'WEIGHT':
        return { bg: subtleBgPrimary, color: primaryTint, label: 'TIMBANGAN', icon: 'scale' as const };
      default:
        return { bg: subtleBgPrimary, color: primaryTint, label: 'PENGOBATAN', icon: 'bandage' as const };
    }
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
      {/* ── HEADER BAR ── */}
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
        {/* ── 1. TELEMETRY CARD ── */}
        <View style={[styles.summaryCard, { backgroundColor: cardBg, borderColor: borderDefault }]}>
          <View style={styles.summaryItem}>
            <View style={[styles.summaryIconBox, { backgroundColor: latestVaccine ? subtleBgSuccess : subtleBgAccent }]}>
              <Ionicons
                name={latestVaccine ? 'shield-checkmark' : 'alert-circle'}
                size={18}
                color={latestVaccine ? successColor : accentColor}
              />
            </View>
            <View style={styles.summaryTextWrap}>
              <Text style={[styles.summaryLabel, { color: textSecondary }]}>STATUS VAKSIN</Text>
              <Text style={[styles.summaryValue, { color: latestVaccine ? successColor : accentColor }]}>
                {latestVaccine ? 'Up-to-Date' : 'Perlu Vaksin'}
              </Text>
            </View>
          </View>

          <View style={[styles.summaryDivider, { backgroundColor: dividerColor }]} />

          <View style={styles.summaryItem}>
            <View style={[styles.summaryIconBox, { backgroundColor: subtleBgInfo }]}>
              <Ionicons name="calendar-outline" size={18} color={infoColor} />
            </View>
            <View style={styles.summaryTextWrap}>
              <Text style={[styles.summaryLabel, { color: textSecondary }]}>JADWAL BERIKUTNYA</Text>
              <Text style={[styles.summaryValue, { color: textColor }]} numberOfLines={1}>
                {nextUpcomingSchedule?.nextDueDate || 'Belum Dijadwalkan'}
              </Text>
            </View>
          </View>
        </View>

        {/* ── 2. CATEGORY FILTER PILLS ── */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          {[
            { key: 'ALL', label: 'Semua Log' },
            { key: 'VACCINE', label: 'Vaksin' },
            { key: 'CHECKUP', label: 'Kontrol Rutin' },
            { key: 'TREATMENT', label: 'Pengobatan' },
            { key: 'SURGERY', label: 'Operasi / Steril' },
            { key: 'WEIGHT', label: 'Timbangan' },
          ].map((tab) => {
            const isActive = selectedFilter === tab.key;
            return (
              <Pressable
                key={tab.key}
                onPress={() => {
                  Haptics.selectionAsync();
                  setSelectedFilter(tab.key as CategoryFilter);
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

        {/* ── 3. TIMELINE RECORDS ── */}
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
            {filteredRecords.map((item, index) => {
              const badge = getBadgeConfig(item.type);
              return (
                <View key={item.id || index} style={styles.timelineItem}>
                  <View style={styles.timelineIndicator}>
                    <View style={[styles.dot, { backgroundColor: badge.color }]} />
                    {index !== filteredRecords.length - 1 && (
                      <View style={[styles.line, { backgroundColor: borderDefault }]} />
                    )}
                  </View>

                  <View style={[styles.recordCard, { backgroundColor: cardBg, borderColor: borderDefault }]}>
                    <View style={styles.recordCardHeader}>
                      <View style={[styles.typeBadge, { backgroundColor: badge.bg }]}>
                        <Ionicons name={badge.icon} size={11} color={badge.color} />
                        <Text style={[styles.typeBadgeText, { color: badge.color }]}>{badge.label}</Text>
                      </View>
                      <View style={styles.cardHeaderRight}>
                        <Text style={[styles.recordDate, { color: textSecondary }]}>{item.recordDate}</Text>
                        <Pressable
                          onPress={() => handleDeleteRecord(item.id)}
                          hitSlop={8}
                          style={styles.deleteIconBtn}
                        >
                          <Ionicons name="trash-outline" size={14} color={accentColor} />
                        </Pressable>
                      </View>
                    </View>

                    <Text style={[styles.recordTitle, { color: textColor }]}>{item.title}</Text>

                    {(item.clinicName || item.vetName) && (
                      <View style={styles.clinicRow}>
                        <Ionicons name="business-outline" size={12} color={textSecondary} />
                        <Text style={[styles.clinicText, { color: textSecondary }]}>
                          {item.clinicName || 'Klinik'}
                        </Text>
                        {item.vetName && (
                          <>
                            <Text style={[styles.clinicDot, { color: textSecondary }]}>•</Text>
                            <Text style={[styles.clinicText, { color: textSecondary }]}>{item.vetName}</Text>
                          </>
                        )}
                      </View>
                    )}

                    {item.weightKg !== undefined && item.weightKg !== null && (
                      <View style={styles.clinicRow}>
                        <Ionicons name="scale-outline" size={12} color={primaryTint} />
                        <Text style={[styles.clinicText, { color: textColor }]}>
                          Berat Badan: {item.weightKg} kg
                        </Text>
                      </View>
                    )}

                    {item.nextDueDate && (
                      <View style={[styles.dueDatePill, { backgroundColor: subtleBgInfo }]}>
                        <Ionicons name="alarm-outline" size={12} color={infoColor} />
                        <Text style={[styles.dueDateText, { color: infoColor }]}>
                          Jadwal Ulang: {item.nextDueDate}
                        </Text>
                      </View>
                    )}

                    {item.notes && (
                      <View style={[styles.notesBox, { backgroundColor: appBackground }]}>
                        <Text style={[styles.notesText, { color: textColor }]}>{item.notes}</Text>
                      </View>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>

      {/* ── 4. MODAL ADD MEDICAL RECORD ── */}
      <Modal visible={isAddModalOpen} animationType="slide" transparent onRequestClose={() => setIsAddModalOpen(false)}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.modalOverlay}
        >
          <View style={[styles.modalContent, { backgroundColor: cardBg, borderColor: borderDefault }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: textColor }]}>Catat Rekam Medis</Text>
              <Pressable onPress={() => setIsAddModalOpen(false)} hitSlop={10}>
                <Ionicons name="close" size={20} color={textSecondary} />
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.modalScrollBody}>
              {/* Type Selector */}
              <View style={styles.typeSelector}>
                {(['VACCINE', 'CHECKUP', 'TREATMENT', 'SURGERY', 'WEIGHT'] as const).map((t) => (
                  <Pressable
                    key={t}
                    onPress={() => {
                      Haptics.selectionAsync();
                      setRecordType(t);
                    }}
                    style={[
                      styles.typeOption,
                      { borderColor: borderDefault, backgroundColor: appBackground },
                      recordType === t && { backgroundColor: subtleBgPrimary, borderColor: primaryTint },
                    ]}
                  >
                    <Text style={[styles.typeOptionText, { color: recordType === t ? primaryTint : textSecondary }]}>
                      {t}
                    </Text>
                  </Pressable>
                ))}
              </View>

              {/* Judul Tindakan */}
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: textSecondary }]}>JUDUL TINDAKAN / NAMA VAKSIN *</Text>
                <TextInput
                  style={[styles.input, { color: textColor, borderColor: borderDefault, backgroundColor: appBackground }]}
                  placeholder="Contoh: Vaksin Rabies & Tricat"
                  placeholderTextColor={textSecondary}
                  value={recordTitle}
                  onChangeText={setRecordTitle}
                />
              </View>

              {/* Tanggal Tindakan (Date Picker) */}
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: textSecondary }]}>TANGGAL TINDAKAN *</Text>
                <Pressable
                  onPress={() => setShowRecordDatePicker(true)}
                  style={[styles.datePickerBtn, { borderColor: borderDefault, backgroundColor: appBackground }]}
                >
                  <Ionicons name="calendar-outline" size={16} color={primaryTint} />
                  <Text style={[styles.datePickerBtnText, { color: textColor }]}>
                    {formatDateToStr(recordDate)}
                  </Text>
                </Pressable>
              </View>

              {/* Row: Klinik & Nama Dokter */}
              <View style={styles.rowInputs}>
                <View style={[styles.inputGroup, { flex: 1 }]}>
                  <Text style={[styles.inputLabel, { color: textSecondary }]}>KLINIK / RS</Text>
                  <TextInput
                    style={[styles.input, { color: textColor, borderColor: borderDefault, backgroundColor: appBackground }]}
                    placeholder="Klinik Satwa"
                    placeholderTextColor={textSecondary}
                    value={clinicName}
                    onChangeText={setClinicName}
                  />
                </View>

                <View style={[styles.inputGroup, { flex: 1 }]}>
                  <Text style={[styles.inputLabel, { color: textSecondary }]}>NAMA DOKTER (VET)</Text>
                  <TextInput
                    style={[styles.input, { color: textColor, borderColor: borderDefault, backgroundColor: appBackground }]}
                    placeholder="drh. Sarah"
                    placeholderTextColor={textSecondary}
                    value={vetName}
                    onChangeText={setVetName}
                  />
                </View>
              </View>

              {/* Row: Berat & Jadwal Ulang */}
              <View style={styles.rowInputs}>
                <View style={[styles.inputGroup, { flex: 1 }]}>
                  <Text style={[styles.inputLabel, { color: textSecondary }]}>BERAT (KG)</Text>
                  <TextInput
                    style={[styles.input, { color: textColor, borderColor: borderDefault, backgroundColor: appBackground }]}
                    placeholder="4.2"
                    placeholderTextColor={textSecondary}
                    keyboardType="numeric"
                    value={weightKg}
                    onChangeText={setWeightKg}
                  />
                </View>

                <View style={[styles.inputGroup, { flex: 1 }]}>
                  <Text style={[styles.inputLabel, { color: textSecondary }]}>JADWAL ULANG / BOOSTER</Text>
                  <Pressable
                    onPress={() => setShowDueDatePicker(true)}
                    style={[styles.datePickerBtn, { borderColor: borderDefault, backgroundColor: appBackground }]}
                  >
                    <Ionicons name="alarm-outline" size={16} color={infoColor} />
                    <Text style={[styles.datePickerBtnText, { color: nextDueDate ? textColor : textSecondary }]}>
                      {nextDueDate ? formatDateToStr(nextDueDate) : 'Pilih Tanggal'}
                    </Text>
                    {nextDueDate && (
                      <Pressable
                        onPress={(e) => {
                          e.stopPropagation();
                          setNextDueDate(null);
                        }}
                        hitSlop={8}
                      >
                        <Ionicons name="close-circle" size={15} color={textSecondary} />
                      </Pressable>
                    )}
                  </Pressable>
                </View>
              </View>

              {/* Catatan Tindakan */}
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: textSecondary }]}>CATATAN TINDAKAN</Text>
                <TextInput
                  style={[styles.textArea, { color: textColor, borderColor: borderDefault, backgroundColor: appBackground }]}
                  placeholder="Dosis, reaksi setelah vaksin, atau rekomendasi..."
                  placeholderTextColor={textSecondary}
                  value={notes}
                  onChangeText={setNotes}
                  multiline
                  numberOfLines={3}
                  textAlignVertical="top"
                />
              </View>

              {/* Action Button */}
              <Pressable
                style={[styles.saveRecordBtn, { backgroundColor: primaryTint }, saving && { opacity: 0.7 }]}
                onPress={handleCreateRecord}
                disabled={saving}
              >
                {saving ? (
                  <ActivityIndicator size="small" color="#FFF" />
                ) : (
                  <>
                    <Ionicons name="checkmark-circle-outline" size={18} color="#FFF" />
                    <Text style={styles.saveRecordBtnText}>Simpan ke Rekam Medis</Text>
                  </>
                )}
              </Pressable>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>

        {/* Calendar Picker for Record Date */}
        {showRecordDatePicker && (
          <DateTimePicker
            value={recordDate}
            mode="date"
            display={Platform.OS === 'ios' ? 'inline' : 'default'}
            maximumDate={new Date()}
            onChange={handleRecordDateChange}
          />
        )}

        {/* Calendar Picker for Next Due Date */}
        {showDueDatePicker && (
          <DateTimePicker
            value={nextDueDate || new Date()}
            mode="date"
            display={Platform.OS === 'ios' ? 'inline' : 'default'}
            minimumDate={new Date()}
            onChange={handleDueDateChange}
          />
        )}
      </Modal>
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
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 18,
    borderWidth: 1.2,
  },
  summaryItem: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  summaryIconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryTextWrap: { flex: 1 },
  summaryDivider: { width: 1, height: 32, marginHorizontal: 10 },
  summaryLabel: { fontFamily: THEME.font.bold, fontSize: 8.5, letterSpacing: 0.4 },
  summaryValue: { fontFamily: THEME.font.bold, fontSize: 13.5, marginTop: 1 },
  filterScroll: { gap: 8, paddingVertical: 2 },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 99,
    borderWidth: 1,
  },
  filterPillText: { fontFamily: THEME.font.bold, fontSize: 11 },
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
  timelineItem: { flexDirection: 'row', gap: 10 },
  timelineIndicator: { alignItems: 'center', width: 14 },
  dot: { width: 10, height: 10, borderRadius: 5, marginTop: 6 },
  line: { flex: 1, width: 2, marginVertical: 4 },
  recordCard: {
    flex: 1,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    gap: 6,
  },
  recordCardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardHeaderRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  deleteIconBtn: { padding: 2 },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  typeBadgeText: { fontFamily: THEME.font.bold, fontSize: 9.5 },
  recordDate: { fontFamily: THEME.font.medium, fontSize: 11 },
  recordTitle: { fontFamily: THEME.font.bold, fontSize: 14 },
  clinicRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  clinicDot: { fontSize: 10 },
  clinicText: { fontFamily: THEME.font.medium, fontSize: 11.5 },
  dueDatePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginTop: 2,
  },
  dueDateText: { fontFamily: THEME.font.bold, fontSize: 10.5 },
  notesBox: { padding: 10, borderRadius: 10, marginTop: 4 },
  notesText: { fontFamily: THEME.font.regular, fontSize: 12, lineHeight: 17 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    padding: 20,
    maxHeight: '85%',
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  modalTitle: { fontFamily: THEME.font.bold, fontSize: 16 },
  modalScrollBody: { gap: 12, paddingBottom: 16 },
  typeSelector: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  typeOption: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
  },
  typeOptionText: { fontFamily: THEME.font.bold, fontSize: 10 },
  inputGroup: { gap: 5 },
  rowInputs: { flexDirection: 'row', gap: 10 },
  inputLabel: { fontFamily: THEME.font.bold, fontSize: 9, letterSpacing: 0.4 },
  input: { height: 42, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, fontSize: 13, fontFamily: THEME.font.medium },
  datePickerBtn: {
    height: 42,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    justifyContent: 'space-between',
  },
  datePickerBtnText: {
    flex: 1,
    fontSize: 13,
    fontFamily: THEME.font.medium,
  },
  textArea: { minHeight: 65, borderWidth: 1, borderRadius: 10, padding: 10, fontSize: 13, fontFamily: THEME.font.regular },
  saveRecordBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 12,
    gap: 8,
    marginTop: 6,
  },
  saveRecordBtnText: { color: '#FFF', fontFamily: THEME.font.bold, fontSize: 14 },
});
