// apps/mobile/src/app/pet/[id]/medical-log.tsx
import React, { useState, useEffect, useCallback } from 'react';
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
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useAlertStore } from '@/store/useAlertStore';
import { animalApi } from '@/features/animal/services/animalApi';
import { PetProfile } from '@/features/animal/types';

interface MedicalRecordItem {
  id: string;
  date: string;
  type: 'VACCINE' | 'CHECKUP' | 'SURGERY' | 'TREATMENT';
  title: string;
  clinic: string;
  notes?: string;
  doctorName?: string;
}

export default function PetMedicalLogScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const showAlert = useAlertStore((state) => state.showAlert);
  const hideAlert = useAlertStore((state) => state.hideAlert);

  const [loading, setLoading] = useState(true);
  const [pet, setPet] = useState<PetProfile | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form State
  const [recordType, setRecordType] = useState<'VACCINE' | 'CHECKUP' | 'SURGERY' | 'TREATMENT'>('VACCINE');
  const [recordTitle, setRecordTitle] = useState('');
  const [clinicName, setClinicName] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [notes, setNotes] = useState('');

  // Dummy Initial Medical Timeline
  const [records, setRecords] = useState<MedicalRecordItem[]>([
    {
      id: 'rec-1',
      date: '15 Agustus 2026',
      type: 'VACCINE',
      title: 'Vaksin Rabies & Tricat Primer',
      clinic: 'Klinik Satwa Sejahtera',
      doctorName: 'drh. Sarah Amelia',
      notes: 'Kondisi fisik prima, suhu tubuh 38.4°C normal.',
    },
    {
      id: 'rec-2',
      date: '02 Juli 2026',
      type: 'CHECKUP',
      title: 'Pemberian Obat Cacing & Vitamin',
      clinic: 'Anima Care Center',
      doctorName: 'drh. Budi Gunawan',
      notes: 'Berat badan 4.1 kg, bulu bersih bebas parasit kutu.',
    },
  ]);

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

  const fetchPet = useCallback(async () => {
    if (!id) return;
    try {
      setLoading(true);
      const data = await animalApi.getPetById(id);
      setPet(data);
    } catch (err: any) {
      showAlert({
        type: 'error',
        title: 'GAGAL MEMUAT',
        message: err?.response?.data?.message || 'Gagal memuat rekam medis.',
        buttons: [{ text: 'Kembali', variant: 'primary', onPress: () => { hideAlert(); router.back(); } }],
      });
    } finally {
      setLoading(false);
    }
  }, [id, showAlert, hideAlert, router]);

  useEffect(() => {
    fetchPet();
  }, [fetchPet]);

  const handleCreateRecord = () => {
    if (!recordTitle.trim() || !clinicName.trim()) {
      showAlert({
        type: 'warning',
        title: 'FORM BELUM LENGKAP',
        message: 'Judul tindakan dan nama klinik/dokter wajib diisi.',
        buttons: [{ text: 'OK', variant: 'primary', onPress: hideAlert }],
      });
      return;
    }

    const newRecord: MedicalRecordItem = {
      id: `rec-${Date.now()}`,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      type: recordType,
      title: recordTitle.trim(),
      clinic: clinicName.trim(),
      doctorName: doctorName.trim() || undefined,
      notes: notes.trim() || undefined,
    };

    setRecords([newRecord, ...records]);
    setIsAddModalOpen(false);
    setRecordTitle('');
    setClinicName('');
    setDoctorName('');
    setNotes('');

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    showAlert({
      type: 'success',
      title: 'LOG TERCATAT',
      message: 'Rekam medis baru berhasil ditambahkan ke paspor digital.',
      buttons: [{ text: 'Selesai', variant: 'primary', onPress: hideAlert }],
    });
  };

  const getBadgeConfig = (type: MedicalRecordItem['type']) => {
    switch (type) {
      case 'VACCINE':
        return { bg: subtleBgSuccess, color: successColor, label: 'VAKSINASI', icon: 'shield-checkmark' as const };
      case 'CHECKUP':
        return { bg: subtleBgInfo, color: infoColor, label: 'KONTROL RUTIN', icon: 'fitness' as const };
      case 'SURGERY':
        return { bg: subtleBgAccent, color: accentColor, label: 'STERIL / OPERASI', icon: 'medkit' as const };
      default:
        return { bg: subtleBgPrimary, color: primaryTint, label: 'PERAWATAN', icon: 'bandage' as const };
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
      {/* Header Bar */}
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
          <Text style={[styles.headerSub, { color: textSecondary }]}>{pet.name} · #{pet.microchipId || pet.id.slice(0, 8)}</Text>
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
      >
        {/* Quick Health Summary Card */}
        <View style={[styles.summaryCard, { backgroundColor: cardBg, borderColor: borderDefault }]}>
          <View style={styles.summaryItem}>
            <Ionicons name="shield-checkmark" size={22} color={successColor} />
            <View>
              <Text style={[styles.summaryLabel, { color: textSecondary }]}>STATUS VAKSIN</Text>
              <Text style={[styles.summaryValue, { color: successColor }]}>Up-to-Date</Text>
            </View>
          </View>
          <View style={[styles.summaryDivider, { backgroundColor: dividerColor }]} />
          <View style={styles.summaryItem}>
            <Ionicons name="checkmark-done-circle" size={22} color={primaryTint} />
            <View>
              <Text style={[styles.summaryLabel, { color: textSecondary }]}>TOTAL LOG</Text>
              <Text style={[styles.summaryValue, { color: textColor }]}>{records.length} Tindakan</Text>
            </View>
          </View>
        </View>

        {/* Timeline Records */}
        <Text style={[styles.sectionTitle, { color: textColor }]}>Riwayat Perawatan & Vaksin</Text>

        <View style={styles.timelineList}>
          {records.map((item, index) => {
            const badge = getBadgeConfig(item.type);
            return (
              <View key={item.id} style={styles.timelineItem}>
                {/* Timeline Line */}
                <View style={styles.timelineIndicator}>
                  <View style={[styles.dot, { backgroundColor: badge.color }]} />
                  {index !== records.length - 1 && <View style={[styles.line, { backgroundColor: borderDefault }]} />}
                </View>

                {/* Record Card */}
                <View style={[styles.recordCard, { backgroundColor: cardBg, borderColor: borderDefault }]}>
                  <View style={styles.recordCardHeader}>
                    <View style={[styles.typeBadge, { backgroundColor: badge.bg }]}>
                      <Ionicons name={badge.icon} size={11} color={badge.color} />
                      <Text style={[styles.typeBadgeText, { color: badge.color }]}>{badge.label}</Text>
                    </View>
                    <Text style={[styles.recordDate, { color: textSecondary }]}>{item.date}</Text>
                  </View>

                  <Text style={[styles.recordTitle, { color: textColor }]}>{item.title}</Text>
                  
                  <View style={styles.clinicRow}>
                    <Ionicons name="business-outline" size={13} color={textSecondary} />
                    <Text style={[styles.clinicText, { color: textSecondary }]}>{item.clinic}</Text>
                    {item.doctorName && (
                      <>
                        <Text style={[styles.clinicDot, { color: textSecondary }]}>•</Text>
                        <Text style={[styles.clinicText, { color: textSecondary }]}>{item.doctorName}</Text>
                      </>
                    )}
                  </View>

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
      </ScrollView>

      {/* Modal Add Medical Record */}
      <Modal visible={isAddModalOpen} animationType="slide" transparent>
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

            {/* Type Selector */}
            <View style={styles.typeSelector}>
              {(['VACCINE', 'CHECKUP', 'SURGERY', 'TREATMENT'] as const).map((t) => (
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

            {/* Inputs */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: textSecondary }]}>JUDUL TINDAKAN / NAMA VAKSIN *</Text>
              <TextInput
                style={[styles.input, { color: textColor, borderColor: borderDefault, backgroundColor: appBackground }]}
                placeholder="Contoh: Vaksin Rabies Tahunan"
                placeholderTextColor={textSecondary}
                value={recordTitle}
                onChangeText={setRecordTitle}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: textSecondary }]}>NAMA KLINIK / RUMAH SAKIT HEWAN *</Text>
              <TextInput
                style={[styles.input, { color: textColor, borderColor: borderDefault, backgroundColor: appBackground }]}
                placeholder="Contoh: Vet Clinic Harmoni"
                placeholderTextColor={textSecondary}
                value={clinicName}
                onChangeText={setClinicName}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: textSecondary }]}>DOKTER HEWAN (OPSIONAL)</Text>
              <TextInput
                style={[styles.input, { color: textColor, borderColor: borderDefault, backgroundColor: appBackground }]}
                placeholder="Contoh: drh. Rian Pratama"
                placeholderTextColor={textSecondary}
                value={doctorName}
                onChangeText={setDoctorName}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: textSecondary }]}>CATATAN PERAWATAN</Text>
              <TextInput
                style={[styles.textArea, { color: textColor, borderColor: borderDefault, backgroundColor: appBackground }]}
                placeholder="Hasil diagnosa, dosis obat, atau anjuran kontrol kembali..."
                placeholderTextColor={textSecondary}
                value={notes}
                onChangeText={setNotes}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>

            <Pressable
              style={[styles.saveRecordBtn, { backgroundColor: primaryTint }]}
              onPress={handleCreateRecord}
            >
              <Ionicons name="checkmark-circle-outline" size={18} color="#FFF" />
              <Text style={styles.saveRecordBtnText}>Simpan ke Rekam Medis</Text>
            </Pressable>
          </View>
        </KeyboardAvoidingView>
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
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 16 },
  headerSub: { fontFamily: THEME.font.medium, fontSize: 11, marginTop: 1 },
  addBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: { padding: THEME.container.padding, gap: 18 },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
  },
  summaryItem: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  summaryDivider: { width: 1, height: 32, marginHorizontal: 12 },
  summaryLabel: { fontFamily: THEME.font.bold, fontSize: 9.5, letterSpacing: 0.5 },
  summaryValue: { fontFamily: THEME.font.bold, fontSize: 14, marginTop: 1 },
  sectionTitle: { fontFamily: THEME.font.bold, fontSize: 15, letterSpacing: -0.2 },
  timelineList: { gap: 12 },
  timelineItem: { flexDirection: 'row', gap: 12 },
  timelineIndicator: { alignItems: 'center', width: 16 },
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
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  typeBadgeText: { fontFamily: THEME.font.bold, fontSize: 9.5 },
  recordDate: { fontFamily: THEME.font.medium, fontSize: 11 },
  recordTitle: { fontFamily: THEME.font.bold, fontSize: 14 },
  clinicRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  clinicDot: { fontSize: 10 },
  clinicText: { fontFamily: THEME.font.medium, fontSize: 11.5 },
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
    gap: 14,
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  modalTitle: { fontFamily: THEME.font.bold, fontSize: 16 },
  typeSelector: { flexDirection: 'row', gap: 6 },
  typeOption: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  typeOptionText: { fontFamily: THEME.font.bold, fontSize: 10 },
  inputGroup: { gap: 6 },
  inputLabel: { fontFamily: THEME.font.bold, fontSize: 9.5, letterSpacing: 0.5 },
  input: { height: 42, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, fontSize: 13, fontFamily: THEME.font.medium },
  textArea: { minHeight: 70, borderWidth: 1, borderRadius: 10, padding: 10, fontSize: 13, fontFamily: THEME.font.regular },
  saveRecordBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 12,
    gap: 8,
    marginTop: 4,
  },
  saveRecordBtnText: { color: '#FFF', fontFamily: THEME.font.bold, fontSize: 14 },
});
