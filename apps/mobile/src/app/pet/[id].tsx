import React from 'react';
import { StyleSheet, View, Text, ScrollView, Image, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

export default function PetDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const appBackground = useThemeColor({}, 'background');
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const primaryTint = useThemeColor({}, 'tint');

  // Contoh data dummy detail pet berdasarkan ID 
  // (Nanti bisa diganti dengan fetch data dari state global atau database/API)
  const petData = {
    id: id || '1',
    name: id === '2' ? 'Luna' : 'Milo',
    species: id === '2' ? 'CAT' : 'DOG',
    breed: id === '2' ? 'Persian Domestic' : 'Golden Retriever',
    gender: id === '2' ? 'Female' : 'Male',
    microchipNumber: id === '2' ? '104-773-Y' : '882-901-X',
    ageDisplay: id === '2' ? '1 Year' : '2 Years',
    photoUri: id === '2' 
      ? 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=500&auto=format&fit=crop'
      : 'https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=500&auto=format&fit=crop',
    medicalRecord: {
      vaccinationStatus: 'Up-to-Date',
      weight: id === '2' ? 4.2 : 28.5,
      nextVeterinaryVisit: 'Oct 12, 2026',
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: borderDefault }]}>
        <Pressable 
          onPress={() => router.back()} 
          style={[styles.backButton, { backgroundColor: cardBg, borderColor: borderDefault }]}
        >
          <Ionicons name="arrow-back" size={18} color={textColor} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: textColor }]}>Pet Profile</Text>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Foto & Info Utama */}
        <View style={styles.profileHeader}>
          <Image source={{ uri: petData.photoUri }} style={styles.petImage} />
          <Text style={[styles.petName, { color: textColor }]}>{petData.name}</Text>
          <Text style={[styles.petBreed, { color: textSecondary }]}>{petData.breed} • {petData.ageDisplay}</Text>
          
          <View style={[styles.badgeContainer, { backgroundColor: 'rgba(16, 185, 129, 0.1)' }]}>
            <Ionicons name="shield-checkmark" size={14} color="#10B981" />
            <Text style={styles.badgeText}>Verified Microchip: {petData.microchipNumber}</Text>
          </View>
        </View>

        {/* Informasi Detail / Medical Record */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Medical & Health Overview</Text>
          
          <View style={[styles.infoCard, { backgroundColor: cardBg, borderColor: borderDefault }]}>
            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <Ionicons name="fitness-outline" size={20} color={primaryTint} />
                <Text style={[styles.infoLabel, { color: textSecondary }]}>Weight</Text>
                <Text style={[styles.infoValue, { color: textColor }]}>{petData.medicalRecord.weight} kg</Text>
              </View>
              <View style={[styles.divider, { backgroundColor: borderDefault }]} />
              <View style={styles.infoItem}>
                <Ionicons name="medkit-outline" size={20} color={primaryTint} />
                <Text style={[styles.infoLabel, { color: textSecondary }]}>Vaccination</Text>
                <Text style={[styles.infoValue, { color: textColor }]}>{petData.medicalRecord.vaccinationStatus}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Next Vet Visit Card */}
        <View style={[styles.vetCard, { backgroundColor: cardBg, borderColor: borderDefault }]}>
          <View style={styles.vetCardLeft}>
            <Ionicons name="calendar-outline" size={22} color="#3B82F6" />
            <View>
              <Text style={[styles.vetTitle, { color: textColor }]}>Next Veterinary Visit</Text>
              <Text style={[styles.vetDate, { color: textSecondary }]}>{petData.medicalRecord.nextVeterinaryVisit}</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={18} color={textSecondary} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: { fontSize: 16, fontFamily: THEME.font.bold },
  scrollContent: { padding: 24, paddingBottom: 100 },
  profileHeader: { alignItems: 'center', marginBottom: 24 },
  petImage: { width: 110, height: 110, borderRadius: 55, marginBottom: 16 },
  petName: { fontSize: 24, fontFamily: THEME.font.bold, marginBottom: 4 },
  petBreed: { fontSize: 14, fontFamily: THEME.font.medium, marginBottom: 12 },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  badgeText: { color: '#10B981', fontSize: 12, fontFamily: THEME.font.bold },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 16, fontFamily: THEME.font.bold, marginBottom: 12 },
  infoCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  infoItem: { alignItems: 'center', gap: 4, flex: 1 },
  infoLabel: { fontSize: 12, fontFamily: THEME.font.medium },
  infoValue: { fontSize: 16, fontFamily: THEME.font.bold },
  divider: { width: 1, height: '80%' },
  vetCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
  },
  vetCardLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  vetTitle: { fontSize: 14, fontFamily: THEME.font.bold },
  vetDate: { fontSize: 12, fontFamily: THEME.font.medium, marginTop: 2 },
});
