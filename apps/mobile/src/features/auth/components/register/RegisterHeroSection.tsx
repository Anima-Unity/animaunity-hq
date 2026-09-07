import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { THEME } from '@/constants/Theme';

const AUTH_MASCOT_REGISTER = require('@/assets/images/auth/mascot-register.png');

interface RegisterHeroSectionProps {
  textColor: string;
  textSecondary: string;
  primaryTint: string;
}

export function RegisterHeroSection({
  textColor,
  textSecondary,
  primaryTint,
}: RegisterHeroSectionProps) {
  return (
    <View style={styles.heroSection}>
      <View style={styles.bubbleLarge} />

      <View style={styles.catCornerDecorator} pointerEvents="none">
        <Image
          source={AUTH_MASCOT_REGISTER}
          style={styles.catCornerImg}
          resizeMode="cover"
        />
      </View>

      <View style={styles.navTopRow}>
        <Pressable onPress={() => router.back()} hitSlop={12} style={styles.backBtnAction}>
          <Ionicons name="chevron-back" size={20} color={textColor} />
          <Text style={[styles.backBtnText, { color: textColor }]}>Back</Text>
        </Pressable>

        <View style={styles.speechBadge}>
          <Ionicons name="paw" size={11} color={primaryTint} />
          <Text style={[styles.speechBadgeText, { color: primaryTint }]}>For a kinder world</Text>
        </View>
      </View>

      <View style={styles.brandRow}>
        <View style={styles.logoPillBox}>
          <Ionicons name="heart" size={16} color={primaryTint} />
        </View>
        <Text style={[styles.brandLogoText, { color: textColor }]}>AnimaUnity</Text>
      </View>

      <View style={styles.titleWrapper}>
        <Text style={[styles.titleBold, { color: textColor }]}>Create your account</Text>
        <Text style={[styles.subtitleRegular, { color: textSecondary }]}>
          Join thousands of pet lovers building a better tomorrow.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heroSection: {
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 0,
    position: 'relative',
    height: 185,
    overflow: 'visible',
  },
  bubbleLarge: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: '#D8F3E5',
    top: -45,
    right: -35,
    opacity: 0.9,
  },
  catCornerDecorator: {
    position: 'absolute',
    right: 14,
    bottom: -8,
    width: 140,
    height: 135,
    zIndex: 1,
    overflow: 'hidden',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    justifyContent: 'flex-end',
  },
  catCornerImg: {
    width: '100%',
    height: '100%',
  },
  navTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    zIndex: 2,
  },
  backBtnAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  backBtnText: {
    fontFamily: THEME.font.bold,
    fontSize: 14,
  },
  speechBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  speechBadgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 10,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
    zIndex: 2,
  },
  logoPillBox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#E6F4EA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandLogoText: {
    fontFamily: THEME.font.bold,
    fontSize: 17,
    letterSpacing: -0.4,
  },
  titleWrapper: {
    marginBottom: 4,
    zIndex: 2,
    maxWidth: '70%',
  },
  titleBold: {
    fontFamily: THEME.font.bold,
    fontSize: 26,
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  subtitleRegular: {
    fontFamily: THEME.font.regular,
    fontSize: 13,
    lineHeight: 17,
  },
});
