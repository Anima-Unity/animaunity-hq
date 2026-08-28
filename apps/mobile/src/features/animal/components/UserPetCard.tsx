import React, { memo } from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard';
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
  const formatAge = (months?: number) => {
    if (!months) return 'N/A';
    if (months < 12) return `${months} Bln`;
    const y = Math.floor(months / 12);
    const m = months % 12;
    return `${y} Thn${m > 0 ? ` ${m}B` : ''}`;
  };

  const getVaccineConfig = () => {
    switch (pet.vaccinationStatus) {
      case 'DUE_SOON':
        return { label: 'Vaksin Segera', bg: colors.subtleBgWarning, text: colors.subtleTextWarning, icon: 'time-outline' as const };
      case 'EXPIRED':
        return { label: 'Vaksin Kadaluarsa', bg: colors.subtleBgAccent, text: colors.subtleTextAccent, icon: 'warning-outline' as const };
      default:
        return { label: 'Vaksin Aktif', bg: colors.subtleBgSuccess, text: colors.subtleTextSuccess, icon: 'checkmark-circle' as const };
    }
  };

  const vac = getVaccineConfig();

  return (
    <BentoCard
      bg={colors.cardBg}
      borderColor={colors.border}
      radius={THEME.border.radius}
      onPress={onPress}
      style={styles.card}
    >
      {/* Header: Avatar + Identity + Gender + More */}
      <View style={styles.topRow}>
        <View style={styles.avatarWrap}>
          <View style={[styles.avatarFrame, { borderColor: colors.border }]}>
            <Image
              source={{ uri: pet.photoPath || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=300&q=80' }}
              style={styles.avatarImg}
            />
          </View>
          <View
            style={[
              styles.genderBadge,
              { backgroundColor: colors.cardBg, borderColor: colors.border },
            ]}
          >
            <Ionicons
              name={pet.gender === 'MALE' ? 'male' : 'female'}
              size={11}
              color={pet.gender === 'MALE' ? colors.genderMale : colors.genderFemale}
            />
          </View>
        </View>

        <View style={styles.headerInfo}>
          <View style={styles.nameRow}>
            <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
              {pet.name}
            </Text>
            <View style={[styles.typeTag, { backgroundColor: colors.subtleBgPrimary }]}>
              <Text style={[styles.typeTagText, { color: colors.primaryTint }]}>Milik Saya</Text>
            </View>
          </View>
          <Text style={[styles.breedText, { color: colors.textSecondary }]} numberOfLines={1}>
            {pet.breed || pet.species} · {formatAge(pet.ageMonths)}
          </Text>
        </View>

        <Pressable
          style={[styles.moreBtn, { backgroundColor: colors.subtleBgSecondary }]}
          onPress={(e) => {
            e.stopPropagation();
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onMorePress?.();
          }}
          hitSlop={10}
        >
          <Ionicons name="ellipsis-horizontal" size={15} color={colors.textSecondary} />
        </Pressable>
      </View>

      {/* Alert medis */}
      {pet.medicalAlert && (
        <View style={[styles.alertBanner, { backgroundColor: colors.subtleBgAccent }]}>
          <Ionicons name="alert-circle" size={13} color={colors.subtleTextAccent} />
          <Text style={[styles.alertText, { color: colors.subtleTextAccent }]} numberOfLines={1}>
            {pet.medicalAlert}
          </Text>
        </View>
      )}

      {/* Stat row — gaya dashboard SaaS: label kecil di atas, value tegas di bawah, dipisah divider tipis */}
      <View style={styles.statRow}>
        <View style={styles.statItem}>
          <Text style={[styles.statLabel, { color: colors.textSecondary }]}>BERAT</Text>
          <Text style={[styles.statVal, { color: colors.text }]}>{pet.weightKg ? `${pet.weightKg} kg` : '—'}</Text>
        </View>
        <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
        <View style={styles.statItem}>
          <Text style={[styles.statLabel, { color: colors.textSecondary }]}>MICROCHIP</Text>
          <Text style={[styles.statVal, { color: colors.text }]} numberOfLines={1}>
            {pet.microchipId ? `#${pet.microchipId.slice(-6)}` : 'N/A'}
          </Text>
        </View>
        <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
        <View style={styles.statItem}>
          <Text style={[styles.statLabel, { color: colors.textSecondary }]}>KONTROL VET</Text>
          <Text style={[styles.statVal, { color: colors.text }]} numberOfLines={1}>{pet.nextVetVisit || 'Belum ada'}</Text>
        </View>
      </View>

      {/* Footer: status vaksin + quick action, gaya pill button SaaS */}
      <View style={styles.footerRow}>
        <View style={[styles.vacPill, { backgroundColor: vac.bg }]}>
          <Ionicons name={vac.icon} size={12} color={vac.text} />
          <Text style={[styles.vacText, { color: vac.text }]}>{vac.label}</Text>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.quickLogBtn,
            { backgroundColor: colors.subtleBgPrimary, opacity: pressed ? 0.7 : 1 },
          ]}
          onPress={(e) => {
            e.stopPropagation();
            Haptics.selectionAsync();
            onQuickLog?.();
          }}
          hitSlop={6}
        >
          <Ionicons name="add-circle-outline" size={13} color={colors.primaryTint} />
          <Text style={[styles.quickLogText, { color: colors.primaryTint }]}>Log Medis</Text>
        </Pressable>
      </View>
    </BentoCard>
  );
}

export default memo(UserPetCard);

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
  topRow: { flexDirection: 'row', alignItems: 'flex-start' },
  avatarWrap: { position: 'relative' },
  avatarFrame: {
    width: 52,
    height: 52,
    borderRadius: THEME.border.smallRadius,
    borderWidth: THEME.border.width,
    overflow: 'hidden',
  },
  avatarImg: { width: '100%', height: '100%' },
  genderBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 18,
    height: 18,
    borderRadius: THEME.border.pillRadius,
    borderWidth: THEME.border.width,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerInfo: { flex: 1, marginLeft: THEME.spacing.md, justifyContent: 'center' },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: THEME.spacing.xs + 2, flexWrap: 'wrap' },
  name: { fontFamily: THEME.font.bold, fontSize: 16, letterSpacing: -0.3 },
  typeTag: { paddingHorizontal: THEME.spacing.xs + 2, paddingVertical: 2, borderRadius: THEME.border.pillRadius },
  typeTagText: { fontFamily: THEME.font.bold, fontSize: 9, letterSpacing: 0.2 },
  breedText: { fontFamily: THEME.font.medium, fontSize: 12.5, marginTop: 4 },
  moreBtn: {
    width: 30,
    height: 30,
    borderRadius: THEME.border.pillRadius,
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.xs,
    paddingHorizontal: THEME.spacing.sm + 2,
    paddingVertical: THEME.spacing.xs + 2,
    borderRadius: THEME.border.smallRadius,
    marginTop: THEME.spacing.md,
  },
  alertText: { fontFamily: THEME.font.medium, fontSize: 11, flex: 1 },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: THEME.spacing.md,
    paddingTop: THEME.spacing.md,
    borderTopWidth: THEME.border.width,
    borderTopColor: 'transparent', // ditimpa inline agar pakai token warna dinamis
  },
  statItem: { flex: 1, gap: 3 },
  statLabel: { fontFamily: THEME.font.medium, fontSize: 9, letterSpacing: 0.4 },
  statVal: { fontFamily: THEME.font.bold, fontSize: 13 },
  statDivider: { width: StyleSheet.hairlineWidth, height: 28, marginHorizontal: THEME.spacing.sm },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: THEME.spacing.md,
  },
  vacPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.xs,
    paddingHorizontal: THEME.spacing.sm,
    paddingVertical: THEME.spacing.xs,
    borderRadius: THEME.border.pillRadius,
  },
  vacText: { fontFamily: THEME.font.bold, fontSize: 10.5 },
  quickLogBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: THEME.spacing.sm + 2,
    paddingVertical: THEME.spacing.xs + 2,
    borderRadius: THEME.border.pillRadius,
  },
  quickLogText: { fontFamily: THEME.font.bold, fontSize: 10.5 },
});