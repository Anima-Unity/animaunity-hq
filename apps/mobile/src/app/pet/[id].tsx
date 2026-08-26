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
  const successColor = useThemeColor({}, 'success');
  const infoColor = useThemeColor({}, 'info');
  const accentColor = useThemeColor({}, 'accent');
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgInfo = useThemeColor({}, 'subtleBgInfo');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');

  // Dummy — ganti dengan fetch state global / API
  const petData = {
    id: id || '1',
    name: id === '2' ? 'Luna' : 'Milo',
    species: id === '2' ? 'CAT' : 'DOG',
    breed: id === '2' ? 'Persian Domestic' : 'Golden Retriever',
    gender: id === '2' ? 'Female' : 'Male',
    ownershipStatus: 'Registered',
    microchipNumber: id === '2' ? '104-773-Y' : '882-901-X',
    ageDisplay: id === '2' ? '1 Year' : '2 Years',
    photoUri: id === '2'
      ? 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=500&auto=format&fit=crop'
      : 'https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=500&auto=format&fit=crop',
    medicalRecord: {
      vaccinationStatus: 'Up-to-Date',
      weight: id === '2' ? 4.2 : 28.5,
      nextVeterinaryVisit: 'Oct 12, 2026',
    },
  };

  const isUpToDate = petData.medicalRecord.vaccinationStatus === 'Up-to-Date';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
      {/* Header — same backBtn/headerTitle grammar as community's [id].tsx */}
      <View style={[styles.header, { borderBottomColor: borderDefault }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn} hitSlop={10}>
          <Ionicons name="arrow-back" size={22} color={textColor} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: textColor }]}>Pet Profile</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Identity card — top row / badge row / stats row, identical grammar to ThreadCard */}
        <View style={[styles.card, { backgroundColor: cardBg, borderColor: borderDefault, borderWidth: THEME.border.width }]}>
          <View style={styles.topRow}>
            <View style={styles.identityRow}>
              <View style={[styles.avatarFrame, { borderColor: borderDefault }]}>
                <Image source={{ uri: petData.photoUri }} style={styles.avatarImg} />
              </View>
              <View style={styles.identityMeta}>
                <Text style={[styles.name, { color: textColor }]} numberOfLines={1}>{petData.name}</Text>
                <Text style={[styles.breed, { color: textSecondary }]} numberOfLines={1}>
                  {petData.breed} · {petData.ageDisplay}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.badgeRow}>
            <View style={[styles.tagPill, { backgroundColor: subtleBgSuccess }]}>
              <View style={[styles.statusDot, { backgroundColor: successColor }]} />
              <Text style={[styles.tagText, { color: successColor }]}>{petData.ownershipStatus}</Text>
            </View>
            <View style={[styles.tagPill, { backgroundColor: primaryTint + '15' }]}>
              <Ionicons name="hardware-chip-outline" size={11} color={primaryTint} />
              <Text style={[styles.tagText, { color: primaryTint }]}>{petData.microchipNumber}</Text>
            </View>
            <View style={[styles.tagPill, { backgroundColor: isUpToDate ? subtleBgSuccess : subtleBgAccent }]}>
              <Ionicons
                name={isUpToDate ? 'shield-checkmark' : 'alert-circle'}
                size={11}
                color={isUpToDate ? successColor : accentColor}
              />
              <Text style={[styles.tagText, { color: isUpToDate ? successColor : accentColor }]}>
                {petData.medicalRecord.vaccinationStatus}
              </Text>
            </View>
          </View>

          <View style={[styles.statsRow, { borderTopColor: borderDefault + '40' }]}>
            <View style={styles.statGroup}>
              <View style={styles.statItem}>
                <Ionicons name={petData.gender === 'Male' ? 'male' : 'female'} size={13} color={textSecondary} />
                <Text style={[styles.statText, { color: textSecondary }]}>{petData.gender}</Text>
              </View>
              <View style={styles.statItem}>
                <Ionicons name="scale-outline" size={13} color={textSecondary} />
                <Text style={[styles.statText, { color: textSecondary }]}>{petData.medicalRecord.weight} kg</Text>
              </View>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="paw-outline" size={13} color={textSecondary} />
              <Text style={[styles.statText, { color: textSecondary }]}>{petData.species}</Text>
            </View>
          </View>
        </View>

        {/* Next Vet Visit — same list-item card grammar */}
        <Pressable style={[styles.card, styles.vetCard, { backgroundColor: cardBg, borderColor: borderDefault, borderWidth: THEME.border.width }]}>
          <View style={styles.vetCardLeft}>
            <View style={[styles.iconWrap, { backgroundColor: subtleBgInfo }]}>
              <Ionicons name="calendar-outline" size={17} color={infoColor} />
            </View>
            <View>
              <Text style={[styles.vetTitle, { color: textColor }]}>Next Veterinary Visit</Text>
              <Text style={[styles.vetDate, { color: textSecondary }]}>{petData.medicalRecord.nextVeterinaryVisit}</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={18} color={textSecondary} />
        </Pressable>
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
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backBtn: { padding: 4 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 18, letterSpacing: -0.2 },

  scrollContent: { padding: 16, paddingBottom: 100, gap: 12 },

  card: {
    borderRadius: THEME.border.radius,
    padding: 14,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  identityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarFrame: {
    width: 52,
    height: 52,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
  },
  avatarImg: { width: '100%', height: '100%' },
  identityMeta: { marginLeft: 12, flex: 1 },
  name: {
    fontFamily: THEME.font.bold,
    fontSize: 18,
    letterSpacing: -0.3,
  },
  breed: {
    fontFamily: THEME.font.regular,
    fontSize: 12,
    marginTop: 2,
  },

  badgeRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  tagPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99,
  },
  statusDot: { width: 5, height: 5, borderRadius: 2.5 },
  tagText: {
    fontFamily: THEME.font.bold,
    fontSize: 10,
    letterSpacing: -0.1,
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    paddingTop: 10,
  },
  statGroup: { flexDirection: 'row', gap: 12 },
  statItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statText: { fontFamily: THEME.font.regular, fontSize: 11 },

  vetCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  vetCardLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: THEME.border.smallRadius,
    justifyContent: 'center',
    alignItems: 'center',
  },
  vetTitle: { fontSize: 14, fontFamily: THEME.font.bold },
  vetDate: { fontSize: 12, fontFamily: THEME.font.medium, marginTop: 2 },
});
