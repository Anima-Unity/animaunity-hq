// apps/mobile/src/features/animal/components/AdoptionMatchCard.tsx

import React, { useRef, memo } from 'react';
import { View, Text, Image, StyleSheet, Pressable, Animated, Platform } from 'react-native';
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
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // Menggunakan theme color hook jika prop colors tidak disertakan
  const fallbackCardBg = useThemeColor({}, 'card');
  const fallbackBorder = useThemeColor({}, 'border');
  const fallbackAccent = useThemeColor({}, 'accent');
  const fallbackText = useThemeColor({}, 'text');

  const accentColor = propColors?.accent || fallbackAccent;
  const textColor = propColors?.text || fallbackText;
  const borderColor = propColors?.border || fallbackBorder;

  const animatePressIn = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Animated.spring(scaleAnim, {
      toValue: 0.96,
      useNativeDriver: true,
      tension: 140,
      friction: 10,
    }).start();
  };

  const animatePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: 140,
      friction: 10,
    }).start();
  };

  const isMale = item.gender === 'Male' || item.gender === 'Jantan';

  return (
    <View style={styles.wrapper}>
      <Pressable 
        onPress={onPress}
        onPressIn={animatePressIn} 
        onPressOut={animatePressOut} 
        style={{ flex: 1 }}
      >
        <Animated.View 
          style={[
            styles.cardContainer, 
            { 
              transform: [{ scale: scaleAnim }],
              borderColor: borderColor,
              borderWidth: THEME.border.width,
            }
          ]}
        >
          {/* Edge-to-Edge Background Image */}
          <Image source={{ uri: item.photoUri }} style={styles.bgImage} />
          
          {/* Multi-layered Glass Ambient Mask */}
          <View style={styles.overlayMask} />

          {/* Floating Top Telemetry Bar */}
          <View style={styles.topActions}>
            {item.isUrgentAdoption ? (
              <View style={[styles.pill, { backgroundColor: accentColor }]}>
                <View style={styles.pulseDot} />
                <Text style={styles.pillText}>URGENT</Text>
              </View>
            ) : (
              <View />
            )}
            
            <View style={styles.matchBadge}>
              <Ionicons name="sparkles" size={10} color="#10B981" />
              <Text style={styles.matchText}>
                {item.compatibilityScore}%
              </Text>
            </View>
          </View>

          {/* Floating Bottom Info Dashboard */}
          <View style={styles.bottomInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.petName} numberOfLines={1}>{item.name}</Text>
              <View style={[
                styles.genderBadge, 
                { backgroundColor: isMale ? 'rgba(59, 130, 246, 0.25)' : 'rgba(236, 72, 153, 0.25)' }
              ]}>
                <Ionicons 
                  name={isMale ? 'male' : 'female'} 
                  size={10} 
                  color={isMale ? '#60A5FA' : '#F472B6'} 
                />
              </View>
            </View>
            
            <Text style={styles.petBreed} numberOfLines={1}>{item.breed}</Text>
            
            <View style={styles.traitsRow}>
              <View style={styles.traitBadge}>
                <Text style={styles.traitText}>{item.ageDisplay}</Text>
              </View>
              {item.characteristics.slice(0, 1).map((trait, i) => (
                <View key={i} style={styles.traitBadge}>
                  <Text style={styles.traitText}>{trait}</Text>
                </View>
              ))}
            </View>
          </View>

        </Animated.View>
      </Pressable>
    </View>
  );
}

export default memo(AdoptionMatchCard);

const styles = StyleSheet.create({
  wrapper: { 
    flexGrow: 1, 
    flexBasis: '46%', 
    height: 220 
  },
  cardContainer: { 
    flex: 1, 
    borderRadius: 18, 
    overflow: 'hidden', 
    backgroundColor: '#09090B',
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
  bgImage: { 
    ...StyleSheet.absoluteFillObject, 
    resizeMode: 'cover' 
  },
  overlayMask: { 
    ...StyleSheet.absoluteFillObject, 
    backgroundColor: 'rgba(9, 9, 11, 0.45)', 
    top: '30%' 
  },
  topActions: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    padding: 10 
  },
  pill: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 4, 
    paddingHorizontal: 8, 
    paddingVertical: 3, 
    borderRadius: 6 
  },
  pulseDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#FFFFFF',
  },
  pillText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 9, 
    color: '#FFFFFF', 
    letterSpacing: 0.5 
  },
  matchBadge: { 
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8, 
    paddingVertical: 3, 
    borderRadius: 8,
    backgroundColor: 'rgba(18, 18, 20, 0.75)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  matchText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 10,
    color: '#FFFFFF',
  },
  bottomInfo: { 
    position: 'absolute', 
    bottom: 0, 
    left: 0, 
    right: 0, 
    padding: 10 
  },
  nameRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between',
    gap: 4 
  },
  petName: { 
    fontFamily: THEME.font.bold, 
    fontSize: 16, 
    color: '#FFFFFF', 
    letterSpacing: -0.3,
    flex: 1,
  },
  genderBadge: {
    padding: 4,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  petBreed: { 
    fontFamily: THEME.font.medium, 
    fontSize: 11, 
    color: 'rgba(255, 255, 255, 0.75)', 
    marginTop: 1, 
    marginBottom: 6 
  },
  traitsRow: { 
    flexDirection: 'row', 
    gap: 4, 
    flexWrap: 'wrap' 
  },
  traitBadge: { 
    backgroundColor: 'rgba(255, 255, 255, 0.12)', 
    paddingHorizontal: 6, 
    paddingVertical: 2, 
    borderRadius: 5, 
    borderWidth: 1, 
    borderColor: 'rgba(255, 255, 255, 0.1)' 
  },
  traitText: { 
    fontFamily: THEME.font.medium, 
    fontSize: 9, 
    color: 'rgba(255, 255, 255, 0.9)' 
  },
});
