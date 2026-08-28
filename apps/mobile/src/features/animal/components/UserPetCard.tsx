// apps/mobile/src/features/animal/components/UserPetCard.tsx
import React, { memo, useMemo } from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { PetProfile, ThemeColors } from '../types';

interface DetailedUserPet extends PetProfile {
  weightKg?: number;
  vaccinationStatus?: 'UP_TO_DATE' | 'DUE_SOON' | 'EXPIRED';
  nextVetVisit?: string;
  medicalAlert?: string;
}

interface UserPetCardProps {
  pet: DetailedUserPet;
  colors: ThemeColors;
  onPress?: () => void;
  onQuickLog?: () => void;
  onMorePress?: () => void;
}

function UserPetCard({ pet, colors, onPress, onQuickLog, onMorePress }: UserPetCardProps) {
  // ── Smart Age Formatter ──
  const formattedAge = useMemo(() => {
    const months = pet.ageMonths;
    if (months === undefined || months === null || months <= 0) {
      if (pet.dateOfBirth) {
        const birth = new Date(pet.dateOfBirth);
        if (!isNaN(birth.getTime())) {
          const diffMonths =
            (new Date().getFullYear() - birth.getFullYear()) * 12 +
            (new Date().getMonth() - birth.getMonth());
          if (diffMonths > 0 && diffMonths < 360) {
            const y = Math.floor(diffMonths / 12);
            const m = diffMonths % 12;
            if (y === 0) return `${m} Bulan`;
            return `${y} Thn ${m} Bln`;
          }
        }
      }
      return 'Usia N/A';
    }
    if (months > 360) return 'Dewasa';
    if (months < 12) return `${months} Bulan`;
    const y = Math.floor(months / 12);
    const m = months % 12;
    return `${y} Thn ${m > 0 ? `${m} Bln` : ''}`;
  }, [pet.ageMonths, pet.dateOfBirth]);

  const vacConfig = useMemo(() => {
    switch (pet.vaccinationStatus) {
      case 'DUE_SOON':
        return {
          label: 'Perlu Vaksin',
          bg: colors.subtleBgWarning,
          text: colors.subtleTextWarning,
          icon: 'time' as const,
        };
      case 'EXPIRED':
        return {
          label: 'Vaksin Expired',
          bg: colors.subtleBgAccent,
          text: colors.subtleTextAccent,
          icon: 'alert-circle' as const,
        };
      default:
        return {
          label: 'Vaksin Aktif',
          bg: colors.subtleBgSuccess,
          text: colors.subtleTextSuccess,
          icon: 'shield-checkmark' as const,
        };
    }
  }, [pet.vaccinationStatus, colors]);

  const displayImage =
    pet.photoUrls?.[0] ||
    pet.photoPath ||
    'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&q=80';
  const totalPhotos = pet.photoUrls?.length || pet.photos?.length || (pet.photoPath ? 1 : 0);
  const isMale = pet.gender?.toUpperCase() === 'MALE';

  return (
    <Pressable
      style={({ pressed }) => [
        styles.cardContainer,
        {
          backgroundColor: colors.cardBg,
          borderColor: colors.border,
          transform: [{ scale: pressed ? 0.985 : 1 }],
        },
      ]}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress?.();
      }}
    >
      {/* ── Top Header Passport Tag & Actions ── */}
      <View style={styles.topPassportHeader}>
        <View style={styles.passportBadge}>
          <Ionicons name="finger-print-outline" size={13} color={colors.primaryTint} />
          <Text style={[styles.passportText, { color: colors.primaryTint }]}>
            PASSPORT #{pet.id ? pet.id.slice(0, 6).toUpperCase() : 'ID'}
          </Text>
        </View>

        <View style={styles.headerRightActions}>
          <View style={[styles.statusPill, { backgroundColor: vacConfig.bg }]}>
            <Ionicons name={vacConfig.icon} size={11} color={vacConfig.text} />
            <Text style={[styles.statusPillText, { color: vacConfig.text }]}>
              {vacConfig.label}
            </Text>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.actionMenuBtn,
              { backgroundColor: colors.background, opacity: pressed ? 0.6 : 1 },
            ]}
            onPress={(e) => {
              e.stopPropagation();
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              onMorePress?.();
            }}
            hitSlop={12}
          >
            <Ionicons name="ellipsis-horizontal" size={15} color={colors.textSecondary} />
          </Pressable>
        </View>
      </View>

      {/* ── Core Profile Section (Avatar + Hero Metadata) ── */}
      <View style={styles.profileSection}>
        <View style={styles.avatarWrapper}>
          <Image source={{ uri: displayImage }} style={styles.avatarImage} />

          {/* Photo Gallery Count Badge */}
          {totalPhotos > 1 && (
            <View style={styles.galleryBadge}>
              <Ionicons name="images" size={9} color="#FFFFFF" />
              <Text style={styles.galleryText}>{totalPhotos}</Text>
            </View>
          )}

          {/* Gender Indicator Badge */}
          <View
            style={[
              styles.genderBadge,
              {
                backgroundColor: isMale ? '#0284C7' : '#E11D48',
                borderColor: colors.cardBg,
              },
            ]}
          >
            <Ionicons
              name={isMale ? 'male' : 'female'}
              size={10.5}
              color="#FFFFFF"
            />
          </View>
        </View>

        <View style={styles.profileDetails}>
          <View style={styles.nameRow}>
            <Text style={[styles.petName, { color: colors.text }]} numberOfLines={1}>
              {pet.name}
            </Text>
            <View style={[styles.ownerTag, { backgroundColor: colors.subtleBgPrimary }]}>
              <Text style={[styles.ownerTagText, { color: colors.primaryTint }]}>
                Owner
              </Text>
            </View>
          </View>

          <Text style={[styles.breedText, { color: colors.textSecondary }]} numberOfLines={1}>
            {pet.breed || pet.species || 'Peliharaan'}
          </Text>

          {/* Micro Tags (Age & Species) */}
          <View style={styles.microTagsRow}>
            <View style={[styles.microTag, { backgroundColor: colors.background }]}>
              <Ionicons name="sparkles-outline" size={11} color={colors.textSecondary} />
              <Text style={[styles.microTagText, { color: colors.textSecondary }]}>
                {formattedAge}
              </Text>
            </View>
            <View style={[styles.microTag, { backgroundColor: colors.background }]}>
              <Ionicons name="pricetag-outline" size={11} color={colors.textSecondary} />
              <Text style={[styles.microTagText, { color: colors.textSecondary }]}>
                {pet.species ? pet.species.toUpperCase() : 'PET'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* ── Bento Metrics Matrix ── */}
      <View style={styles.bentoMatrix}>
        <View style={[styles.bentoCell, { backgroundColor: colors.background, borderColor: colors.border }]}>
          <Text style={[styles.bentoLabel, { color: colors.textSecondary }]}>BERAT BADAN</Text>
          <View style={styles.bentoValRow}>
            <Ionicons name="scale-outline" size={13} color={colors.textSecondary} />
            <Text style={[styles.bentoValue, { color: colors.text }]}>
              {pet.weightKg ? `${pet.weightKg} kg` : 'Belum diisi'}
            </Text>
          </View>
        </View>

        <View style={[styles.bentoCell, { backgroundColor: colors.background, borderColor: colors.border }]}>
          <Text style={[styles.bentoLabel, { color: colors.textSecondary }]}>MICROCHIP</Text>
          <View style={styles.bentoValRow}>
            <Ionicons name="hardware-chip-outline" size={13} color={colors.textSecondary} />
            <Text style={[styles.bentoValue, { color: colors.text }]} numberOfLines={1}>
              {pet.microchipId ? `#${pet.microchipId.slice(-6).toUpperCase()}` : 'Belum ada'}
            </Text>
          </View>
        </View>
      </View>

      {/* ── Footer Medical Quick Bar ── */}
      <View style={[styles.footerBar, { borderTopColor: colors.border }]}>
        <View style={styles.vetScheduleInfo}>
          <Text style={[styles.vetLabel, { color: colors.textSecondary }]}>KONTROL DOKTER</Text>
          <Text style={[styles.vetDate, { color: colors.text }]} numberOfLines={1}>
            {pet.nextVetVisit || 'Tidak ada jadwal terdekat'}
          </Text>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.logActionBtn,
            {
              backgroundColor: colors.primaryTint,
              opacity: pressed ? 0.85 : 1,
              transform: [{ scale: pressed ? 0.96 : 1 }],
            },
          ]}
          onPress={(e) => {
            e.stopPropagation();
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            onQuickLog?.();
          }}
          hitSlop={6}
        >
          <Ionicons name="add" size={15} color="#FFFFFF" />
          <Text style={styles.logActionText}>Log Medis</Text>
        </Pressable>
      </View>
    </Pressable>
  );
}

export default memo(UserPetCard);

const styles = StyleSheet.create({
  cardContainer: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.04,
    shadowRadius: 14,
    elevation: 2,
  },
  topPassportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  passportBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  passportText: {
    fontFamily: THEME.font.bold,
    fontSize: 10.5,
    letterSpacing: 0.8,
  },
  headerRightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    borderRadius: THEME.border.pillRadius,
  },
  statusPillText: {
    fontFamily: THEME.font.bold,
    fontSize: 10.5,
  },
  actionMenuBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatarImage: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: '#E2E8F0',
  },
  galleryBadge: {
    position: 'absolute',
    top: 4,
    left: 4,
    backgroundColor: 'rgba(15, 23, 42, 0.75)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 6,
    gap: 2.5,
  },
  galleryText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 9,
  },
  genderBadge: {
    position: 'absolute',
    bottom: -3,
    right: -3,
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileDetails: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  petName: {
    fontFamily: THEME.font.bold,
    fontSize: 18,
    letterSpacing: -0.4,
  },
  ownerTag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  ownerTagText: {
    fontFamily: THEME.font.bold,
    fontSize: 9.5,
    letterSpacing: 0.2,
  },
  breedText: {
    fontFamily: THEME.font.medium,
    fontSize: 13,
    marginTop: 2,
  },
  microTagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
  },
  microTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3.5,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 8,
  },
  microTagText: {
    fontFamily: THEME.font.medium,
    fontSize: 10.5,
  },
  bentoMatrix: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  bentoCell: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: 1,
    gap: 3,
  },
  bentoLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
    letterSpacing: 0.6,
  },
  bentoValRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  bentoValue: {
    fontFamily: THEME.font.bold,
    fontSize: 12.5,
  },
  footerBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  vetScheduleInfo: {
    flex: 1,
    marginRight: 10,
    gap: 2,
  },
  vetLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 8.5,
    letterSpacing: 0.5,
  },
  vetDate: {
    fontFamily: THEME.font.semiBold,
    fontSize: 11.5,
  },
  logActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 13,
    paddingVertical: 7.5,
    borderRadius: THEME.border.pillRadius,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  logActionText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 11.5,
  },
});
