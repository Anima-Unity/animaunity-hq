import React, { useMemo } from 'react';
import { StyleSheet, View, Text, ScrollView, Image, Pressable } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

// ── Copywriting Dictionary (Single Source of Truth) ──────────────────────────
const PET_DETAIL_COPY = {
  header: {
    title: 'Profil Hewan',
    a11yBack: 'Kembali',
    a11yEdit: 'Edit profil',
  },
  sections: {
    about: (name: string) => `Tentang ${name}`,
    medicalHub: 'Pusat Medis',
    seeAll: 'Lihat Semua',
  },
  medical: {
    nextVisitTitle: 'Janji Temu Medis Berikutnya',
    actionButton: 'Catat Medis Baru',
  },
  mockData: {
    lunaBio:
      'Luna adalah kucing rumahan yang tenang dan senang bersantai di dekat jendela. Sangat penyayang namun butuh waktu untuk beradaptasi dengan orang baru.',
    miloBio:
      'Milo adalah anjing yang sangat aktif, ramah, dan penuh energi. Dia sangat suka bermain lempar tangkap dan berenang di akhir pekan.',
    traits: {
      cat: ['Indoor', 'Calm', 'Litter-Trained'],
      dog: ['Friendly', 'High Energy', 'Good with Kids'],
    },
    medicalTitles: {
      rabies: 'Vaksinasi Rabies Tahunan',
      checkup: 'Pemeriksaan Rutin & Vitamin',
    },
    vets: {
      aris: 'drh. Aris Suwandi',
      maya: 'drh. Maya Indah',
    },
  },
};

export default function PetDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();

  // Theme Tokens
  const appBackground = useThemeColor({}, 'background');
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const dividerColor = useThemeColor({}, 'divider');
  const primaryTint = useThemeColor({}, 'tint');
  const successColor = useThemeColor({}, 'success');
  const infoColor = useThemeColor({}, 'info');
  const accentColor = useThemeColor({}, 'accent');

  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgInfo = useThemeColor({}, 'subtleBgInfo');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');

  const cardShadow = {
    shadowColor: THEME.shadow.lightColor,
    shadowOffset: THEME.shadow.iosOffset,
    shadowOpacity: THEME.shadow.opacity,
    shadowRadius: THEME.shadow.radius,
    elevation: THEME.shadow.amount,
  };

  // Dummy Data Memoized menggunakan Copywriting Dictionary
  const petData = useMemo(() => {
    const isPet2 = id === '2';
    return {
      id: id || '1',
      name: isPet2 ? 'Luna' : 'Milo',
      species: isPet2 ? 'CAT' : 'DOG',
      breed: isPet2 ? 'Persian Domestic' : 'Golden Retriever',
      gender: isPet2 ? 'Female' : 'Male',
      ownershipStatus: 'Registered',
      microchipNumber: isPet2 ? '104-773-Y' : '985-141-X',
      ageDisplay: isPet2 ? '1 Year 2 Mos' : '2 Years 4 Mos',
      weight: isPet2 ? 4.2 : 28.5,
      bio: isPet2 ? PET_DETAIL_COPY.mockData.lunaBio : PET_DETAIL_COPY.mockData.miloBio,
      characteristics: isPet2 ? PET_DETAIL_COPY.mockData.traits.cat : PET_DETAIL_COPY.mockData.traits.dog,
      photoUri: isPet2
        ? 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=500&auto=format&fit=crop'
        : 'https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=500&auto=format&fit=crop',
      medicalRecord: {
        vaccinationStatus: 'Up-to-Date',
        nextVeterinaryVisit: 'Oct 12, 2026',
        history: [
          {
            id: 'm1',
            date: '2025-10-12',
            type: 'Vaccination',
            title: PET_DETAIL_COPY.mockData.medicalTitles.rabies,
            vetName: PET_DETAIL_COPY.mockData.vets.aris,
          },
          {
            id: 'm2',
            date: '2025-05-20',
            type: 'Checkup',
            title: PET_DETAIL_COPY.mockData.medicalTitles.checkup,
            vetName: PET_DETAIL_COPY.mockData.vets.maya,
          },
        ],
      },
    };
  }, [id]);

  const isUpToDate = petData.medicalRecord.vaccinationStatus === 'Up-to-Date';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => {
            Haptics.selectionAsync();
            router.back();
          }}
          style={[styles.headerBtn, { backgroundColor: cardBg, borderColor: borderDefault }]}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={PET_DETAIL_COPY.header.a11yBack}
        >
          <Ionicons name="arrow-back" size={19} color={textColor} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: textColor }]}>{PET_DETAIL_COPY.header.title}</Text>
        <Pressable
          onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
          style={[styles.headerBtn, { backgroundColor: cardBg, borderColor: borderDefault }]}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={PET_DETAIL_COPY.header.a11yEdit}
        >
          <Ionicons name="pencil-outline" size={17} color={textColor} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Identity Card */}
        <View style={[styles.card, { backgroundColor: cardBg, borderColor: borderDefault }, cardShadow]}>
          <View style={styles.identityRow}>
            <View style={[styles.avatarFrame, { borderColor: borderDefault }]}>
              <Image source={{ uri: petData.photoUri }} style={styles.avatarImg} />
            </View>
            <View style={styles.identityMeta}>
              <Text style={[styles.name, { color: textColor }]} numberOfLines={1}>
                {petData.name}
              </Text>
              <Text style={[styles.breed, { color: textSecondary }]} numberOfLines={1}>
                {petData.breed}
              </Text>
            </View>
          </View>

          <View style={styles.badgeRow}>
            <View style={[styles.tagPill, { backgroundColor: subtleBgSuccess }]}>
              <View style={[styles.statusDot, { backgroundColor: successColor }]} />
              <Text style={[styles.tagText, { color: successColor }]}>{petData.ownershipStatus}</Text>
            </View>
            <View style={[styles.tagPill, { backgroundColor: subtleBgPrimary }]}>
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

          <View style={[styles.statsRow, { borderTopColor: dividerColor }]}>
            <View style={styles.statItem}>
              <Ionicons name={petData.gender === 'Male' ? 'male' : 'female'} size={14} color={textSecondary} />
              <Text style={[styles.statText, { color: textSecondary }]}>{petData.gender}</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="calendar-outline" size={14} color={textSecondary} />
              <Text style={[styles.statText, { color: textSecondary }]}>{petData.ageDisplay}</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="scale-outline" size={14} color={textSecondary} />
              <Text style={[styles.statText, { color: textSecondary }]}>{petData.weight} kg</Text>
            </View>
          </View>
        </View>

        {/* About & Characteristics */}
        <View style={styles.sectionContainer}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>
            {PET_DETAIL_COPY.sections.about(petData.name)}
          </Text>
          <Text style={[styles.bioText, { color: textSecondary }]}>{petData.bio}</Text>

          <View style={styles.characteristicsRow}>
            {petData.characteristics.map((trait) => (
              <View key={trait} style={[styles.traitPill, { backgroundColor: subtleBgPrimary }]}>
                <Text style={[styles.traitText, { color: primaryTint }]}>{trait}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Medical Hub */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeaderRow}>
            <Text style={[styles.sectionTitle, { color: textColor }]}>
              {PET_DETAIL_COPY.sections.medicalHub}
            </Text>
            <Pressable onPress={() => Haptics.selectionAsync()} hitSlop={8}>
              <Text style={[styles.seeAllText, { color: primaryTint }]}>
                {PET_DETAIL_COPY.sections.seeAll}
              </Text>
            </Pressable>
          </View>

          {/* Next Vet Visit Highlight */}
          <Pressable style={[styles.vetCard, { backgroundColor: subtleBgInfo }]}>
            <View style={styles.vetCardLeft}>
              <View style={[styles.iconWrap, { backgroundColor: cardBg }]}>
                <Ionicons name="calendar" size={17} color={infoColor} />
              </View>
              <View>
                <Text style={[styles.vetTitle, { color: infoColor }]}>
                  {PET_DETAIL_COPY.medical.nextVisitTitle}
                </Text>
                <Text style={[styles.vetDate, { color: infoColor, opacity: 0.75 }]}>
                  {petData.medicalRecord.nextVeterinaryVisit}
                </Text>
              </View>
            </View>
            <Ionicons name="notifications-outline" size={19} color={infoColor} />
          </Pressable>

          {/* Medical History Timeline */}
          <View style={[styles.historyContainer, { backgroundColor: cardBg, borderColor: borderDefault }, cardShadow]}>
            {petData.medicalRecord.history.map((record, index) => {
              const isLast = index === petData.medicalRecord.history.length - 1;
              return (
                <View key={record.id} style={styles.historyItem}>
                  {!isLast && <View style={[styles.timelineLine, { backgroundColor: dividerColor }]} />}
                  <View style={[styles.timelineDot, { backgroundColor: primaryTint }]} />

                  <View style={[styles.historyContent, !isLast && { paddingBottom: 20 }]}>
                    <Text style={[styles.historyDate, { color: textSecondary }]}>{record.date}</Text>
                    <Text style={[styles.historyTitle, { color: textColor }]}>{record.title}</Text>
                    <View style={styles.vetRow}>
                      <Ionicons name="medkit-outline" size={12} color={textSecondary} />
                      <Text style={[styles.historyVet, { color: textSecondary }]}>{record.vetName}</Text>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Sticky Action */}
      <View
        style={[
          styles.bottomBar,
          {
            borderTopColor: dividerColor,
            backgroundColor: appBackground,
            paddingBottom: Math.max(insets.bottom, THEME.spacing.md),
          },
        ]}
      >
        <Pressable
          style={({ pressed }) => [
            styles.primaryButton,
            { backgroundColor: primaryTint },
            cardShadow,
            pressed && { opacity: 0.85, transform: [{ scale: 0.99 }] },
          ]}
          onPress={() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)}
          accessibilityRole="button"
          accessibilityLabel={PET_DETAIL_COPY.medical.actionButton}
        >
          <Ionicons name="add-circle-outline" size={20} color="#FFFFFF" />
          <Text style={styles.primaryButtonText}>{PET_DETAIL_COPY.medical.actionButton}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: THEME.container.padding,
    paddingVertical: THEME.spacing.sm,
  },
  headerBtn: {
    width: 36,
    height: 36,
    borderRadius: THEME.border.smallRadius,
    borderWidth: THEME.border.width,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 16, letterSpacing: -0.2 },

  scrollContent: { padding: THEME.container.padding, paddingBottom: 130, gap: THEME.spacing.lg },

  card: {
    borderRadius: THEME.border.radius,
    borderWidth: THEME.border.width,
    padding: THEME.container.padding,
  },

  // Identity Row
  identityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: THEME.spacing.md,
  },
  avatarFrame: {
    width: 64,
    height: 64,
    borderRadius: THEME.border.smallRadius + 4,
    overflow: 'hidden',
    borderWidth: THEME.border.width,
  },
  avatarImg: { width: '100%', height: '100%' },
  identityMeta: { marginLeft: THEME.spacing.md - 2, flex: 1, gap: 2 },
  name: { fontFamily: THEME.font.bold, fontSize: 22, letterSpacing: -0.4 },
  breed: { fontFamily: THEME.font.medium, fontSize: 14 },

  // Badges
  badgeRow: {
    flexDirection: 'row',
    gap: THEME.spacing.xs + 2,
    marginBottom: THEME.spacing.md,
    flexWrap: 'wrap',
  },
  tagPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: THEME.border.pillRadius,
  },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  tagText: { fontFamily: THEME.font.bold, fontSize: 11, letterSpacing: 0.2 },

  // Stats
  statsRow: {
    flexDirection: 'row',
    gap: THEME.spacing.md,
    borderTopWidth: 1,
    paddingTop: THEME.spacing.sm + THEME.spacing.xs,
  },
  statItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  statText: { fontFamily: THEME.font.medium, fontSize: 13 },

  // Sections
  sectionContainer: { gap: THEME.spacing.sm + THEME.spacing.xs },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontFamily: THEME.font.bold, fontSize: 18, letterSpacing: -0.3 },
  seeAllText: { fontFamily: THEME.font.bold, fontSize: 13 },

  bioText: { fontFamily: THEME.font.regular, fontSize: 14, lineHeight: 22 },

  characteristicsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: THEME.spacing.xs + 2, marginTop: 4 },
  traitPill: {
    paddingHorizontal: THEME.spacing.sm + THEME.spacing.xs,
    paddingVertical: 6,
    borderRadius: THEME.border.smallRadius,
  },
  traitText: { fontFamily: THEME.font.medium, fontSize: 12 },

  // Medical Cards
  vetCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: THEME.spacing.sm + THEME.spacing.xs,
    borderRadius: THEME.border.radius,
  },
  vetCardLeft: { flexDirection: 'row', alignItems: 'center', gap: THEME.spacing.sm + THEME.spacing.xs },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: THEME.border.smallRadius,
    justifyContent: 'center',
    alignItems: 'center',
  },
  vetTitle: { fontSize: 13.5, fontFamily: THEME.font.bold, marginBottom: 2 },
  vetDate: { fontSize: 12, fontFamily: THEME.font.medium },

  // History Timeline
  historyContainer: {
    borderWidth: THEME.border.width,
    borderRadius: THEME.border.radius,
    padding: THEME.container.padding,
    paddingTop: THEME.spacing.lg - 4,
  },
  historyItem: { flexDirection: 'row', position: 'relative' },
  timelineLine: {
    position: 'absolute',
    left: 4,
    top: 14,
    bottom: -10,
    width: 2,
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 4,
    marginRight: THEME.spacing.md,
    zIndex: 1,
  },
  historyContent: { flex: 1 },
  historyDate: { fontFamily: THEME.font.bold, fontSize: 11, marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.5 },
  historyTitle: { fontFamily: THEME.font.bold, fontSize: 15, marginBottom: 6, letterSpacing: -0.2 },
  vetRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  historyVet: { fontFamily: THEME.font.medium, fontSize: 13 },

  // Bottom Sticky Action
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: THEME.container.padding,
    paddingTop: THEME.spacing.md,
    borderTopWidth: 1,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: THEME.border.pillRadius,
    gap: 8,
  },
  primaryButtonText: { color: '#FFFFFF', fontFamily: THEME.font.bold, fontSize: 15 },
});
