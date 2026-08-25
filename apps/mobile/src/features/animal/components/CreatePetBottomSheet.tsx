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
  const primaryTint = useThemeColor({}, 'tint');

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

  return (
    <View style={[styles.container, { backgroundColor: cardBg, borderColor }]}>
      <View style={styles.header}>
        <View style={styles.dragHandle} />
        <View style={styles.headerRow}>
          <View style={styles.headerTextWrap}>
            <Text style={[styles.title, { color: textColor }]}>Register Ecosystem Pet</Text>
            <Text style={[styles.subtitle, { color: textSecondary }]}>Add comprehensive biometric telemetry</Text>
          </View>
          <Pressable 
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              onClose();
            }} 
            style={styles.closeButton}
          >
            <Ionicons name="close" size={18} color={textSecondary} />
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
          <Pressable onPress={handlePickImage} style={[styles.photoPicker, { borderColor, backgroundColor: cardBg }]}>
            {form.photoUri ? (
              <Image source={{ uri: form.photoUri }} style={styles.photoPreview} />
            ) : (
              <View style={styles.photoPlaceholder}>
                <Ionicons name="camera" size={24} color={primaryTint} />
                <Text style={[styles.photoText, { color: textSecondary }]}>Upload Photo</Text>
              </View>
            )}
          </Pressable>
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: textSecondary }]}>PET NAME & SPECIES</Text>
          <View style={styles.rowInputs}>
            <TextInput 
              style={[styles.input, styles.flex1, { color: textColor, borderColor, backgroundColor: cardBg }]}
              placeholder="e.g. Milo"
              placeholderTextColor={textSecondary}
              value={form.name}
              onChangeText={(val) => setForm({...form, name: val})}
              autoCorrect={false}
            />
            <View style={styles.speciesToggle}>
              {['Dog', 'Cat'].map((item) => (
                <Pressable 
                  key={item}
                  onPress={() => {
                    Haptics.selectionAsync();
                    setForm({...form, species: item});
                  }}
                  style={[
                    styles.speciesOption, 
                    form.species === item && { backgroundColor: primaryTint }
                  ]}
                >
                  <Text style={[styles.speciesText, form.species === item && { color: '#FFF' }]}>{item}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: textSecondary }]}>BREED & SYSTEM MICROCHIP ID</Text>
          <View style={styles.rowInputs}>
            <TextInput 
              style={[styles.input, styles.flex1, { color: textColor, borderColor, backgroundColor: cardBg }]}
              placeholder="e.g. Golden Retriever"
              placeholderTextColor={textSecondary}
              value={form.breed}
              onChangeText={(val) => setForm({...form, breed: val})}
            />
            <TextInput 
              style={[styles.input, styles.microchipInput, { color: textSecondary, borderColor, backgroundColor: cardBg }]}
              value={form.microchipId}
              editable={false}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: textSecondary }]}>BIOMETRIC METRICS</Text>
          <View style={styles.metricsRow}>
            <View style={styles.metricItem}>
              <Text style={[styles.subLabel, { color: textSecondary }]}>Gender</Text>
              <View style={styles.miniToggle}>
                {['Male', 'Female'].map((g) => (
                  <Pressable 
                    key={g} 
                    onPress={() => {
                      Haptics.selectionAsync();
                      setForm({...form, gender: g});
                    }}
                    style={[styles.miniOption, form.gender === g && { backgroundColor: primaryTint }]}
                  >
                    <Text style={[styles.miniText, form.gender === g && { color: '#FFF' }]}>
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
                onChangeText={(val) => setForm({...form, age: val})}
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
                onChangeText={(val) => setForm({...form, weight: val})}
                keyboardType="decimal-pad"
              />
            </View>
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: textSecondary }]}>MEDICAL ECOSYSTEM STATUS</Text>
          <View style={styles.rowInputs}>
            <View style={styles.flex1}>
              <Text style={[styles.subLabel, { color: textSecondary }]}>Vaccination</Text>
              <Pressable 
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  setForm({
                    ...form, 
                    vaccinationStatus: form.vaccinationStatus === 'Up-to-Date' ? 'Pending' : 'Up-to-Date'
                  });
                }}
                style={[
                  styles.statusSelectBtn, 
                  { 
                    borderColor, 
                    backgroundColor: form.vaccinationStatus === 'Up-to-Date' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)' 
                  }
                ]}
              >
                <Ionicons 
                  name={form.vaccinationStatus === 'Up-to-Date' ? 'shield-checkmark' : 'alert-circle'} 
                  size={14} 
                  color={form.vaccinationStatus === 'Up-to-Date' ? '#10B981' : '#EF4444'} 
                />
                <Text style={[styles.statusSelectText, { color: form.vaccinationStatus === 'Up-to-Date' ? '#10B981' : '#EF4444' }]}>
                  {form.vaccinationStatus}
                </Text>
              </Pressable>
            </View>

            <View style={styles.flex1}>
              <Text style={[styles.subLabel, { color: textSecondary }]}>Next Vet Schedule</Text>
              <TextInput 
                style={[styles.input, { color: textColor, borderColor, backgroundColor: cardBg }]}
                value={form.nextVetDate}
                onChangeText={(val) => setForm({...form, nextVetDate: val})}
              />
            </View>
          </View>
        </View>

        <Pressable 
          style={({ pressed }) => [
            styles.submitButton, 
            { backgroundColor: primaryTint },
            pressed && styles.buttonPressed
          ]}
          onPress={handleSubmit}
        >
          <Ionicons name="add-circle-outline" size={18} color="#FFFFFF" />
          <Text style={styles.submitButtonText}>Commit to Ecosystem</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingTop: 16,
    paddingHorizontal: 16,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '85%',
    flexShrink: 1,
    borderWidth: 1,
    borderBottomWidth: 0,
  },
  header: {
    alignItems: 'center',
    marginBottom: 16,
  },
  dragHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(150,150,150,0.4)',
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  headerTextWrap: {
    flex: 1,
    paddingRight: 16,
  },
  title: {
    fontSize: 16,
    fontFamily: THEME.font.bold,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 11,
    fontFamily: THEME.font.medium,
    marginTop: 2,
  },
  closeButton: {
    padding: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(150,150,150,0.1)',
  },
  photoPickerContainer: {
    alignItems: 'center',
    marginBottom: 8,
  },
  photoPicker: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 1,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  photoPreview: {
    width: '100%',
    height: '100%',
  },
  photoPlaceholder: {
    alignItems: 'center',
    gap: 2,
  },
  photoText: {
    fontSize: 8,
    fontFamily: THEME.font.bold,
  },
  scrollArea: {
    flexShrink: 1,
    width: '100%',
  },
  formScroll: {
    gap: 16,
    paddingBottom: 60, 
  },
  inputGroup: {
    gap: 6,
  },
  label: {
    fontSize: 9,
    fontFamily: THEME.font.bold,
    letterSpacing: 0.8,
  },
  subLabel: {
    fontSize: 10,
    fontFamily: THEME.font.medium,
    marginBottom: 4,
  },
  rowInputs: {
    flexDirection: 'row',
    gap: 8,
  },
  flex1: {
    flex: 1,
  },
  input: {
    height: 42,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 13,
    fontFamily: THEME.font.medium,
  },
  microchipInput: {
    width: 140,
    textAlign: 'center',
    fontSize: 11,
  },
  speciesToggle: {
    flexDirection: 'row',
    backgroundColor: 'rgba(150,150,150,0.1)',
    borderRadius: 10,
    padding: 3,
    height: 42,
    alignItems: 'center',
  },
  speciesOption: {
    paddingHorizontal: 12,
    height: '100%',
    justifyContent: 'center',
    borderRadius: 8,
  },
  speciesText: {
    fontSize: 11,
    fontFamily: THEME.font.bold,
    color: '#888',
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  metricItem: {
    flex: 1,
  },
  miniToggle: {
    flexDirection: 'row',
    backgroundColor: 'rgba(150,150,150,0.1)',
    borderRadius: 10,
    padding: 3,
    height: 42,
    alignItems: 'center',
  },
  miniOption: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  miniText: {
    fontSize: 11,
    fontFamily: THEME.font.bold,
    color: '#888',
  },
  statusSelectBtn: {
    height: 42,
    borderWidth: 1,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 10,
  },
  statusSelectText: {
    fontSize: 12,
    fontFamily: THEME.font.bold,
  },
  submitButton: {
    height: 46,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }]
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontFamily: THEME.font.bold,
  },
});
