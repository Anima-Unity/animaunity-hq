// apps/mobile/src/features/animal/components/AdoptionMatchCard.tsx

import React, { useRef, memo } from 'react';
import { View, Text, Image, StyleSheet, Pressable, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { AdoptionListing, ThemeColors } from '../types';

interface AdoptionMatchCardProps {
  item: AdoptionListing;
  colors?: ThemeColors;
  onPress?: () => void;
}

function AdoptionMatchCard({ item, colors: propColors, onPress }: AdoptionMatchCardProps) {
  const scaleValue = useRef(new Animated.Value(1)).current;

  const fallbackCardBg = useThemeColor({}, 'card');
  const fallbackBorder = useThemeColor({}, 'border');
  const fallbackAccent = useThemeColor({}, 'accent');
  const fallbackText = useThemeColor({}, 'text');
  const fallbackTextSecondary = useThemeColor({}, 'textSecondary');
  const fallbackSuccess = useThemeColor({}, 'success');
  const fallbackSubtleBgAccent = useThemeColor({}, 'subtleBgAccent');
  const fallbackSubtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const genderMaleColor = useThemeColor({}, 'genderMale');
  const genderFemaleColor = useThemeColor({}, 'genderFemale');

  const accentColor = propColors?.accent || fallbackAccent;
  const textColor = propColors?.text || fallbackText;
  const textSecondary = propColors?.textSecondary || fallbackTextSecondary;
  const borderColor = propColors?.border || fallbackBorder;
  const cardBg = propColors?.cardBg || fallbackCardBg;
  const successColor = propColors?.success || fallbackSuccess;
  const subtleBgAccent = propColors?.subtleBgAccent || fallbackSubtleBgAccent;
  const subtleBgSuccess = propColors?.subtleBgSuccess || fallbackSubtleBgSuccess;

  const isMale = item.gender === 'Male' || item.gender === 'Jantan';
  const genderColor = isMale ? genderMaleColor : genderFemaleColor;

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
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            animateScale(0.97);
          }}
          onPressOut={() => animateScale(1)}
          style={[styles.card, { backgroundColor: cardBg, borderColor, borderWidth: THEME.border.width }]}
        >
          {/* Top row — avatarFrame pattern, same as ThreadCard */}
          <View style={styles.topRow}>
            <View style={styles.identityRow}>
              <View style={[styles.avatarFrame, { borderColor }]}>
                <Image source={{ uri: item.photoUri }} style={styles.avatarImg} />
              </View>
              <View style={styles.identityMeta}>
                <Text style={[styles.name, { color: textColor }]} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={[styles.breed, { color: textSecondary }]} numberOfLines={1}>
                  {item.breed} · {item.ageDisplay}
                </Text>
              </View>
            </View>

            <View style={[styles.matchBadge, { backgroundColor: subtleBgSuccess }]}>
              <Ionicons name="sparkles" size={10} color={successColor} />
              <Text style={[styles.matchText, { color: successColor }]}>{item.compatibilityScore}%</Text>
            </View>
          </View>

          {/* Badge row — tagPill pattern, urgent uses accent tint instead of solid fill */}
          <View style={styles.badgeRow}>
            {item.isUrgentAdoption && (
              <View style={[styles.tagPill, { backgroundColor: subtleBgAccent }]}>
                <View style={[styles.statusDot, { backgroundColor: accentColor }]} />
                <Text style={[styles.tagText, { color: accentColor }]}>Urgent</Text>
              </View>
            )}
            <View style={[styles.tagPill, { backgroundColor: genderColor + '15' }]}>
              <Ionicons name={isMale ? 'male' : 'female'} size={11} color={genderColor} />
              <Text style={[styles.tagText, { color: genderColor }]}>{item.gender}</Text>
            </View>
            {item.characteristics.slice(0, 1).map((trait, i) => (
              <View key={i} style={[styles.tagPill, { backgroundColor: borderColor + '30' }]}>
                <Text style={[styles.tagText, { color: textSecondary }]}>{trait}</Text>
              </View>
            ))}
          </View>

          {/* Stats row — borderTop divider */}
          <View style={[styles.statsRow, { borderTopColor: borderColor + '40' }]}>
            <Text style={[styles.hintText, { color: textSecondary }]}>Tap to view profile</Text>
            <Ionicons name="chevron-forward" size={14} color={textSecondary} />
          </View>
        </Pressable>
      </Animated.View>
    </View>
  );
}

export default memo(AdoptionMatchCard);

const styles = StyleSheet.create({
  wrap: { width: '100%' },
  card: {
    borderRadius: THEME.border.radius,
    padding: 14,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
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
  matchBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 99,
  },
  matchText: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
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
  hintText: {
    fontFamily: THEME.font.regular,
    fontSize: 11,
  },
});
