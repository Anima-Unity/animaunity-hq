import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Modal,
  TextInput,
  Platform,
  Keyboard,
  KeyboardEvent,
  Animated,
  PanResponder,
  AccessibilityInfo,
  LayoutAnimation,
  LayoutChangeEvent,
  UIManager,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import * as Haptics from 'expo-haptics';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { MedicalRecordType, CreateMedicalRecordPayload } from '../types';

/* ═══════════════════════════════════════════════════════════════
   REDESIGN NOTES
   • Props, payload, token (THEME, useThemeColor) dan semua field lama tetap ada.
   • Sheet: grabber + tarik ke bawah untuk menutup, tombol Simpan sticky di footer.
   • Form: validasi judul (shake + haptic + pesan), fokus berantai antar field,
     field aktif menyala, auto-scroll ke field saat keyboard terbuka.
   • Jenis catatan: label Indonesia + ikon + warna (selaras dengan badge di kartu).
   • Tanggal: iOS membuka kalender inline di dalam form (bukan di luar sheet);
     Android tetap dialog bawaan. Ada preset cepat untuk Jadwal Ulang.
   • Tanpa dependency baru. Reduce Motion dihormati.
═══════════════════════════════════════════════════════════════ */

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

let reduceMotion = false;
AccessibilityInfo.isReduceMotionEnabled().then((v) => {
  reduceMotion = v;
});
AccessibilityInfo.addEventListener('reduceMotionChanged', (v) => {
  reduceMotion = v;
});

const DANGER = '#EF4444';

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

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/** Tambah bulan tanpa "meluber" (31 Jan + 1 bulan → 28/29 Feb). */
const addMonths = (date: Date, n: number) => {
  const d = startOfDay(date);
  const day = d.getDate();
  d.setMonth(d.getMonth() + n);
  if (d.getDate() !== day) d.setDate(0);
  return d;
};

const TYPES = ['VACCINE', 'CHECKUP', 'TREATMENT', 'SURGERY', 'WEIGHT'] as const;

const TYPE_META: Record<
  (typeof TYPES)[number],
  { label: string; icon: React.ComponentProps<typeof Ionicons>['name']; placeholder: string }
> = {
  VACCINE: { label: 'Vaksinasi', icon: 'shield-checkmark', placeholder: 'Contoh: Vaksin Rabies & Tricat' },
  CHECKUP: { label: 'Kontrol Rutin', icon: 'fitness', placeholder: 'Contoh: Kontrol rutin bulanan' },
  TREATMENT: { label: 'Pengobatan', icon: 'bandage', placeholder: 'Contoh: Obat cacing & vitamin' },
  SURGERY: { label: 'Operasi / Steril', icon: 'medkit', placeholder: 'Contoh: Sterilisasi kucing' },
  WEIGHT: { label: 'Timbangan', icon: 'scale', placeholder: 'Contoh: Timbang bulanan' },
};

const DUE_PRESETS = [
  { label: '+1 bln', months: 1 },
  { label: '+3 bln', months: 3 },
  { label: '+6 bln', months: 6 },
  { label: '+1 thn', months: 12 },
];

/* ── Chip jenis catatan: pop kecil saat dipilih ── */
function TypeChip({
  label,
  icon,
  color,
  bg,
  selected,
  borderColor,
  idleBg,
  idleText,
  onPress,
}: {
  label: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  color: string;
  bg: string;
  selected: boolean;
  borderColor: string;
  idleBg: string;
  idleText: string;
  onPress: () => void;
}) {
  const pop = useRef(new Animated.Value(1)).current;
  const didMount = useRef(false);

  useEffect(() => {
    if (!didMount.current) {
      didMount.current = true;
      return;
    }
    if (selected && !reduceMotion) {
      pop.setValue(0.9);
      Animated.spring(pop, { toValue: 1, tension: 220, friction: 7, useNativeDriver: true }).start();
    }
  }, [selected, pop]);

  return (
    <Animated.View style={{ transform: [{ scale: pop }] }}>
      <Pressable
        onPress={onPress}
        accessibilityRole="radio"
        accessibilityState={{ checked: selected }}
        accessibilityLabel={label}
        style={[
          styles.typeOption,
          { borderColor, backgroundColor: idleBg },
          selected && { backgroundColor: bg, borderColor: color },
        ]}
      >
        <Ionicons name={icon} size={12} color={selected ? color : idleText} />
        <Text style={[styles.typeOptionText, { color: selected ? color : idleText }]}>{label}</Text>
      </Pressable>
    </Animated.View>
  );
}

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
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgInfo = useThemeColor({}, 'subtleBgInfo');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');
  const successColor = useThemeColor({}, 'success');
  const infoColor = useThemeColor({}, 'info');
  const accentColor = useThemeColor({}, 'accent');
  const appBackground = useThemeColor({}, 'background');

  const { height: screenHeight } = useWindowDimensions();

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

  const [focused, setFocused] = useState<string | null>(null);
  const [titleError, setTitleError] = useState(false);

  // Dynamic Keyboard Height Tracker
  const [keyboardSpace, setKeyboardSpace] = useState(0);

  const scrollRef = useRef<ScrollView>(null);
  const titleRef = useRef<TextInput>(null);
  const clinicRef = useRef<TextInput>(null);
  const vetRef = useRef<TextInput>(null);
  const weightRef = useRef<TextInput>(null);
  const notesRef = useRef<TextInput>(null);
  const yMap = useRef<Record<string, number>>({});

  const shake = useRef(new Animated.Value(0)).current;
  const dragY = useRef(new Animated.Value(0)).current;
  const saveScale = useRef(new Animated.Value(1)).current;
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const showSub = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      (e: KeyboardEvent) => {
        setKeyboardSpace(e.endCoordinates.height);
      }
    );
    const hideSub = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      () => {
        setKeyboardSpace(0);
      }
    );

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  /* Sheet kembali ke posisi awal setiap kali dibuka (bukan saat menutup, agar animasi slide mulus) */
  useEffect(() => {
    if (visible) dragY.setValue(0);
  }, [visible, dragY]);

  /* ── Tarik grabber/header ke bawah untuk menutup ── */
  const dragPan = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) => g.dy > 6 && Math.abs(g.dy) > Math.abs(g.dx) * 1.5,
        onPanResponderMove: (_, g) => {
          dragY.setValue(Math.max(0, g.dy));
        },
        onPanResponderRelease: (_, g) => {
          if (g.dy > 110 || g.vy > 0.9) {
            Keyboard.dismiss();
            onCloseRef.current();
          } else {
            Animated.spring(dragY, { toValue: 0, tension: 180, friction: 18, useNativeDriver: true }).start();
          }
        },
        onPanResponderTerminate: () => {
          Animated.spring(dragY, { toValue: 0, tension: 180, friction: 18, useNativeDriver: true }).start();
        },
      }),
    [dragY]
  );

  const resetForm = () => {
    setRecordType('VACCINE');
    setRecordTitle('');
    setRecordDate(new Date());
    setClinicName('');
    setVetName('');
    setWeightKg('');
    setNextDueDate(null);
    setNotes('');
    setTitleError(false);
    setShowRecordDatePicker(false);
    setShowDueDatePicker(false);
  };

  const handleRecordDateChange = (event: DateTimePickerEvent, selected?: Date) => {
    setShowRecordDatePicker(Platform.OS === 'ios');
    if (event.type === 'set' && selected) {
      setRecordDate(selected);
      Haptics.selectionAsync();
    }
  };

  const handleDueDateChange = (event: DateTimePickerEvent, selected?: Date) => {
    setShowDueDatePicker(Platform.OS === 'ios');
    if (event.type === 'set' && selected) {
      setNextDueDate(selected);
      Haptics.selectionAsync();
    }
  };

  /* iOS: kalender inline di dalam form (satu terbuka sekali). Android: dialog bawaan. */
  const togglePicker = (which: 'record' | 'due') => {
    Keyboard.dismiss();
    if (Platform.OS === 'ios') {
      if (!reduceMotion) LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      if (which === 'record') {
        setShowDueDatePicker(false);
        setShowRecordDatePicker((v) => !v);
      } else {
        setShowRecordDatePicker(false);
        setShowDueDatePicker((v) => !v);
      }
    } else if (which === 'record') {
      setShowRecordDatePicker(true);
    } else {
      setShowDueDatePicker(true);
    }
  };

  /* ── Validasi: feedback jelas, bukan diam saja ── */
  const runShake = () => {
    if (reduceMotion) return;
    shake.setValue(0);
    Animated.sequence([
      Animated.timing(shake, { toValue: 1, duration: 60, useNativeDriver: true }),
      Animated.timing(shake, { toValue: -1, duration: 60, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 1, duration: 60, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 0, duration: 60, useNativeDriver: true }),
    ]).start();
  };

  const handleSave = async () => {
    if (!recordTitle.trim()) {
      setTitleError(true);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      runShake();
      scrollRef.current?.scrollTo({ y: 0, animated: true });
      titleRef.current?.focus();
      return;
    }

    Keyboard.dismiss();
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

    try {
      await onSubmit(payload);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      resetForm();
    } catch {
      // Form dipertahankan agar input tidak hilang; penanganan error tetap di parent.
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  };

  /* ── Fokus: field menyala + auto-scroll agar tidak tertutup keyboard ── */
  const track = (key: string) => ({
    onLayout: (e: LayoutChangeEvent) => {
      yMap.current[key] = e.nativeEvent.layout.y;
    },
  });
  const bind = (key: string) => ({
    onFocus: () => {
      setFocused(key);
      const y = yMap.current[key];
      if (y !== undefined) {
        setTimeout(() => scrollRef.current?.scrollTo({ y: Math.max(0, y - 12), animated: true }), 250);
      }
    },
    onBlur: () => setFocused((k) => (k === key ? null : k)),
  });
  const inputStyle = (key: string, error = false) => [
    styles.input,
    {
      color: textColor,
      borderColor: error ? DANGER : focused === key ? primaryTint : borderDefault,
      backgroundColor: focused === key ? cardBg : appBackground,
    },
  ];

  const closeSheet = () => {
    Keyboard.dismiss();
    onClose();
  };

  const typeColors: Record<(typeof TYPES)[number], { color: string; bg: string }> = {
    VACCINE: { color: successColor, bg: subtleBgSuccess },
    CHECKUP: { color: infoColor, bg: subtleBgInfo },
    TREATMENT: { color: primaryTint, bg: subtleBgPrimary },
    SURGERY: { color: accentColor, bg: subtleBgAccent },
    WEIGHT: { color: primaryTint, bg: subtleBgPrimary },
  };

  const today = new Date();
  const isToday = formatDateToStr(recordDate) === formatDateToStr(today);
  const titleValid = recordTitle.trim().length > 0;
  const dueStr = nextDueDate ? formatDateToStr(nextDueDate) : null;
  // Preset hanya yang masih di masa depan (selaras dengan minimumDate picker)
  const duePresets = DUE_PRESETS.map((p) => ({ ...p, date: addMonths(recordDate, p.months) })).filter(
    (p) => startOfDay(p.date).getTime() >= startOfDay(today).getTime()
  );

  const shakeX = shake.interpolate({ inputRange: [-1, 1], outputRange: [-6, 6] });
  const sheetMaxHeight = keyboardSpace > 0 ? screenHeight - keyboardSpace - 40 : screenHeight * 0.85;

  const typeMeta = TYPE_META[recordType as (typeof TYPES)[number]];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.modalOverlay}>
        <Pressable style={styles.backdrop} onPress={closeSheet} accessibilityLabel="Tutup" />

        <Animated.View
          style={[
            styles.modalSheet,
            {
              backgroundColor: cardBg,
              borderColor: borderDefault,
              maxHeight: sheetMaxHeight,
              marginBottom: keyboardSpace > 0 ? keyboardSpace : 0,
              transform: [{ translateY: dragY }],
            },
          ]}
        >
          {/* Grabber + Header (area tarik untuk menutup) */}
          <View {...dragPan.panHandlers}>
            <View style={styles.grabberWrap}>
              <View style={[styles.grabber, { backgroundColor: borderDefault }]} />
            </View>
            <View style={[styles.modalHeader, { borderBottomColor: borderDefault }]}>
              <View style={styles.headerLeft}>
                <View style={[styles.headerIconTile, { backgroundColor: subtleBgPrimary }]}>
                  <Ionicons name="medkit-outline" size={15} color={primaryTint} />
                </View>
                <Text style={[styles.modalTitle, { color: textColor }]}>Catat Rekam Medis</Text>
              </View>
              <Pressable
                onPress={closeSheet}
                hitSlop={12}
                style={[styles.closeBtn, { backgroundColor: appBackground }]}
                accessibilityRole="button"
                accessibilityLabel="Tutup"
              >
                <Ionicons name="close" size={18} color={textSecondary} />
              </Pressable>
            </View>
          </View>

          {/* Form Content */}
          <ScrollView
            ref={scrollRef}
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={true}
          >
            {/* Type Selector */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: textSecondary }]}>JENIS CATATAN</Text>
              <View style={styles.typeSelector} accessibilityRole="radiogroup">
                {TYPES.map((t) => (
                  <TypeChip
                    key={t}
                    label={TYPE_META[t].label}
                    icon={TYPE_META[t].icon}
                    color={typeColors[t].color}
                    bg={typeColors[t].bg}
                    selected={recordType === t}
                    borderColor={borderDefault}
                    idleBg={appBackground}
                    idleText={textSecondary}
                    onPress={() => {
                      Haptics.selectionAsync();
                      setRecordType(t);
                    }}
                  />
                ))}
              </View>
            </View>

            {/* Judul Tindakan */}
            <View style={styles.inputGroup} {...track('title')}>
              <Text style={[styles.inputLabel, { color: titleError ? DANGER : textSecondary }]}>
                JUDUL TINDAKAN / NAMA VAKSIN *
              </Text>
              <Animated.View style={{ transform: [{ translateX: shakeX }] }}>
                <TextInput
                  ref={titleRef}
                  style={inputStyle('title', titleError)}
                  placeholder={typeMeta ? typeMeta.placeholder : 'Contoh: Vaksin Rabies & Tricat'}
                  placeholderTextColor={textSecondary}
                  value={recordTitle}
                  onChangeText={(v) => {
                    setRecordTitle(v);
                    if (titleError && v.trim()) setTitleError(false);
                  }}
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => clinicRef.current?.focus()}
                  accessibilityLabel="Judul tindakan atau nama vaksin, wajib diisi"
                  {...bind('title')}
                />
              </Animated.View>
              {titleError && (
                <View style={styles.errorRow}>
                  <Ionicons name="alert-circle" size={12} color={DANGER} />
                  <Text style={styles.errorText}>Judul tindakan wajib diisi</Text>
                </View>
              )}
            </View>

            {/* Tanggal Tindakan */}
            <View style={styles.inputGroup} {...track('date')}>
              <Text style={[styles.inputLabel, { color: textSecondary }]}>TANGGAL TINDAKAN *</Text>
              <Pressable
                onPress={() => togglePicker('record')}
                accessibilityRole="button"
                accessibilityLabel={`Tanggal tindakan ${formatDateToStr(recordDate)}`}
                style={[
                  styles.datePickerBtn,
                  {
                    borderColor: showRecordDatePicker ? primaryTint : borderDefault,
                    backgroundColor: appBackground,
                  },
                ]}
              >
                <Ionicons name="calendar-outline" size={16} color={primaryTint} />
                <Text style={[styles.datePickerBtnText, { color: textColor }]}>
                  {formatDateToStr(recordDate)}
                </Text>
                {isToday && (
                  <View style={[styles.todayTag, { backgroundColor: subtleBgPrimary }]}>
                    <Text style={[styles.todayTagText, { color: primaryTint }]}>Hari ini</Text>
                  </View>
                )}
              </Pressable>

              {Platform.OS === 'ios' && showRecordDatePicker && (
                <View style={[styles.inlinePicker, { borderColor: borderDefault, backgroundColor: appBackground }]}>
                  <DateTimePicker
                    value={recordDate}
                    mode="date"
                    display="inline"
                    maximumDate={new Date()}
                    onChange={handleRecordDateChange}
                  />
                  <Pressable onPress={() => togglePicker('record')} style={styles.pickerDone} hitSlop={8}>
                    <Text style={[styles.pickerDoneText, { color: primaryTint }]}>Selesai</Text>
                  </Pressable>
                </View>
              )}
            </View>

            {/* Row: Klinik & Nama Dokter */}
            <View style={styles.rowInputs} {...track('clinic')}>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={[styles.inputLabel, { color: textSecondary }]}>KLINIK / RS</Text>
                <TextInput
                  ref={clinicRef}
                  style={inputStyle('clinic')}
                  placeholder="Klinik Satwa"
                  placeholderTextColor={textSecondary}
                  value={clinicName}
                  onChangeText={setClinicName}
                  autoCapitalize="words"
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => vetRef.current?.focus()}
                  {...bind('clinic')}
                />
              </View>

              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={[styles.inputLabel, { color: textSecondary }]}>NAMA DOKTER (VET)</Text>
                <TextInput
                  ref={vetRef}
                  style={inputStyle('vet')}
                  placeholder="drh. Sarah"
                  placeholderTextColor={textSecondary}
                  value={vetName}
                  onChangeText={setVetName}
                  autoCapitalize="words"
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => weightRef.current?.focus()}
                  {...bind('vet')}
                />
              </View>
            </View>

            {/* Row: Berat & Jadwal Ulang */}
            <View style={styles.rowInputs} {...track('weight')}>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={[styles.inputLabel, { color: textSecondary }]}>BERAT (KG)</Text>
                <TextInput
                  ref={weightRef}
                  style={inputStyle('weight')}
                  placeholder="4.2"
                  placeholderTextColor={textSecondary}
                  keyboardType="decimal-pad"
                  value={weightKg}
                  onChangeText={(v) => setWeightKg(v.replace(/[^0-9.,]/g, ''))}
                  {...bind('weight')}
                />
              </View>

              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={[styles.inputLabel, { color: textSecondary }]}>JADWAL ULANG / BOOSTER</Text>
                <Pressable
                  onPress={() => togglePicker('due')}
                  accessibilityRole="button"
                  accessibilityLabel={`Jadwal ulang ${dueStr ?? 'belum dipilih'}`}
                  style={[
                    styles.datePickerBtn,
                    {
                      borderColor: showDueDatePicker ? infoColor : borderDefault,
                      backgroundColor: appBackground,
                    },
                  ]}
                >
                  <Ionicons name="alarm-outline" size={16} color={infoColor} />
                  <Text style={[styles.datePickerBtnText, { color: nextDueDate ? textColor : textSecondary }]}>
                    {nextDueDate ? formatDateToStr(nextDueDate) : 'Pilih Tanggal'}
                  </Text>
                  {nextDueDate && (
                    <Pressable
                      onPress={(e) => {
                        e.stopPropagation();
                        Haptics.selectionAsync();
                        setNextDueDate(null);
                      }}
                      hitSlop={8}
                      accessibilityRole="button"
                      accessibilityLabel="Hapus jadwal ulang"
                    >
                      <Ionicons name="close-circle" size={15} color={textSecondary} />
                    </Pressable>
                  )}
                </Pressable>
              </View>
            </View>

            {/* Preset cepat Jadwal Ulang */}
            {duePresets.length > 0 && (
              <View style={styles.presetRow}>
                <Text style={[styles.presetLabel, { color: textSecondary }]}>Atur jadwal ulang:</Text>
                {duePresets.map((p) => {
                  const on = dueStr === formatDateToStr(p.date);
                  return (
                    <Pressable
                      key={p.months}
                      onPress={() => {
                        Haptics.selectionAsync();
                        setNextDueDate(on ? null : p.date);
                      }}
                      accessibilityRole="button"
                      accessibilityState={{ selected: on }}
                      accessibilityLabel={`Jadwal ulang ${p.label}`}
                      style={[
                        styles.presetChip,
                        { borderColor: borderDefault, backgroundColor: appBackground },
                        on && { borderColor: infoColor, backgroundColor: subtleBgInfo },
                      ]}
                    >
                      <Text style={[styles.presetChipText, { color: on ? infoColor : textSecondary }]}>
                        {p.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            )}

            {Platform.OS === 'ios' && showDueDatePicker && (
              <View style={[styles.inlinePicker, { borderColor: borderDefault, backgroundColor: appBackground }]}>
                <DateTimePicker
                  value={nextDueDate || new Date()}
                  mode="date"
                  display="inline"
                  minimumDate={new Date()}
                  onChange={handleDueDateChange}
                />
                <Pressable onPress={() => togglePicker('due')} style={styles.pickerDone} hitSlop={8}>
                  <Text style={[styles.pickerDoneText, { color: primaryTint }]}>Selesai</Text>
                </Pressable>
              </View>
            )}

            {/* Catatan Tindakan */}
            <View style={styles.inputGroup} {...track('notes')}>
              <Text style={[styles.inputLabel, { color: textSecondary }]}>CATATAN TINDAKAN</Text>
              <TextInput
                ref={notesRef}
                style={[
                  styles.textArea,
                  {
                    color: textColor,
                    borderColor: focused === 'notes' ? primaryTint : borderDefault,
                    backgroundColor: focused === 'notes' ? cardBg : appBackground,
                  },
                ]}
                placeholder="Dosis, reaksi setelah vaksin, atau rekomendasi..."
                placeholderTextColor={textSecondary}
                value={notes}
                onChangeText={setNotes}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
                {...bind('notes')}
              />
            </View>
          </ScrollView>

          {/* Submit Button: sticky, selalu terlihat */}
          <View
            style={[
              styles.footer,
              {
                borderTopColor: borderDefault,
                backgroundColor: cardBg,
                paddingBottom: keyboardSpace > 0 ? 12 : Platform.OS === 'ios' ? 28 : 14,
              },
            ]}
          >
            <Animated.View style={{ transform: [{ scale: saveScale }] }}>
              <Pressable
                style={[
                  styles.saveRecordBtn,
                  { backgroundColor: primaryTint, shadowColor: primaryTint },
                  !titleValid && !saving && { opacity: 0.6 },
                  saving && { opacity: 0.7 },
                ]}
                onPress={handleSave}
                onPressIn={() =>
                  Animated.spring(saveScale, { toValue: 0.97, tension: 200, friction: 14, useNativeDriver: true }).start()
                }
                onPressOut={() =>
                  Animated.spring(saveScale, { toValue: 1, tension: 200, friction: 14, useNativeDriver: true }).start()
                }
                disabled={saving}
                accessibilityRole="button"
                accessibilityHint={titleValid ? undefined : 'Isi judul tindakan terlebih dahulu'}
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
            </Animated.View>
          </View>
        </Animated.View>
      </View>

      {/* Android: dialog tanggal bawaan sistem */}
      {Platform.OS !== 'ios' && showRecordDatePicker && (
        <DateTimePicker
          value={recordDate}
          mode="date"
          display="default"
          maximumDate={new Date()}
          onChange={handleRecordDateChange}
        />
      )}

      {Platform.OS !== 'ios' && showDueDatePicker && (
        <DateTimePicker
          value={nextDueDate || new Date()}
          mode="date"
          display="default"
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
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  modalSheet: {
    width: '100%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderBottomWidth: 0,
    overflow: 'hidden',
  },
  grabberWrap: {
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 2,
  },
  grabber: {
    width: 36,
    height: 4,
    borderRadius: 2,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerIconTile: {
    width: 28,
    height: 28,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: { fontFamily: THEME.font.bold, fontSize: 16 },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flexShrink: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 20,
    gap: 12,
  },
  typeSelector: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  typeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
  },
  typeOptionText: { fontFamily: THEME.font.bold, fontSize: 10 },
  inputGroup: { gap: 5 },
  rowInputs: { flexDirection: 'row', gap: 10 },
  inputLabel: { fontFamily: THEME.font.bold, fontSize: 9, letterSpacing: 0.4 },
  input: {
    height: 44,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: 13,
    fontFamily: THEME.font.medium,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  errorText: {
    fontFamily: THEME.font.medium,
    fontSize: 10.5,
    color: DANGER,
  },
  datePickerBtn: {
    height: 44,
    borderWidth: 1,
    borderRadius: 12,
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
  todayTag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 5,
  },
  todayTagText: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
  },
  inlinePicker: {
    marginTop: 4,
    borderWidth: 1,
    borderRadius: 12,
    overflow: 'hidden',
    alignItems: 'center',
    paddingBottom: 6,
  },
  pickerDone: {
    alignSelf: 'flex-end',
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  pickerDoneText: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
  },
  presetRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
  },
  presetLabel: {
    fontFamily: THEME.font.medium,
    fontSize: 10.5,
  },
  presetChip: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
  },
  presetChipText: {
    fontFamily: THEME.font.bold,
    fontSize: 10,
  },
  textArea: {
    minHeight: 70,
    borderWidth: 1,
    borderRadius: 12,
    padding: 10,
    fontSize: 13,
    fontFamily: THEME.font.regular,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  saveRecordBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    gap: 8,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  saveRecordBtnText: { color: '#FFF', fontFamily: THEME.font.bold, fontSize: 14 },
});
