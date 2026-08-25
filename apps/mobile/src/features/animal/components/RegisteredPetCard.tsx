import React, { memo } from 'react';
import { View, Text, Image, StyleSheet, Pressable, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';
import { PetProfile, ThemeColors } from '../types';

interface Props {
  pet: PetProfile;
  colors: ThemeColors;
  onPress?: () => void;
}

const RegisteredPetCard = ({ pet, colors, onPress }: Props) => {
  const isUpToDate = pet.medicalRecord.vaccinationStatus === 'Up-to-Date';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: colors.cardBg,
          borderColor: colors.border,
          borderWidth: THEME.border.width,
        },
        pressed && styles.pressedState,
      ]}
    >
      {/* Top Header - Microchip ID & SaaS Badge */}
      <View style={[styles.header, { borderBottomColor: colors.border + '20' }]}>
        <View style={[styles.microchipWrap, { backgroundColor: colors.background }]}>
          <Ionicons name="hardware-chip-outline" size={12} color={colors.primaryTint} />
          <Text style={[styles.microchipId, { color: colors.textSecondary }]}>
            ID: <Text style={[styles.microchipIdBold, { color: colors.text }]}>{pet.microchipNumber}</Text>
          </Text>
        </View>

        <View style={[styles.statusBadge, { backgroundColor: colors.subtleBgSuccess }]}>
          <View style={[styles.statusDot, { backgroundColor: colors.success }]} />
          <Text style={[styles.statusBadgeText, { color: colors.success }]}>
            {pet.ownershipStatus}
          </Text>
        </View>
      </View>

      {/* Main Profile Dashboard Area */}
      <View style={styles.profileBody}>
        <View style={styles.avatarWrapper}>
          <Image source={{ uri: pet.photoUri }} style={styles.avatar} />
          <View style={[styles.speciesPill, { backgroundColor: colors.text, borderColor: colors.border }]}>
            <Text style={[styles.speciesPillText, { color: colors.background }]}>
              {pet.species}
            </Text>
          </View>
        </View>

        <View style={styles.profileInfo}>
          <View style={styles.nameRow}>
            <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
              {pet.name}
            </Text>
            <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
          </View>

          <Text style={[styles.breed, { color: colors.textSecondary }]} numberOfLines={1}>
            {pet.breed}
          </Text>

          <View style={styles.metaRow}>
            <View style={[styles.metaChip, { backgroundColor: colors.background }]}>
              <Ionicons name="time-outline" size={10} color={colors.textSecondary} />
              <Text style={[styles.metaChipText, { color: colors.textSecondary }]}>
                {pet.ageDisplay}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Telemetry Clinical Metrics Grid */}
      <View style={[styles.metricsGrid, { backgroundColor: colors.background, borderColor: colors.border + '30' }]}>
        <View style={styles.metricColumn}>
          <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>GENDER</Text>
          <Text style={[styles.metricValue, { color: colors.text }]}>{pet.gender}</Text>
        </View>

        <View style={[styles.metricDivider, { backgroundColor: colors.border + '30' }]} />

        <View style={styles.metricColumn}>
          <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>WEIGHT</Text>
          <Text style={[styles.metricValue, { color: colors.text }]}>{pet.medicalRecord.weight} kg</Text>
        </View>

        <View style={[styles.metricDivider, { backgroundColor: colors.border + '30' }]} />

        <View style={styles.metricColumn}>
          <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>NEXT VET</Text>
          <Text style={[styles.metricValue, { color: colors.text }]} numberOfLines={1}>
            {pet.medicalRecord.nextVeterinaryVisit}
          </Text>
        </View>
      </View>

      {/* Health Status Footer */}
      <View
        style={[
          styles.footer,
          { backgroundColor: isUpToDate ? colors.subtleBgSuccess : colors.subtleBgAccent },
        ]}
      >
        <Ionicons
          name={isUpToDate ? "shield-checkmark" : "alert-circle"}
          size={14}
          color={isUpToDate ? colors.success : colors.accent}
        />
        <Text style={[styles.footerText, { color: colors.textSecondary }]}>
          Vaccination:{' '}
          <Text
            style={{
              color: isUpToDate ? colors.success : colors.accent,
              fontFamily: THEME.font.bold,
            }}
          >
            {pet.medicalRecord.vaccinationStatus}
          </Text>
        </Text>
      </View>
    </Pressable>
  );
};

export default memo(RegisteredPetCard);

const styles = StyleSheet.create({
  container: {
    borderRadius: 18,
    marginBottom: 12,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: THEME.shadow.darkColor,
        shadowOffset: THEME.shadow.iosOffset,
        shadowOpacity: THEME.shadow.opacity,
        shadowRadius: THEME.shadow.radius,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  pressedState: {
    transform: [{ scale: 0.985 }],
    opacity: 0.94,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  microchipWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  microchipId: {
    fontFamily: THEME.font.regular,
    fontSize: 11,
  },
  microchipIdBold: {
    fontFamily: THEME.font.bold,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  statusDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  statusBadgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  profileBody: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 14,
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
  },
  speciesPill: {
    position: 'absolute',
    bottom: -4,
    alignSelf: 'center',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 6,
    borderWidth: 1,
  },
  speciesPillText: {
    fontFamily: THEME.font.bold,
    fontSize: 8,
    textTransform: 'uppercase',
  },
  profileInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    fontFamily: THEME.font.bold,
    fontSize: 17,
    letterSpacing: -0.3,
  },
  breed: {
    fontFamily: THEME.font.medium,
    fontSize: 12,
    marginTop: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  metaChipText: {
    fontFamily: THEME.font.medium,
    fontSize: 11,
  },
  metricsGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 14,
    marginBottom: 12,
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  metricColumn: {
    flex: 1,
    alignItems: 'center',
  },
  metricDivider: {
    width: 1,
    height: '60%',
  },
  metricLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 8,
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  metricValue: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 6,
  },
  footerText: {
    fontFamily: THEME.font.regular,
    fontSize: 11,
  },
});
