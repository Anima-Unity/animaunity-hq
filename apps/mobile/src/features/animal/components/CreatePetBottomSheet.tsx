// apps/mobile/src/features/animal/components/CreatePetBottomSheet.tsx
import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useAlertStore } from '@/store/useAlertStore';
import { ImageUploadItem } from '../services/animalApi';

interface SelectedImageItem extends ImageUploadItem {
  id: string;
}

interface CreatePetBottomSheetProps {
  onSubmit: (data: {
    name: string;
    species: string;
    breed?: string;
    gender: 'MALE' | 'FEMALE';
    size: 'SMALL' | 'MEDIUM' | 'LARGE';
    ageMonths?: number;
    microchipId?: string;
    distinctiveFeatures?: string;
    description?: string;
    images: ImageUploadItem[];
  }) => Promise<void> | void;
  onClose: () => void;
}

export default function CreatePetBottomSheet({ onSubmit, onClose }: CreatePetBottomSheetProps) {
  const showAlert = useAlertStore((state) => state.showAlert);
  const hideAlert = useAlertStore((state) => state.hideAlert);

  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderColor = useThemeColor({}, 'border');
  const dividerColor = useThemeColor({}, 'divider');
  const primaryTint = useThemeColor({}, 'tint');
  const successColor = useThemeColor({}, 'success');
  const errorColor = useThemeColor({}, 'error');
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');
  const metaChipBg = useThemeColor({}, 'metaChipBg');

  const cardShadow = {
    shadowColor: THEME.shadow.lightColor,
    shadowOffset: THEME.shadow.iosOffset,
    shadowOpacity: THEME.shadow.opacity,
    shadowRadius: THEME.shadow.radius,
    elevation: THEME.shadow.amount,
  };

  const [form, setForm] = useState({
    name: '',
    species: 'DOG' as 'DOG' | 'CAT',
    breed: '',
    microchipId: `ID-${Math.floor(100 + Math.random() * 900)}-${Math.floor(100 + Math.random() * 900)}-X`,
    gender: 'MALE' as 'MALE' | 'FEMALE',
    size: 'MEDIUM' as 'SMALL' | 'MEDIUM' | 'LARGE',
    ageYears: '',
    ageMonthsExtra: '',
    distinctiveFeatures: '',
    description: '',
    vaccinationStatus: 'Up-to-Date',
  });

  const [selectedPhotos, setSelectedPhotos] = useState<SelectedImageItem[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const isCat = form.species === 'CAT';

  const handlePickImages = async () => {
    if (selectedPhotos.length >= 4) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showAlert({
        type: 'warning',
        title: 'BATAS FOTO',
        message: 'Maksimal 4 foto untuk satu profil hewan.',
        buttons: [{ text: 'Mengerti', variant: 'primary', onPress: hideAlert }],
      });
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const remainingSlots = 4 - selectedPhotos.length;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      selectionLimit: remainingSlots,
      quality: 0.8,
    });

    if (!result.canceled && result.assets) {
      const newItems: SelectedImageItem[] = result.assets.slice(0, remainingSlots).map((asset, idx) => {
        const ext = asset.uri.split('.').pop() || 'jpg';
        return {
          id: `${Date.now()}_${idx}`,
          uri: asset.uri,
          name: asset.fileName || `pet_upload_${Date.now()}_${idx}.${ext}`,
          type: asset.mimeType || `image/${ext.toLowerCase() === 'png' ? 'png' : 'jpeg'}`,
        };
      });

      setSelectedPhotos((prev) => [...prev, ...newItems]);
    }
  };

  const handleRemovePhoto = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedPhotos((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSubmit = async () => {
    if (!form.name.trim()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      showAlert({
        type: 'warning',
        title: 'DATA BELUM LENGKAP',
        message: 'Nama hewan wajib diisi.',
        buttons: [{ text: 'OK', variant: 'primary', onPress: hideAlert }],
      });
      return;
    }

    const years = parseInt(form.ageYears, 10) || 0;
    const months = parseInt(form.ageMonthsExtra, 10) || 0;
    const totalAgeMonths = years * 12 + months;

    const payload = {
      name: form.name.trim(),
      species: form.species,
      breed: form.breed.trim() || undefined,
      gender: form.gender,
      size: form.size,
      ageMonths: totalAgeMonths > 0 ? totalAgeMonths : undefined,
      microchipId: form.microchipId,
      distinctiveFeatures: form.distinctiveFeatures.trim() || undefined,
      description: form.description.trim() || undefined,
      images: selectedPhotos.map(({ uri, name, type }) => ({ uri, name, type })),
    };

    try {
      setSubmitting(true);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      await onSubmit(payload);
    } catch (err: any) {
      showAlert({
        type: 'error',
        title: 'GAGAL MENYIMPAN',
        message: err?.response?.data?.message || err?.message || 'Terjadi kesalahan saat menyimpan data hewan.',
        buttons: [{ text: 'Coba Lagi', variant: 'primary', onPress: hideAlert }],
      });
    } finally {
      setSubmitting(false);
    }
  };

  const isVaccinated = form.vaccinationStatus === 'Up-to-Date';

  return (
    <View style={[styles.container, { backgroundColor: cardBg, borderColor }, cardShadow]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={[styles.dragHandle, { backgroundColor: dividerColor }]} />
        <View style={styles.headerRow}>
          <View style={styles.headerTextWrap}>
            <Text style={[styles.title, { color: textColor }]}>Add a New Pet</Text>
            <Text style={[styles.subtitle, { color: textSecondary }]}>
              Multi-photo profil & paspor digital (Maks 4 foto)
            </Text>
          </View>
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              onClose();
            }}
            style={[styles.closeButton, { backgroundColor: metaChipBg }]}
          >
            <Ionicons name="close" size={17} color={textSecondary} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.formScroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Multi-Photo Grid */}
        <View style={styles.photoSection}>
          <View style={styles.photoHeaderRow}>
            <Text style={[styles.label, { color: textSecondary }]}>FOTO HEWAN ({selectedPhotos.length}/4)</Text>
            {selectedPhotos.length > 0 && (
              <Text style={[styles.photoHint, { color: primaryTint }]}>Foto pertama jadi cover utama</Text>
            )}
          </View>

          <View style={styles.photoGrid}>
            {selectedPhotos.map((photo, index) => (
              <View key={photo.id} style={[styles.photoThumbWrap, { borderColor }]}>
                <Image source={{ uri: photo.uri }} style={styles.photoThumb} />
                {index === 0 && (
                  <View style={[styles.primaryBadge, { backgroundColor: primaryTint }]}>
                    <Text style={styles.primaryBadgeText}>Utama</Text>
                  </View>
                )}
                <Pressable
                  onPress={() => handleRemovePhoto(photo.id)}
                  style={[styles.photoRemoveBtn, { backgroundColor: cardBg, borderColor }]}
                  hitSlop={6}
                >
                  <Ionicons name="close" size={12} color={textColor} />
                </Pressable>
              </View>
            ))}

            {selectedPhotos.length < 4 && (
              <Pressable
                onPress={handlePickImages}
                style={[
                  styles.addPhotoButton,
                  { borderColor: primaryTint, backgroundColor: subtleBgPrimary },
                ]}
              >
                <Ionicons name="camera" size={20} color={primaryTint} />
                <Text style={[styles.addPhotoText, { color: primaryTint }]}>
                  {selectedPhotos.length === 0 ? 'Upload Foto' : '+ Tambah'}
                </Text>
              </Pressable>
            )}
          </View>
        </View>

        {/* Name & Species */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: textSecondary }]}>NAME & SPECIES</Text>
          <View style={styles.rowInputs}>
            <TextInput
              style={[styles.input, styles.flex1, { color: textColor, borderColor, backgroundColor: cardBg }]}
              placeholder={isCat ? "Contoh: Ciki, Mochi" : "Contoh: Milo, Rocky"}
              placeholderTextColor={textSecondary}
              value={form.name}
              onChangeText={(val) => setForm({ ...form, name: val })}
              autoCorrect={false}
            />
            <View style={[styles.speciesToggle, { backgroundColor: metaChipBg }]}>
              {[
                { label: 'Dog', val: 'DOG' as const },
                { label: 'Cat', val: 'CAT' as const },
              ].map((item) => (
                <Pressable
                  key={item.val}
                  onPress={() => {
                    Haptics.selectionAsync();
                    setForm({ ...form, species: item.val });
                  }}
                  style={[styles.speciesOption, form.species === item.val && { backgroundColor: primaryTint }]}
                >
                  <Text
                    style={[
                      styles.speciesText,
                      { color: textSecondary },
                      form.species === item.val && { color: '#FFF' },
                    ]}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>

        {/* Breed & Microchip ID */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: textSecondary }]}>BREED & MICROCHIP ID</Text>
          <View style={styles.rowInputs}>
            <TextInput
              style={[styles.input, styles.flex1, { color: textColor, borderColor, backgroundColor: cardBg }]}
              placeholder={isCat ? "Contoh: British Shorthair, Domestik" : "Contoh: Golden Retriever, Pomeranian"}
              placeholderTextColor={textSecondary}
              value={form.breed}
              onChangeText={(val) => setForm({ ...form, breed: val })}
            />
            <TextInput
              style={[
                styles.input,
                styles.microchipInput,
                { color: textSecondary, borderColor: dividerColor, backgroundColor: metaChipBg },
              ]}
              value={form.microchipId}
              editable={false}
            />
          </View>
        </View>

        {/* Details: Gender, Age, Size */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: textSecondary }]}>DETAILS & SIZE</Text>
          <View style={styles.metricsRow}>
            {/* Gender Toggle */}
            <View style={styles.metricItem}>
              <Text style={[styles.subLabel, { color: textSecondary }]}>Gender</Text>
              <View style={[styles.miniToggle, { backgroundColor: metaChipBg }]}>
                {[
                  { label: 'M', val: 'MALE' as const },
                  { label: 'F', val: 'FEMALE' as const },
                ].map((g) => (
                  <Pressable
                    key={g.val}
                    onPress={() => {
                      Haptics.selectionAsync();
                      setForm({ ...form, gender: g.val });
                    }}
                    style={[styles.miniOption, form.gender === g.val && { backgroundColor: primaryTint }]}
                  >
                    <Text
                      style={[
                        styles.miniText,
                        { color: textSecondary },
                        form.gender === g.val && { color: '#FFF' },
                      ]}
                    >
                      {g.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Age Inputs */}
            <View style={styles.metricItem}>
              <Text style={[styles.subLabel, { color: textSecondary }]}>Thn / Bln</Text>
              <View style={styles.rowAge}>
                <TextInput
                  style={[styles.input, styles.ageHalfInput, { color: textColor, borderColor, backgroundColor: cardBg }]}
                  placeholder="0 Thn"
                  placeholderTextColor={textSecondary}
                  value={form.ageYears}
                  onChangeText={(val) => setForm({ ...form, ageYears: val })}
                  keyboardType="numeric"
                />
                <TextInput
                  style={[styles.input, styles.ageHalfInput, { color: textColor, borderColor, backgroundColor: cardBg }]}
                  placeholder="6 Bln"
                  placeholderTextColor={textSecondary}
                  value={form.ageMonthsExtra}
                  onChangeText={(val) => setForm({ ...form, ageMonthsExtra: val })}
                  keyboardType="numeric"
                />
              </View>
            </View>

            {/* Body Size Toggle */}
            <View style={styles.metricItem}>
              <Text style={[styles.subLabel, { color: textSecondary }]}>Ukuran Tubuh</Text>
              <View style={[styles.miniToggle, { backgroundColor: metaChipBg }]}>
                {(['SMALL', 'MEDIUM', 'LARGE'] as const).map((sz) => (
                  <Pressable
                    key={sz}
                    onPress={() => {
                      Haptics.selectionAsync();
                      setForm({ ...form, size: sz });
                    }}
                    style={[styles.miniOption, form.size === sz && { backgroundColor: primaryTint }]}
                  >
                    <Text
                      style={[
                        styles.miniText,
                        { color: textSecondary },
                        form.size === sz && { color: '#FFF' },
                      ]}
                    >
                      {sz[0]}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </View>
        </View>

        {/* Health Status & Distinctive Features */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: textSecondary }]}>HEALTH & CIRI KHUSUS</Text>
          <View style={styles.rowInputs}>
            <View style={styles.flex1}>
              <Text style={[styles.subLabel, { color: textSecondary }]}>Vaccination</Text>
              <Pressable
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  setForm({
                    ...form,
                    vaccinationStatus: isVaccinated ? 'Pending' : 'Up-to-Date',
                  });
                }}
                style={[
                  styles.statusSelectBtn,
                  { backgroundColor: isVaccinated ? subtleBgSuccess : subtleBgAccent },
                ]}
              >
                <Ionicons
                  name={isVaccinated ? 'shield-checkmark' : 'alert-circle'}
                  size={14}
                  color={isVaccinated ? successColor : errorColor}
                />
                <Text style={[styles.statusSelectText, { color: isVaccinated ? successColor : errorColor }]}>
                  {form.vaccinationStatus}
                </Text>
              </Pressable>
            </View>

            <View style={styles.flex1}>
              <Text style={[styles.subLabel, { color: textSecondary }]}>Ciri Khusus / Belang</Text>
              <TextInput
                style={[styles.input, { color: textColor, borderColor, backgroundColor: cardBg }]}
                placeholder={isCat ? "Contoh: Ekor bengkok, telinga putih" : "Contoh: Bercak mata hitam, ekor panjang"}
                placeholderTextColor={textSecondary}
                value={form.distinctiveFeatures}
                onChangeText={(val) => setForm({ ...form, distinctiveFeatures: val })}
              />
            </View>
          </View>
        </View>

        {/* Optional Description */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: textSecondary }]}>DESKRIPSI PROFIL</Text>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              { color: textColor, borderColor, backgroundColor: cardBg },
            ]}
            placeholder="Tuliskan kepribadian, makanan favorit, atau riwayat perawatan hewan ini..."
            placeholderTextColor={textSecondary}
            value={form.description}
            onChangeText={(val) => setForm({ ...form, description: val })}
            multiline
            numberOfLines={3}
          />
        </View>

        {/* Submit Button */}
        <Pressable
          style={({ pressed }) => [
            styles.submitButton,
            { backgroundColor: primaryTint },
            cardShadow,
            (pressed || submitting) && styles.buttonPressed,
          ]}
          disabled={submitting}
          onPress={handleSubmit}
        >
          <Ionicons name="add-circle-outline" size={18} color="#FFFFFF" />
          <Text style={styles.submitButtonText}>
            {submitting ? 'Menyimpan & Upload...' : 'Save Pet'}
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingTop: THEME.spacing.md,
    paddingHorizontal: THEME.container.padding,
    borderTopLeftRadius: THEME.border.radius,
    borderTopRightRadius: THEME.border.radius,
    maxHeight: '88%',
    flexShrink: 1,
    borderWidth: THEME.border.width,
    borderBottomWidth: 0,
  },
  header: {
    alignItems: 'center',
    marginBottom: THEME.spacing.md,
  },
  dragHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    marginBottom: THEME.spacing.sm + THEME.spacing.xs,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  headerTextWrap: { flex: 1, paddingRight: THEME.spacing.md },
  title: { fontSize: 16, fontFamily: THEME.font.bold, letterSpacing: -0.3 },
  subtitle: { fontSize: 11, fontFamily: THEME.font.medium, marginTop: 2 },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: THEME.border.smallRadius - 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoSection: { marginBottom: THEME.spacing.xs },
  photoHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  photoHint: { fontSize: 10, fontFamily: THEME.font.medium },
  photoGrid: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  photoThumbWrap: {
    width: 68,
    height: 68,
    borderRadius: THEME.border.smallRadius,
    borderWidth: THEME.border.width,
    overflow: 'hidden',
    position: 'relative',
  },
  photoThumb: { width: '100%', height: '100%' },
  primaryBadge: {
    position: 'absolute',
    bottom: 2,
    left: 2,
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 3,
  },
  primaryBadgeText: { color: '#FFFFFF', fontSize: 8, fontFamily: THEME.font.bold },
  photoRemoveBtn: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addPhotoButton: {
    width: 68,
    height: 68,
    borderRadius: THEME.border.smallRadius,
    borderWidth: THEME.border.width,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 2,
  },
  addPhotoText: { fontSize: 9, fontFamily: THEME.font.bold },
  scrollArea: { flexShrink: 1, width: '100%' },
  formScroll: { gap: THEME.spacing.md, paddingBottom: 60 },
  inputGroup: { gap: THEME.spacing.xs + 2 },
  label: { fontSize: 9, fontFamily: THEME.font.bold, letterSpacing: 0.8 },
  subLabel: { fontSize: 10, fontFamily: THEME.font.medium, marginBottom: 4 },
  rowInputs: { flexDirection: 'row', gap: THEME.spacing.xs + 2 },
  flex1: { flex: 1 },
  input: {
    height: 44,
    borderWidth: THEME.border.width,
    borderRadius: THEME.border.smallRadius,
    paddingHorizontal: THEME.spacing.sm + THEME.spacing.xs,
    fontSize: 13,
    fontFamily: THEME.font.medium,
  },
  textArea: {
    height: 70,
    paddingVertical: 8,
    textAlignVertical: 'top',
  },
  microchipInput: { width: 140, textAlign: 'center', fontSize: 11 },
  speciesToggle: {
    flexDirection: 'row',
    borderRadius: THEME.border.smallRadius,
    padding: 3,
    height: 44,
    alignItems: 'center',
  },
  speciesOption: {
    paddingHorizontal: THEME.spacing.sm + THEME.spacing.xs,
    height: '100%',
    justifyContent: 'center',
    borderRadius: THEME.border.smallRadius - 2,
  },
  speciesText: { fontSize: 11, fontFamily: THEME.font.bold },
  metricsRow: { flexDirection: 'row', gap: THEME.spacing.xs + 2 },
  metricItem: { flex: 1 },
  rowAge: { flexDirection: 'row', gap: 4 },
  ageHalfInput: { flex: 1, textAlign: 'center', paddingHorizontal: 4 },
  miniToggle: {
    flexDirection: 'row',
    borderRadius: THEME.border.smallRadius,
    padding: 3,
    height: 44,
    alignItems: 'center',
  },
  miniOption: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: THEME.border.smallRadius - 2,
  },
  miniText: { fontSize: 11, fontFamily: THEME.font.bold },
  statusSelectBtn: {
    height: 44,
    borderRadius: THEME.border.smallRadius,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: THEME.spacing.sm + 2,
  },
  statusSelectText: { fontSize: 12, fontFamily: THEME.font.bold },
  submitButton: {
    height: 48,
    borderRadius: THEME.border.smallRadius,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: THEME.spacing.xs,
  },
  buttonPressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
  submitButtonText: { color: '#FFFFFF', fontSize: 13, fontFamily: THEME.font.bold },
});
