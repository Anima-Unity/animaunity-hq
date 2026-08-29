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
          const now = new Date();
          const diffMonths =
            (now.getFullYear() - birth.getFullYear()) * 12 +
            (now.getMonth() - birth.getMonth());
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

  // ── Size Formatter ──
  const formattedSize = useMemo(() => {
    if (pet.weightKg) return `${pet.weightKg} kg`;
    if (!pet.size) return 'Sedang';
    switch (pet.size.toUpperCase()) {
      case 'S':
      case 'SMALL':
        return 'Small (Kecil)';
      case 'M':
      case 'MEDIUM':
        return 'Medium (Sedang)';
      case 'L':
      case 'LARGE':
        return 'Large (Besar)';
      case 'XL':
      case 'EXTRA_LARGE':
        return 'Extra Large';
      default:
        return pet.size;
    }
  }, [pet.size, pet.weightKg]);

  // ── Microchip ID Formatter (No truncation bug) ──
  const formattedMicrochip = useMemo(() => {
    if (!pet.microchipId) {
      return `#${pet.id ? pet.id.slice(0, 8).toUpperCase() : 'N/A'}`;
    }
    return pet.microchipId.startsWith('#') ? pet.microchipId : `#${pet.microchipId}`;
  }, [pet.microchipId, pet.id]);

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
    pet.photos?.[0]?.photoUrl ||
    pet.photoPath ||
    'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&q=80';
  const totalPhotos = pet.photoUrls?.length || pet.photos?.length || (pet.photoPath ? 1 : 0);
  const isMale = pet.gender?.toUpperCase() === 'MALE' || pet.gender?.toUpperCase() === 'M';

  return (
    <Pressable
      style={({ pressed }) => [
        styles.cardContainer,
        {
          backgroundColor: colors.cardBg,
          borderColor: colors.borderDefault || colors.border || 'rgba(0,0,0,0.06)',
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
            PASSPORT #{pet.id ? pet.id.slice(0, 8).toUpperCase() : 'ID'}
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
                backgroundColor: isMale ? (colors.genderMale || '#0284C7') : (colors.genderFemale || '#E11D48'),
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
              <Ionicons name="sparkles-outline" size={11} color={colors.primaryTint} />
              <Text style={[styles.microTagText, { color: colors.primaryTint }]}>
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

      {/* ── Bento Metrics Matrix (Ukuran Tubuh & Microchip ID) ── */}
      <View style={styles.bentoMatrix}>
        <View style={[styles.bentoCell, { backgroundColor: colors.background, borderColor: colors.borderDefault || colors.border }]}>
          <Text style={[styles.bentoLabel, { color: colors.textSecondary }]}>UKURAN TUBUH</Text>
          <View style={styles.bentoValRow}>
            <Ionicons name="resize-outline" size={13} color={colors.primaryTint} />
            <Text style={[styles.bentoValue, { color: colors.text }]} numberOfLines={1}>
              {formattedSize}
            </Text>
          </View>
        </View>

        <View style={[styles.bentoCell, { backgroundColor: colors.background, borderColor: colors.borderDefault || colors.border }]}>
          <Text style={[styles.bentoLabel, { color: colors.textSecondary }]}>MICROCHIP</Text>
          <View style={styles.bentoValRow}>
            <Ionicons name="hardware-chip-outline" size={13} color={colors.primaryTint} />
            <Text style={[styles.bentoValue, { color: colors.text }]} numberOfLines={1}>
              {formattedMicrochip}
            </Text>
          </View>
        </View>
      </View>

      {/* ── Footer Medical Quick Bar ── */}
      <View style={[styles.footerBar, { borderTopColor: colors.borderDefault || colors.border }]}>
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
    borderWidth: 1.2,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
    gap: 12,
  },
  topPassportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  passportBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  passportText: {
    fontFamily: THEME.font.bold,
    fontSize: 10.5,
    letterSpacing: 0.6,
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
    fontSize: 10,
  },
  actionMenuBtn: {
    width: 26,
    height: 26,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatarWrapper: {
    position: 'relative',
    width: 68,
    height: 68,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 18,
    backgroundColor: '#E2E8F0',
  },
  galleryBadge: {
    position: 'absolute',
    top: 3,
    left: 3,
    backgroundColor: 'rgba(15, 23, 42, 0.75)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
    paddingVertical: 1.5,
    borderRadius: 5,
    gap: 2,
  },
  galleryText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 8.5,
  },
  genderBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileDetails: {
    flex: 1,
    gap: 2,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  petName: {
    fontFamily: THEME.font.bold,
    fontSize: 17.5,
    letterSpacing: -0.3,
  },
  ownerTag: {
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    borderRadius: 5,
  },
  ownerTagText: {
    fontFamily: THEME.font.bold,
    fontSize: 9.5,
    letterSpacing: 0.2,
  },
  breedText: {
    fontFamily: THEME.font.medium,
    fontSize: 12.5,
  },
  microTagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  microTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3.5,
    paddingHorizontal: 7,
    paddingVertical: 2.5,
    borderRadius: 6,
  },
  microTagText: {
    fontFamily: THEME.font.bold,
    fontSize: 10,
  },
  bentoMatrix: {
    flexDirection: 'row',
    gap: 8,
  },
  bentoCell: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1,
    gap: 2,
  },
  bentoLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 8.5,
    letterSpacing: 0.4,
  },
  bentoValRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  bentoValue: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
  },
  footerBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  vetScheduleInfo: {
    flex: 1,
    marginRight: 10,
    gap: 1,
  },
  vetLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 8.5,
    letterSpacing: 0.4,
  },
  vetDate: {
    fontFamily: THEME.font.medium,
    fontSize: 11,
  },
  logActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: THEME.border.pillRadius,
  },
  logActionText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 11.5,
  },
});
