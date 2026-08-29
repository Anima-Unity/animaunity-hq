import React, { useState, useMemo } from 'react';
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
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import * as Haptics from 'expo-haptics';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { MedicalRecordType, CreateMedicalRecordPayload } from '../types';

interface CreateMedicalRecordModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateMedicalRecordPayload) => Promise<void>;
  saving: boolean;
}

const formatDateToStr = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export function CreateMedicalRecordModal({
  visible,
  onClose,
  onSubmit,
  saving,
}: CreateMedicalRecordModalProps) {
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const primaryTint = useThemeColor({}, 'tint');
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');
  const infoColor = useThemeColor({}, 'info');
  const appBackground = useThemeColor({}, 'background');

  const [recordType, setRecordType] = useState<MedicalRecordType>('VACCINE');
  const [recordTitle, setRecordTitle] = useState('');
  const [recordDate, setRecordDate] = useState<Date>(new Date());
  const [clinicName, setClinicName] = useState('');
  const [vetName, setVetName] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [nextDueDate, setNextDueDate] = useState<Date | null>(null);
  const [notes, setNotes] = useState('');

  const [showRecordDatePicker, setShowRecordDatePicker] = useState(false);
  const [showDueDatePicker, setShowDueDatePicker] = useState(false);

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

  const handleSave = async () => {
    if (!recordTitle.trim()) return;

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

    await onSubmit(payload);
    resetForm();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.modalOverlay}
      >
        <View style={[styles.modalContent, { backgroundColor: cardBg, borderColor: borderDefault }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: textColor }]}>Catat Rekam Medis</Text>
            <Pressable onPress={onClose} hitSlop={10}>
              <Ionicons name="close" size={20} color={textSecondary} />
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.modalScrollBody}>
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

            <Pressable
              style={[styles.saveRecordBtn, { backgroundColor: primaryTint }, saving && { opacity: 0.7 }]}
              onPress={handleSave}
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

      {showRecordDatePicker && (
        <DateTimePicker
          value={recordDate}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          maximumDate={new Date()}
          onChange={handleRecordDateChange}
        />
      )}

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
  );
}

const styles = StyleSheet.create({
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
