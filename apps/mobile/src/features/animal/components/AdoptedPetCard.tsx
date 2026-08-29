// apps/mobile/src/features/animal/components/AdoptedPetCard.tsx
import React, { memo } from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { PetProfile, ThemeColors } from '../types';

interface DetailedAdoptedPet extends PetProfile {
  shelterName?: string;
  adoptionCertId?: string;
  adoptionDate?: string;
  isNeutered?: boolean;
  passportActive?: boolean;
}

interface AdoptedPetCardProps {
  pet: DetailedAdoptedPet;
  colors: ThemeColors;
  onPress?: () => void;
  onViewCertPress?: () => void;
}

function AdoptedPetCard({ pet, colors, onPress, onViewCertPress }: AdoptedPetCardProps) {
  const formatAge = (months?: number | null) => {
    if (!months) return 'Usia N/A';
    const years = Math.floor(months / 12);
    const remMonths = months % 12;
    if (years === 0) return `${remMonths} Bln`;
    if (remMonths === 0) return `${years} Thn`;
    return `${years} Thn ${remMonths} Bln`;
  };

  const displayImage =
    pet.photoUrls?.[0] ||
    pet.photos?.[0]?.photoUrl ||
    pet.photoPath ||
    'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&q=80';

  const totalPhotos = pet.photoUrls?.length || pet.photos?.length || (pet.photoPath ? 1 : 0);
  const isMale = pet.gender?.toUpperCase() === 'MALE';

  return (
    <Pressable
      style={({ pressed }) => [
        styles.cardContainer,
        {
          backgroundColor: colors.cardBg,
          borderColor: colors.borderDefault || 'rgba(0,0,0,0.06)',
        },
        pressed && styles.cardPressed,
      ]}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress?.();
      }}
    >
      {/* ── 1. TOP HEADER: Official Adoption Ribbon & Cert Chip ── */}
      <View style={styles.topHeader}>
        <View style={[styles.shelterBadge, { backgroundColor: colors.subtleBgInfo || 'rgba(59, 130, 246, 0.08)' }]}>
          <Ionicons name="ribbon" size={13} color={colors.info || '#3B82F6'} />
          <Text style={[styles.shelterText, { color: colors.info || '#3B82F6' }]} numberOfLines={1}>
            {pet.shelterName || 'Adopsi Resmi'}
          </Text>
        </View>

        <View style={[styles.certTag, { backgroundColor: colors.subtleBgPrimary }]}>
          <Ionicons name="shield-checkmark" size={11} color={colors.primaryTint} />
          <Text style={[styles.certIdText, { color: colors.primaryTint }]}>
            {pet.adoptionCertId || `#${pet.id.slice(0, 8).toUpperCase()}`}
          </Text>
        </View>
      </View>

      {/* ── 2. MAIN IDENTITY BODY ── */}
      <View style={styles.bodyContent}>
        {/* Floating Squircle Avatar */}
        <View style={[styles.avatarWrapper, { borderColor: colors.borderDefault || '#E2E8F0' }]}>
          <Image source={{ uri: displayImage }} style={styles.avatarImage} />
          
          {totalPhotos > 1 && (
            <View style={styles.photoCountOverlay}>
              <Ionicons name="images-outline" size={9} color="#FFFFFF" />
              <Text style={styles.photoCountNum}>{totalPhotos}</Text>
            </View>
          )}

          <View style={[styles.badgeVerifyFloating, { backgroundColor: colors.success || '#10B981', borderColor: colors.cardBg }]}>
            <Ionicons name="checkmark-sharp" size={10} color="#FFFFFF" />
          </View>
        </View>

        {/* Pet Name, Gender & Species details */}
        <View style={styles.identityDetails}>
          <View style={styles.nameHeaderRow}>
            <Text style={[styles.petName, { color: colors.text }]} numberOfLines={1}>
              {pet.name}
            </Text>
            {pet.gender && (
              <View
                style={[
                  styles.genderChip,
                  {
                    backgroundColor: isMale
                      ? 'rgba(59, 130, 246, 0.1)'
                      : 'rgba(236, 72, 153, 0.1)',
                  },
                ]}
              >
                <Ionicons
                  name={isMale ? 'male' : 'female'}
                  size={12}
                  color={isMale ? (colors.genderMale || '#3B82F6') : (colors.genderFemale || '#EC4899')}
                />
              </View>
            )}
          </View>

          <Text style={[styles.subDetailText, { color: colors.textSecondary }]} numberOfLines={1}>
            {pet.breed || pet.species || 'Ras Campuran'} · {formatAge(pet.ageMonths)}
          </Text>

          {/* Micro Status Badges */}
          <View style={styles.badgeRow}>
            {pet.isNeutered && (
              <View style={[styles.statusPill, { backgroundColor: colors.subtleBgPrimary }]}>
                <Ionicons name="cut-outline" size={10} color={colors.primaryTint} />
                <Text style={[styles.statusPillText, { color: colors.primaryTint }]}>Steril</Text>
              </View>
            )}
            {pet.passportActive !== false && (
              <View style={[styles.statusPill, { backgroundColor: colors.subtleBgSuccess || 'rgba(16, 185, 129, 0.1)' }]}>
                <Ionicons name="finger-print-outline" size={10} color={colors.success || '#10B981'} />
                <Text style={[styles.statusPillText, { color: colors.success || '#10B981' }]}>Paspor Aktif</Text>
              </View>
            )}
          </View>
        </View>
      </View>

      {/* ── 3. BOTTOM FOOTER BAR ── */}
      <View style={[styles.footerBar, { borderTopColor: colors.borderDefault || 'rgba(0,0,0,0.05)' }]}>
        <View style={styles.dateMetaWrap}>
          <Ionicons name="calendar-outline" size={13} color={colors.textSecondary} />
          <Text style={[styles.dateMetaText, { color: colors.textSecondary }]}>
            {pet.adoptionDate ? `Adopsi: ${pet.adoptionDate}` : `Terdaftar: ${new Date(pet.createdAt).toLocaleDateString('id-ID')}`}
          </Text>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.actionDetailBtn,
            { backgroundColor: colors.subtleBgInfo || 'rgba(59, 130, 246, 0.1)', opacity: pressed ? 0.75 : 1 },
          ]}
          onPress={(e) => {
            e.stopPropagation();
            Haptics.selectionAsync();
            onViewCertPress?.();
          }}
          hitSlop={8}
        >
          <Text style={[styles.actionDetailText, { color: colors.info || '#3B82F6' }]}>Sertifikat</Text>
          <Ionicons name="arrow-forward" size={12} color={colors.info || '#3B82F6'} />
        </Pressable>
      </View>
    </Pressable>
  );
}

export default memo(AdoptedPetCard);

const styles = StyleSheet.create({
  cardContainer: {
    borderRadius: 22,
    borderWidth: 1.2,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
    gap: 14,
  },
  cardPressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.92,
  },

  // ── HEADER ──
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  shelterBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4.5,
    borderRadius: 999,
    maxWidth: '65%',
  },
  shelterText: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
    letterSpacing: 0.2,
  },
  certTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  certIdText: {
    fontFamily: THEME.font.bold,
    fontSize: 10.5,
    letterSpacing: 0.5,
  },

  // ── BODY ──
  bodyContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatarWrapper: {
    width: 68,
    height: 68,
    borderRadius: 18,
    borderWidth: 1.5,
    position: 'relative',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
  },
  photoCountOverlay: {
    position: 'absolute',
    top: 3,
    left: 3,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    paddingHorizontal: 4,
    paddingVertical: 1.5,
    borderRadius: 5,
  },
  photoCountNum: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 8.5,
  },
  badgeVerifyFloating: {
    position: 'absolute',
    bottom: -3,
    right: -3,
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },

  identityDetails: {
    flex: 1,
    gap: 3,
  },
  nameHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  petName: {
    fontFamily: THEME.font.bold,
    fontSize: 17,
    letterSpacing: -0.3,
    flex: 1,
  },
  genderChip: {
    width: 22,
    height: 22,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subDetailText: {
    fontFamily: THEME.font.medium,
    fontSize: 12,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
    flexWrap: 'wrap',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statusPillText: {
    fontFamily: THEME.font.bold,
    fontSize: 10,
  },

  // ── FOOTER ──
  footerBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  dateMetaWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dateMetaText: {
    fontFamily: THEME.font.medium,
    fontSize: 11,
  },
  actionDetailBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 4.5,
    borderRadius: 8,
  },
  actionDetailText: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
  },
});
