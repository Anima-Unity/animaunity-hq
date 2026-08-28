// apps/mobile/src/features/animal/components/AdoptedPetCard.tsx
import React, { memo } from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard';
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
    if (!months) return 'N/A';
    return `${Math.floor(months / 12)} Thn ${months % 12} Bln`;
  };

  const displayImage = pet.photoUrls?.[0] || pet.photoPath || 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300&q=80';
  const totalPhotos = pet.photoUrls?.length || pet.photos?.length || (pet.photoPath ? 1 : 0);

  return (
    <BentoCard
      bg={colors.cardBg}
      borderColor={colors.border}
      radius={THEME.border.radius}
      onPress={onPress}
      style={styles.card}
    >
      {/* Banner shelter & sertifikasi */}
      <View style={styles.certHeaderRow}>
        <View style={[styles.certPill, { backgroundColor: colors.subtleBgInfo }]}>
          <Ionicons name="ribbon" size={12} color={colors.subtleTextInfo} />
          <Text style={[styles.certShelterName, { color: colors.subtleTextInfo }]} numberOfLines={1}>
            {pet.shelterName || 'Adopsi Mandiri'}
          </Text>
        </View>
        <Text style={[styles.certIdText, { color: colors.textSecondary }]}>
          {pet.adoptionCertId || `#${pet.id.slice(0, 8).toUpperCase()}`}
        </Text>
      </View>

      {/* Foto & identitas utama */}
      <View style={styles.bodyRow}>
        <View style={[styles.imageFrame, { borderColor: colors.border }]}>
          <Image
            source={{ uri: displayImage }}
            style={styles.image}
          />
          {totalPhotos > 1 && (
            <View style={[styles.photoCountBadge, { backgroundColor: colors.cardBg, borderColor: colors.border }]}>
              <Ionicons name="images" size={8} color={colors.text} />
              <Text style={[styles.photoCountText, { color: colors.text }]}>{totalPhotos}</Text>
            </View>
          )}
          <View style={[styles.verifyTag, { backgroundColor: colors.success, borderColor: colors.cardBg }]}>
            <Ionicons name="checkmark" size={9} color="#FFF" />
          </View>
        </View>

        <View style={styles.mainDetail}>
          <View style={styles.nameRow}>
            <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
              {pet.name}
            </Text>
            {pet.gender && (
              <Ionicons
                name={pet.gender === 'MALE' ? 'male' : 'female'}
                size={13}
                color={pet.gender === 'MALE' ? colors.genderMale : colors.genderFemale}
              />
            )}
          </View>
          <Text style={[styles.breedText, { color: colors.textSecondary }]} numberOfLines={1}>
            {pet.breed || pet.species || 'Ras Campuran'} · {formatAge(pet.ageMonths)}
          </Text>

          <View style={styles.badgeWrap}>
            {pet.isNeutered && (
              <View style={[styles.miniBadge, { backgroundColor: colors.subtleBgPrimary }]}>
                <Ionicons name="cut" size={10} color={colors.primaryTint} />
                <Text style={[styles.miniBadgeText, { color: colors.primaryTint }]}>Steril</Text>
              </View>
            )}
            {pet.passportActive && (
              <View style={[styles.miniBadge, { backgroundColor: colors.subtleBgSuccess }]}>
                <Ionicons name="book-outline" size={10} color={colors.subtleTextSuccess} />
                <Text style={[styles.miniBadgeText, { color: colors.subtleTextSuccess }]}>Paspor Aktif</Text>
              </View>
            )}
          </View>
        </View>
      </View>

      {/* Metadata bawah */}
      <View style={[styles.certFooter, { borderTopColor: colors.divider }]}>
        <View style={styles.dateMeta}>
          <Ionicons name="calendar-outline" size={12} color={colors.textSecondary} />
          <Text style={[styles.dateText, { color: colors.textSecondary }]}>
            {pet.adoptionDate ? `Diadopsi ${pet.adoptionDate}` : `Terdaftar ${new Date(pet.createdAt).toLocaleDateString('id-ID')}`}
          </Text>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.certActionBtn,
            { backgroundColor: colors.subtleBgInfo, opacity: pressed ? 0.7 : 1 },
          ]}
          onPress={(e) => {
            e.stopPropagation();
            Haptics.selectionAsync();
            onViewCertPress?.();
          }}
          hitSlop={6}
        >
          <Text style={[styles.certActionText, { color: colors.subtleTextInfo }]}>Detail</Text>
          <Ionicons name="chevron-forward" size={12} color={colors.subtleTextInfo} />
        </Pressable>
      </View>
    </BentoCard>
  );
}

export default memo(AdoptedPetCard);

const styles = StyleSheet.create({
  card: {
    padding: THEME.spacing.lg,
    marginBottom: THEME.spacing.md,
    shadowColor: THEME.shadow.lightColor,
    shadowOffset: THEME.shadow.iosOffset,
    shadowOpacity: THEME.shadow.opacity,
    shadowRadius: THEME.shadow.radius,
    elevation: 2,
  },
  certHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing.md,
  },
  certPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.xs,
    paddingHorizontal: THEME.spacing.sm,
    paddingVertical: THEME.spacing.xs,
    borderRadius: THEME.border.pillRadius,
    flexShrink: 1,
  },
  certShelterName: { fontFamily: THEME.font.bold, fontSize: 10.5, flexShrink: 1 },
  certIdText: { fontFamily: THEME.font.regular, fontSize: 9.5, marginLeft: THEME.spacing.xs },
  bodyRow: { flexDirection: 'row', alignItems: 'center' },
  imageFrame: {
    width: 60,
    height: 60,
    borderRadius: THEME.border.smallRadius,
    borderWidth: THEME.border.width,
    overflow: 'hidden',
    position: 'relative',
  },
  image: { width: '100%', height: '100%' },
  photoCountBadge: {
    position: 'absolute',
    top: 2,
    left: 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingHorizontal: 3,
    paddingVertical: 1,
    borderRadius: 4,
    borderWidth: StyleSheet.hairlineWidth,
  },
  photoCountText: { fontFamily: THEME.font.bold, fontSize: 8 },
  verifyTag: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 15,
    height: 15,
    borderRadius: THEME.border.pillRadius,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainDetail: { flex: 1, marginLeft: THEME.spacing.md },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: THEME.spacing.xs },
  name: { fontFamily: THEME.font.bold, fontSize: 16, letterSpacing: -0.2 },
  breedText: { fontFamily: THEME.font.medium, fontSize: 12, marginTop: 3 },
  badgeWrap: { flexDirection: 'row', gap: THEME.spacing.xs, marginTop: THEME.spacing.xs + 2, flexWrap: 'wrap' },
  miniBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: THEME.spacing.xs + 2,
    paddingVertical: 3,
    borderRadius: THEME.border.pillRadius,
  },
  miniBadgeText: { fontFamily: THEME.font.bold, fontSize: 9.5 },
  certFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: THEME.spacing.md,
    paddingTop: THEME.spacing.sm + THEME.spacing.xs,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  dateMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  dateText: { fontFamily: THEME.font.medium, fontSize: 11 },
  certActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: THEME.spacing.sm,
    paddingVertical: THEME.spacing.xs,
    borderRadius: THEME.border.pillRadius,
  },
  certActionText: { fontFamily: THEME.font.bold, fontSize: 11 },
});
