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
      {/* Background Decorators */}
      <View style={styles.bubbleLarge} />
      <View style={styles.bubbleSmall} />

      {/* Mascot Artwork */}
      <View style={styles.mascotArtContainer} pointerEvents="none">
        <Image
          source={AUTH_MASCOT_REGISTER}
          style={styles.mascotArtImg}
          resizeMode="cover"
        />
      </View>

      {/* Top Header Row with Navigation & Tagline */}
      <View style={styles.topNavRow}>
        <Pressable onPress={() => router.back()} hitSlop={12} style={styles.backBtnAction}>
          <Ionicons name="chevron-back" size={20} color={textColor} />
          <Text style={[styles.backBtnText, { color: textColor }]}>Back</Text>
        </Pressable>

        <View style={styles.taglineBlock}>
          <Text style={[styles.taglineTopText, { color: textSecondary }]}>Better Care</Text>
          <Text style={[styles.taglineBottomText, { color: textSecondary }]}>for Every Living Thing</Text>
        </View>
      </View>

      {/* Brand Identity Row */}
      <View style={styles.brandTitleGroup}>
        <View style={styles.heartIconPill}>
          <Ionicons name="heart" size={18} color={primaryTint} />
        </View>
        <Text style={[styles.brandTitleText, { color: textColor }]}>AnimaUnity</Text>
      </View>

      {/* Hero Typography */}
      <View style={styles.heroBody}>
        <Text style={[styles.heroHeadingBold, { color: textColor }]}>
          Create account,
        </Text>
        <Text style={[styles.heroHeadingAccent, { color: primaryTint }]}>
          Join the community.
        </Text>
        <Text style={[styles.heroSubtitle, { color: textSecondary }]}>
          Join thousands of pet lovers building a safer and kinder world for animals.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heroSection: {
    paddingHorizontal: 24,
    paddingTop: 12,
    position: 'relative',
    height: 220,
  },
  bubbleLarge: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#D8F3E5',
    top: -50,
    right: -40,
    opacity: 0.75,
  },
  bubbleSmall: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#C2ECD5',
    top: 60,
    right: 70,
    opacity: 0.45,
  },
  mascotArtContainer: {
    position: 'absolute',
    right: 14,
    bottom: -6,
    width: 145,
    height: 125,
    zIndex: 1,
    overflow: 'hidden',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    justifyContent: 'flex-end',
  },
  mascotArtImg: {
    width: '100%',
    height: '100%',
  },
  topNavRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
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
  taglineBlock: {
    alignItems: 'flex-end',
  },
  taglineTopText: {
    fontFamily: THEME.font.bold,
    fontSize: 10,
  },
  taglineBottomText: {
    fontFamily: THEME.font.regular,
    fontSize: 9,
  },
  brandTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
    zIndex: 2,
  },
  heartIconPill: {
    width: 32,
    height: 32,
    borderRadius: 9,
    backgroundColor: '#E6F4EA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitleText: {
    fontFamily: THEME.font.bold,
    fontSize: 19,
    letterSpacing: -0.4,
  },
  heroBody: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '65%',
  },
  heroHeadingBold: {
    fontFamily: THEME.font.bold,
    fontSize: 25,
    letterSpacing: -0.5,
    lineHeight: 30,
  },
  heroHeadingAccent: {
    fontFamily: THEME.font.bold,
    fontSize: 25,
    letterSpacing: -0.5,
    lineHeight: 30,
    marginBottom: 4,
  },
  heroSubtitle: {
    fontFamily: THEME.font.regular,
    fontSize: 11.5,
    lineHeight: 16,
  },
});
