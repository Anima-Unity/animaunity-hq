import React, { memo, useRef } from 'react';
import { View, Text, Image, StyleSheet, Pressable, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { THEME } from '@/constants/Theme';
import { PetProfile, ThemeColors } from '../types';

interface Props {
  pet: PetProfile;
  colors: ThemeColors;
  onPress?: () => void;
}

const RegisteredPetCard = ({ pet, colors, onPress }: Props) => {
  const scaleValue = useRef(new Animated.Value(1)).current;
  const isUpToDate = pet.medicalRecord.vaccinationStatus === 'Up-to-Date';

  const animateScale = (toValue: number) => {
    Animated.spring(scaleValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    }).start();
  };

  return (
    <View style={styles.wrap}>
      <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
        <Pressable
          onPress={onPress}
          onPressIn={() => {
            if (onPress) animateScale(0.97);
          }}
          onPressOut={() => {
            if (onPress) animateScale(1);
          }}
          disabled={!onPress}
          style={[
            styles.card,
            { backgroundColor: colors.cardBg, borderColor: colors.border, borderWidth: THEME.border.width },
          ]}
        >
          {/* Top row — identical grammar to ThreadCard's authorRow */}
          <View style={styles.topRow}>
            <View style={styles.identityRow}>
              <View style={[styles.avatarFrame, { borderColor: colors.border }]}>
                <Image source={{ uri: pet.photoUri }} style={styles.avatarImg} />
              </View>
              <View style={styles.identityMeta}>
                <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
                  {pet.name}
                </Text>
                <Text style={[styles.breed, { color: colors.textSecondary }]} numberOfLines={1}>
                  {pet.breed} · {pet.ageDisplay}
                </Text>
              </View>
            </View>

            <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
          </View>

          {/* Badge row — tagPill pattern */}
          <View style={styles.badgeRow}>
            <View style={[styles.tagPill, { backgroundColor: colors.subtleBgSuccess }]}>
              <View style={[styles.statusDot, { backgroundColor: colors.success }]} />
              <Text style={[styles.tagText, { color: colors.success }]}>{pet.ownershipStatus}</Text>
            </View>
            <View style={[styles.tagPill, { backgroundColor: colors.subtleBgPrimary }]}>
              <Ionicons name="hardware-chip-outline" size={11} color={colors.primaryTint} />
              <Text style={[styles.tagText, { color: colors.primaryTint }]}>{pet.microchipNumber}</Text>
            </View>
            <View
              style={[
                styles.tagPill,
                { backgroundColor: isUpToDate ? colors.subtleBgSuccess : colors.subtleBgAccent },
              ]}
            >
              <Ionicons
                name={isUpToDate ? 'shield-checkmark' : 'alert-circle'}
                size={11}
                color={isUpToDate ? colors.success : colors.accent}
              />
              <Text style={[styles.tagText, { color: isUpToDate ? colors.success : colors.accent }]}>
                {pet.medicalRecord.vaccinationStatus}
              </Text>
            </View>
          </View>

          {/* Stats row — borderTop divider, same as ThreadCard.threadStats */}
          <View style={[styles.statsRow, { borderTopColor: colors.border + '40' }]}>
            <View style={styles.statGroup}>
              <View style={styles.statItem}>
                <Ionicons name={pet.gender === 'Male' ? 'male' : 'female'} size={13} color={colors.textSecondary} />
                <Text style={[styles.statText, { color: colors.textSecondary }]}>{pet.gender}</Text>
              </View>
              <View style={styles.statItem}>
                <Ionicons name="scale-outline" size={13} color={colors.textSecondary} />
                <Text style={[styles.statText, { color: colors.textSecondary }]}>{pet.medicalRecord.weight} kg</Text>
              </View>
            </View>

            <View style={styles.statItem}>
              <Ionicons name="calendar-outline" size={12} color={colors.textSecondary} style={{ opacity: 0.7 }} />
              <Text style={[styles.statText, { color: colors.textSecondary }]}>
                {pet.medicalRecord.nextVeterinaryVisit}
              </Text>
            </View>
          </View>
        </Pressable>
      </Animated.View>
    </View>
  );
};

export default memo(RegisteredPetCard);

const styles = StyleSheet.create({
  wrap: { width: '100%' },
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
    marginRight: 12,
  },
  avatarFrame: {
    width: 44,
    height: 44,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
  },
  avatarImg: { width: '100%', height: '100%' },
  identityMeta: { marginLeft: 10, flex: 1 },
  name: {
    fontFamily: THEME.font.bold,
    fontSize: 15,
    letterSpacing: -0.2,
  },
  breed: {
    fontFamily: THEME.font.regular,
    fontSize: 12,
    marginTop: 1,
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
  statGroup: {
    flexDirection: 'row',
    gap: 12,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontFamily: THEME.font.regular,
    fontSize: 11,
  },
});
