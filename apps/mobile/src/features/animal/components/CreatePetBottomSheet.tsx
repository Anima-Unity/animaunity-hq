import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
  Image
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

interface CreatePetBottomSheetProps {
  onSubmit: (data: any) => void;
  onClose: () => void;
}

export default function CreatePetBottomSheet({ onSubmit, onClose }: CreatePetBottomSheetProps) {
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
    species: 'Dog',
    breed: '',
    microchipId: `ID-${Math.floor(100 + Math.random() * 900)}-${Math.floor(100 + Math.random() * 900)}-X`,
    gender: 'Male',
    age: '',
    weight: '',
    vaccinationStatus: 'Up-to-Date',
    nextVetDate: 'Oct 12, 2026',
    photoUri: null as string | null,
  });

  const handlePickImage = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setForm({ ...form, photoUri: result.assets[0].uri });
    }
  };

  const handleSubmit = () => {
    if (!form.name.trim()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      Alert.alert("Missing Information", "Please enter the pet's name.");
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onSubmit(form);
  };

  const isVaccinated = form.vaccinationStatus === 'Up-to-Date';

  return (
    <View style={[styles.container, { backgroundColor: cardBg, borderColor }, cardShadow]}>
      <View style={styles.header}>
        <View style={[styles.dragHandle, { backgroundColor: dividerColor }]} />
        <View style={styles.headerRow}>
          <View style={styles.headerTextWrap}>
            <Text style={[styles.title, { color: textColor }]}>Add a New Pet</Text>
            <Text style={[styles.subtitle, { color: textSecondary }]}>Fill in their profile and health details</Text>
          </View>
          <Pressable
            onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); onClose(); }}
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
        {/* Photo Picker */}
        <View style={styles.photoPickerContainer}>
          <Pressable
            onPress={handlePickImage}
            style={[
              styles.photoPicker,
              { borderColor: form.photoUri ? primaryTint : borderColor, backgroundColor: subtleBgPrimary },
            ]}
          >
            {form.photoUri ? (
              <Image source={{ uri: form.photoUri }} style={styles.photoPreview} />
            ) : (
              <View style={styles.photoPlaceholder}>
                <Ionicons name="camera" size={22} color={primaryTint} />
                <Text style={[styles.photoText, { color: primaryTint }]}>Upload Photo</Text>
              </View>
            )}
          </Pressable>
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: textSecondary }]}>NAME & SPECIES</Text>
          <View style={styles.rowInputs}>
            <TextInput
              style={[styles.input, styles.flex1, { color: textColor, borderColor, backgroundColor: cardBg }]}
              placeholder="e.g. Milo"
              placeholderTextColor={textSecondary}
              value={form.name}
              onChangeText={(val) => setForm({ ...form, name: val })}
              autoCorrect={false}
            />
            <View style={[styles.speciesToggle, { backgroundColor: metaChipBg }]}>
              {['Dog', 'Cat'].map((item) => (
                <Pressable
                  key={item}
                  onPress={() => { Haptics.selectionAsync(); setForm({ ...form, species: item }); }}
                  style={[styles.speciesOption, form.species === item && { backgroundColor: primaryTint }]}
                >
                  <Text style={[styles.speciesText, { color: textSecondary }, form.species === item && { color: '#FFF' }]}>
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: textSecondary }]}>BREED & MICROCHIP ID</Text>
          <View style={styles.rowInputs}>
            <TextInput
              style={[styles.input, styles.flex1, { color: textColor, borderColor, backgroundColor: cardBg }]}
              placeholder="e.g. Golden Retriever"
              placeholderTextColor={textSecondary}
              value={form.breed}
              onChangeText={(val) => setForm({ ...form, breed: val })}
            />
            <TextInput
              style={[styles.input, styles.microchipInput, { color: textSecondary, borderColor: dividerColor, backgroundColor: metaChipBg }]}
              value={form.microchipId}
              editable={false}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: textSecondary }]}>DETAILS</Text>
          <View style={styles.metricsRow}>
            <View style={styles.metricItem}>
              <Text style={[styles.subLabel, { color: textSecondary }]}>Gender</Text>
              <View style={[styles.miniToggle, { backgroundColor: metaChipBg }]}>
                {['Male', 'Female'].map((g) => (
                  <Pressable
                    key={g}
                    onPress={() => { Haptics.selectionAsync(); setForm({ ...form, gender: g }); }}
                    style={[styles.miniOption, form.gender === g && { backgroundColor: primaryTint }]}
                  >
                    <Text style={[styles.miniText, { color: textSecondary }, form.gender === g && { color: '#FFF' }]}>
                      {g === 'Male' ? 'M' : 'F'}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={styles.metricItem}>
              <Text style={[styles.subLabel, { color: textSecondary }]}>Age</Text>
              <TextInput
                style={[styles.input, { color: textColor, borderColor, backgroundColor: cardBg }]}
                placeholder="Years"
                placeholderTextColor={textSecondary}
                value={form.age}
                onChangeText={(val) => setForm({ ...form, age: val })}
                keyboardType="numeric"
              />
            </View>

            <View style={styles.metricItem}>
              <Text style={[styles.subLabel, { color: textSecondary }]}>Weight</Text>
              <TextInput
                style={[styles.input, { color: textColor, borderColor, backgroundColor: cardBg }]}
                placeholder="kg"
                placeholderTextColor={textSecondary}
                value={form.weight}
                onChangeText={(val) => setForm({ ...form, weight: val })}
                keyboardType="decimal-pad"
              />
            </View>
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: textSecondary }]}>HEALTH STATUS</Text>
          <View style={styles.rowInputs}>
            <View style={styles.flex1}>
              <Text style={[styles.subLabel, { color: textSecondary }]}>Vaccination</Text>
              <Pressable
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  setForm({ ...form, vaccinationStatus: isVaccinated ? 'Pending' : 'Up-to-Date' });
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
              <Text style={[styles.subLabel, { color: textSecondary }]}>Next Vet Schedule</Text>
              <TextInput
                style={[styles.input, { color: textColor, borderColor, backgroundColor: cardBg }]}
                value={form.nextVetDate}
                onChangeText={(val) => setForm({ ...form, nextVetDate: val })}
              />
            </View>
          </View>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.submitButton,
            { backgroundColor: primaryTint },
            cardShadow,
            pressed && styles.buttonPressed,
          ]}
          onPress={handleSubmit}
        >
          <Ionicons name="add-circle-outline" size={18} color="#FFFFFF" />
          <Text style={styles.submitButtonText}>Save Pet</Text>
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
    maxHeight: '85%',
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

  photoPickerContainer: { alignItems: 'center', marginBottom: THEME.spacing.xs },
  photoPicker: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: THEME.border.width,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  photoPreview: { width: '100%', height: '100%' },
  photoPlaceholder: { alignItems: 'center', gap: 3 },
  photoText: { fontSize: 8, fontFamily: THEME.font.bold, letterSpacing: 0.2 },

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
