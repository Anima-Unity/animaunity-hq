// apps/mobile/src/app/pet/[id]/edit.tsx
import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Image,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useAlertStore } from '@/store/useAlertStore';
import { animalApi } from '@/features/animal/services/animalApi';
import { PetProfile, PetUpdatePayload } from '@/features/animal/types';

const SPECIES_OPTIONS = ['DOG', 'CAT', 'BIRD', 'OTHER'];
const GENDER_OPTIONS = ['MALE', 'FEMALE'];
const SIZE_OPTIONS = ['SMALL', 'MEDIUM', 'LARGE'];
const STATUS_OPTIONS = ['AVAILABLE', 'ADOPTED', 'PENDING'];

export default function EditPetScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const showAlert = useAlertStore((state) => state.showAlert);
  const hideAlert = useAlertStore((state) => state.hideAlert);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [species, setSpecies] = useState('CAT');
  const [breed, setBreed] = useState('');
  const [color, setColor] = useState('');
  const [ageMonths, setAgeMonths] = useState('');
  const [gender, setGender] = useState('MALE');
  const [size, setSize] = useState('MEDIUM');
  const [status, setStatus] = useState('AVAILABLE');
  const [microchipId, setMicrochipId] = useState('');
  const [distinctiveFeatures, setDistinctiveFeatures] = useState('');
  const [description, setDescription] = useState('');

  // Existing & New Photos
  const [existingPhotos, setExistingPhotos] = useState<{ id: string; url: string }[]>([]);
  const [newPhotos, setNewPhotos] = useState<{ uri: string; name: string; type: string }[]>([]);

  // Theme Tokens
  const appBackground = useThemeColor({}, 'background');
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const dividerColor = useThemeColor({}, 'divider');
  const primaryTint = useThemeColor({}, 'tint');
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');
  const accentColor = useThemeColor({}, 'accent');

  const loadPetData = useCallback(async () => {
    if (!id) return;
    try {
      setLoading(true);
      const data: PetProfile = await animalApi.getPetById(id);
      setName(data.name || '');
      setSpecies(data.species?.toUpperCase() || 'CAT');
      setBreed(data.breed || '');
      setColor(data.color || '');
      setAgeMonths(data.ageMonths ? String(data.ageMonths) : '');
      setGender(data.gender?.toUpperCase() || 'MALE');
      setSize(data.size?.toUpperCase() || 'MEDIUM');
      setStatus(data.status?.toUpperCase() || 'AVAILABLE');
      setMicrochipId(data.microchipId || '');
      setDistinctiveFeatures(data.distinctiveFeatures || '');
      setDescription(data.description || '');

      if (data.photos && data.photos.length > 0) {
        setExistingPhotos(data.photos.map((p) => ({ id: p.id, url: p.photoUrl })));
      } else if (data.photoUrls && data.photoUrls.length > 0) {
        setExistingPhotos(data.photoUrls.map((url, index) => ({ id: `legacy-${index}`, url })));
      }
    } catch (err: any) {
      showAlert({
        type: 'error',
        title: 'GAGAL MEMUAT',
        message: err?.response?.data?.message || 'Gagal memuat profil hewan untuk diedit.',
        buttons: [
          {
            text: 'Kembali',
            variant: 'primary',
            onPress: () => {
              hideAlert();
              router.back();
            },
          },
        ],
      });
    } finally {
      setLoading(false);
    }
  }, [id, showAlert, hideAlert, router]);

  useEffect(() => {
    loadPetData();
  }, [loadPetData]);

  const handlePickPhoto = async () => {
    const totalCurrentPhotos = existingPhotos.length + newPhotos.length;
    if (totalCurrentPhotos >= 4) {
      showAlert({
        type: 'warning',
        title: 'BATAS FOTO TERCAPAI',
        message: 'Maksimal 4 foto untuk satu profil hewan.',
        buttons: [{ text: 'Mengerti', variant: 'primary', onPress: hideAlert }],
      });
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      const asset = result.assets[0];
      const filename = asset.uri.split('/').pop() || `pet_${Date.now()}.jpg`;
      const match = /\.(\w+)$/.exec(filename);
      const type = match ? `image/${match[1]}` : 'image/jpeg';

      setNewPhotos((prev) => [...prev, { uri: asset.uri, name: filename, type }]);
    }
  };

  const handleRemoveExistingPhoto = async (photoId: string) => {
    if (!id) return;
    showAlert({
      type: 'warning',
      title: 'HAPUS FOTO',
      message: 'Apakah Anda yakin ingin menghapus foto ini?',
      buttons: [
        {
          text: 'Hapus',
          variant: 'danger',
          onPress: async () => {
            hideAlert();
            try {
              if (!photoId.startsWith('legacy-')) {
                await animalApi.deletePetPhoto(id, photoId);
              }
              setExistingPhotos((prev) => prev.filter((p) => p.id !== photoId));
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            } catch (err: any) {
              showAlert({
                type: 'error',
                title: 'GAGAL HAPUS FOTO',
                message: err?.response?.data?.message || 'Gagal menghapus foto.',
                buttons: [{ text: 'OK', variant: 'primary', onPress: hideAlert }],
              });
            }
          },
        },
        { text: 'Batal', variant: 'cancel', onPress: hideAlert },
      ],
    });
  };

  const handleRemoveNewPhoto = (index: number) => {
    setNewPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleDeletePet = () => {
    if (!id) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    showAlert({
      type: 'warning',
      title: 'HAPUS PROFIL HEWAN',
      message: `Data paspor dan riwayat ${name || 'hewan ini'} akan dihapus secara permanen. Lanjutkan?`,
      buttons: [
        {
          text: 'Hapus Permanen',
          variant: 'danger',
          onPress: async () => {
            hideAlert();
            try {
              await animalApi.deletePet(id);
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              router.replace('/(tabs)/my-pets' as any);
            } catch (err: any) {
              showAlert({
                type: 'error',
                title: 'GAGAL MENGHAPUS',
                message: err?.response?.data?.message || 'Gagal menghapus profil hewan.',
                buttons: [{ text: 'OK', variant: 'primary', onPress: hideAlert }],
              });
            }
          },
        },
        { text: 'Batal', variant: 'cancel', onPress: hideAlert },
      ],
    });
  };

  const handleSubmit = async () => {
    if (!id) return;
    if (!name.trim()) {
      showAlert({
        type: 'warning',
        title: 'FORM TIDAK LENGKAP',
        message: 'Nama hewan wajib diisi.',
        buttons: [{ text: 'OK', variant: 'primary', onPress: hideAlert }],
      });
      return;
    }

    try {
      setSubmitting(true);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

      const payload: PetUpdatePayload = {
        name: name.trim(),
        species,
        breed: breed.trim() || undefined,
        color: color.trim() || undefined,
        ageMonths: ageMonths ? parseInt(ageMonths, 10) : undefined,
        gender,
        size,
        status,
        microchipId: microchipId.trim() || undefined,
        distinctiveFeatures: distinctiveFeatures.trim() || undefined,
        description: description.trim() || undefined,
      };

      await animalApi.updatePet(id, payload);

      if (newPhotos.length > 0) {
        await animalApi.uploadPetPhotos(id, newPhotos);
      }

      showAlert({
        type: 'success',
        title: 'BERHASIL DISIMPAN',
        message: `Profil ${name} berhasil diperbarui.`,
        buttons: [
          {
            text: 'Selesai',
            variant: 'primary',
            onPress: () => {
              hideAlert();
              router.back();
            },
          },
        ],
      });
    } catch (err: any) {
      showAlert({
        type: 'error',
        title: 'GAGAL MENYIMPAN',
        message: err?.response?.data?.message || 'Terjadi kesalahan saat memperbarui data.',
        buttons: [{ text: 'Coba Lagi', variant: 'primary', onPress: hideAlert }],
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: appBackground }]}>
        <ActivityIndicator size="large" color={primaryTint} />
        <Text style={[styles.loadingText, { color: textSecondary }]}>Memuat data profil...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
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
        <Text style={[styles.headerTitle, { color: textColor }]}>Edit Profil {name}</Text>
        <View style={{ width: 36 }} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 110 }]}
          showsVerticalScrollIndicator={false}
        >
          {/* Photos Block */}
          <View style={styles.sectionBlock}>
            <Text style={[styles.sectionTitle, { color: textColor }]}>Foto Profil (Maksimal 4)</Text>
            <View style={styles.photosGrid}>
              {existingPhotos.map((photo) => (
                <View key={photo.id} style={[styles.photoCard, { borderColor: borderDefault }]}>
                  <Image source={{ uri: photo.url }} style={styles.photoThumb} />
                  <Pressable
                    style={styles.deletePhotoBtn}
                    onPress={() => handleRemoveExistingPhoto(photo.id)}
                    hitSlop={6}
                  >
                    <Ionicons name="close" size={13} color="#FFFFFF" />
                  </Pressable>
                </View>
              ))}

              {newPhotos.map((photo, idx) => (
                <View key={idx} style={[styles.photoCard, { borderColor: primaryTint }]}>
                  <Image source={{ uri: photo.uri }} style={styles.photoThumb} />
                  <Pressable
                    style={styles.deletePhotoBtn}
                    onPress={() => handleRemoveNewPhoto(idx)}
                    hitSlop={6}
                  >
                    <Ionicons name="close" size={13} color="#FFFFFF" />
                  </Pressable>
                  <View style={[styles.newBadge, { backgroundColor: primaryTint }]}>
                    <Text style={styles.newBadgeText}>Baru</Text>
                  </View>
                </View>
              ))}

              {existingPhotos.length + newPhotos.length < 4 && (
                <Pressable
                  style={[styles.addPhotoCard, { backgroundColor: cardBg, borderColor: borderDefault }]}
                  onPress={handlePickPhoto}
                >
                  <Ionicons name="camera-outline" size={24} color={primaryTint} />
                  <Text style={[styles.addPhotoText, { color: primaryTint }]}>Tambah</Text>
                </Pressable>
              )}
            </View>
          </View>

          {/* Identity Block */}
          <View style={[styles.cardContainer, { backgroundColor: cardBg, borderColor: borderDefault }]}>
            <Text style={[styles.cardTitle, { color: textColor }]}>Informasi Utama</Text>

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: textSecondary }]}>NAMA HEWAN *</Text>
              <TextInput
                style={[styles.textInput, { color: textColor, borderColor: borderDefault, backgroundColor: appBackground }]}
                value={name}
                onChangeText={setName}
                placeholder="Contoh: Milo, Ciki"
                placeholderTextColor={textSecondary}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: textSecondary }]}>SPESIES</Text>
              <View style={styles.pillGroup}>
                {SPECIES_OPTIONS.map((opt) => (
                  <Pressable
                    key={opt}
                    onPress={() => {
                      Haptics.selectionAsync();
                      setSpecies(opt);
                    }}
                    style={[
                      styles.choicePill,
                      { borderColor: borderDefault, backgroundColor: appBackground },
                      species === opt && { backgroundColor: subtleBgPrimary, borderColor: primaryTint },
                    ]}
                  >
                    <Text style={[styles.choicePillText, { color: species === opt ? primaryTint : textSecondary }]}>
                      {opt}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={styles.inputRow}>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={[styles.inputLabel, { color: textSecondary }]}>RAS / BREED</Text>
                <TextInput
                  style={[styles.textInput, { color: textColor, borderColor: borderDefault, backgroundColor: appBackground }]}
                  value={breed}
                  onChangeText={setBreed}
                  placeholder="Contoh: Domestik"
                  placeholderTextColor={textSecondary}
                />
              </View>

              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={[styles.inputLabel, { color: textSecondary }]}>WARNA</Text>
                <TextInput
                  style={[styles.textInput, { color: textColor, borderColor: borderDefault, backgroundColor: appBackground }]}
                  value={color}
                  onChangeText={setColor}
                  placeholder="Contoh: Oranye"
                  placeholderTextColor={textSecondary}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: textSecondary }]}>JENIS KELAMIN</Text>
              <View style={styles.pillGroup}>
                {GENDER_OPTIONS.map((opt) => (
                  <Pressable
                    key={opt}
                    onPress={() => {
                      Haptics.selectionAsync();
                      setGender(opt);
                    }}
                    style={[
                      styles.choicePill,
                      { borderColor: borderDefault, backgroundColor: appBackground },
                      gender === opt && { backgroundColor: subtleBgPrimary, borderColor: primaryTint },
                    ]}
                  >
                    <Ionicons
                      name={opt === 'MALE' ? 'male' : 'female'}
                      size={13}
                      color={gender === opt ? primaryTint : textSecondary}
                    />
                    <Text style={[styles.choicePillText, { color: gender === opt ? primaryTint : textSecondary }]}>
                      {opt === 'MALE' ? 'Jantan' : 'Betina'}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={styles.inputRow}>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={[styles.inputLabel, { color: textSecondary }]}>ESTIMASI USIA (BULAN)</Text>
                <TextInput
                  style={[styles.textInput, { color: textColor, borderColor: borderDefault, backgroundColor: appBackground }]}
                  value={ageMonths}
                  onChangeText={setAgeMonths}
                  placeholder="Contoh: 14"
                  keyboardType="numeric"
                  placeholderTextColor={textSecondary}
                />
              </View>

              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={[styles.inputLabel, { color: textSecondary }]}>UKURAN</Text>
                <View style={styles.pillGroup}>
                  {SIZE_OPTIONS.map((opt) => (
                    <Pressable
                      key={opt}
                      onPress={() => {
                        Haptics.selectionAsync();
                        setSize(opt);
                      }}
                      style={[
                        styles.choicePillSmall,
                        { borderColor: borderDefault, backgroundColor: appBackground },
                        size === opt && { backgroundColor: subtleBgPrimary, borderColor: primaryTint },
                      ]}
                    >
                      <Text style={[styles.choicePillTextSmall, { color: size === opt ? primaryTint : textSecondary }]}>
                        {opt[0]}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            </View>
          </View>

          {/* Details Block */}
          <View style={[styles.cardContainer, { backgroundColor: cardBg, borderColor: borderDefault }]}>
            <Text style={[styles.cardTitle, { color: textColor }]}>Paspor & Medis</Text>

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: textSecondary }]}>NO. MICROCHIP</Text>
              <TextInput
                style={[styles.textInput, { color: textColor, borderColor: borderDefault, backgroundColor: appBackground }]}
                value={microchipId}
                onChangeText={setMicrochipId}
                placeholder="Contoh: #392-X"
                placeholderTextColor={textSecondary}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: textSecondary }]}>STATUS LISTING</Text>
              <View style={styles.pillGroup}>
                {STATUS_OPTIONS.map((opt) => (
                  <Pressable
                    key={opt}
                    onPress={() => {
                      Haptics.selectionAsync();
                      setStatus(opt);
                    }}
                    style={[
                      styles.choicePill,
                      { borderColor: borderDefault, backgroundColor: appBackground },
                      status === opt && { backgroundColor: subtleBgPrimary, borderColor: primaryTint },
                    ]}
                  >
                    <Text style={[styles.choicePillText, { color: status === opt ? primaryTint : textSecondary }]}>
                      {opt}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: textSecondary }]}>CIRI KHAS & KARAKTER</Text>
              <TextInput
                style={[styles.textInput, { color: textColor, borderColor: borderDefault, backgroundColor: appBackground }]}
                value={distinctiveFeatures}
                onChangeText={setDistinctiveFeatures}
                placeholder="Contoh: Ekor bengkok, ramah dengan anak"
                placeholderTextColor={textSecondary}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: textSecondary }]}>DESKRIPSI LENGKAP</Text>
              <TextInput
                style={[styles.textArea, { color: textColor, borderColor: borderDefault, backgroundColor: appBackground }]}
                value={description}
                onChangeText={setDescription}
                placeholder="Tulis riwayat singkat atau catatan perawatan..."
                placeholderTextColor={textSecondary}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>
          </View>

          {/* Danger Zone: Delete Pet */}
          <View style={[styles.dangerZoneCard, { backgroundColor: subtleBgAccent, borderColor: accentColor }]}>
            <View style={styles.dangerZoneHeader}>
              <Ionicons name="trash-bin-outline" size={18} color={accentColor} />
              <Text style={[styles.dangerZoneTitle, { color: accentColor }]}>Hapus Profil Hewan</Text>
            </View>
            <Text style={[styles.dangerZoneDesc, { color: textSecondary }]}>
              Menghapus profil paspor hewan ini secara permanen dari sistem AnimaUnity.
            </Text>
            <Pressable
              style={[styles.deleteButton, { backgroundColor: accentColor }]}
              onPress={handleDeletePet}
            >
              <Ionicons name="trash-outline" size={16} color="#FFFFFF" />
              <Text style={styles.deleteButtonText}>Hapus Profil Ini</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Bottom Save Bar */}
      <View
        style={[
          styles.bottomBar,
          {
            backgroundColor: appBackground,
            borderTopColor: dividerColor,
            paddingBottom: Math.max(insets.bottom, 16),
          },
        ]}
      >
        <Pressable
          style={({ pressed }) => [
            styles.saveButton,
            { backgroundColor: primaryTint, opacity: submitting || pressed ? 0.85 : 1 },
          ]}
          disabled={submitting}
          onPress={handleSubmit}
        >
          {submitting ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <>
              <Ionicons name="checkmark-circle-outline" size={18} color="#FFFFFF" />
              <Text style={styles.saveButtonText}>Simpan Perubahan</Text>
            </>
          )}
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  loadingText: { fontFamily: THEME.font.medium, fontSize: 14, marginTop: 12 },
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
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 16.5, letterSpacing: -0.3 },
  scrollContent: { padding: THEME.container.padding, gap: 18 },
  sectionBlock: { gap: 10 },
  sectionTitle: { fontFamily: THEME.font.bold, fontSize: 14, letterSpacing: -0.2 },
  photosGrid: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  photoCard: {
    width: 74,
    height: 74,
    borderRadius: 14,
    borderWidth: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  photoThumb: { width: '100%', height: '100%' },
  deletePhotoBtn: {
    position: 'absolute',
    top: 3,
    right: 3,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(0,0,0,0.65)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  newBadge: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 1.5,
    alignItems: 'center',
  },
  newBadgeText: { color: '#FFF', fontSize: 8.5, fontFamily: THEME.font.bold },
  addPhotoCard: {
    width: 74,
    height: 74,
    borderRadius: 14,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  addPhotoText: { fontFamily: THEME.font.bold, fontSize: 10 },
  cardContainer: { borderRadius: 20, borderWidth: 1, padding: 16, gap: 14 },
  cardTitle: { fontFamily: THEME.font.bold, fontSize: 15, letterSpacing: -0.2 },
  inputGroup: { gap: 6 },
  inputRow: { flexDirection: 'row', gap: 10 },
  inputLabel: { fontFamily: THEME.font.bold, fontSize: 10, letterSpacing: 0.5 },
  textInput: {
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    fontFamily: THEME.font.medium,
    fontSize: 13.5,
  },
  textArea: {
    minHeight: 88,
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    fontFamily: THEME.font.regular,
    fontSize: 13.5,
  },
  pillGroup: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  choicePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: THEME.border.pillRadius,
    borderWidth: 1,
  },
  choicePillText: { fontFamily: THEME.font.bold, fontSize: 11.5 },
  choicePillSmall: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  choicePillTextSmall: { fontFamily: THEME.font.bold, fontSize: 12 },
  dangerZoneCard: { borderRadius: 20, borderWidth: 1, padding: 16, gap: 10, marginTop: 8 },
  dangerZoneHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dangerZoneTitle: { fontFamily: THEME.font.bold, fontSize: 14.5 },
  dangerZoneDesc: { fontFamily: THEME.font.regular, fontSize: 12.5, lineHeight: 18 },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: THEME.border.pillRadius,
    gap: 6,
    marginTop: 4,
  },
  deleteButtonText: { color: '#FFFFFF', fontFamily: THEME.font.bold, fontSize: 13 },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: THEME.container.padding,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: THEME.border.pillRadius,
    gap: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  saveButtonText: { color: '#FFFFFF', fontFamily: THEME.font.bold, fontSize: 14.5 },
});
