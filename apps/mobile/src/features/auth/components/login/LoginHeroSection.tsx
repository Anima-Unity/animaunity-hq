import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';

const AUTH_MASCOT_LOGIN = require('@/assets/images/auth/mascot-login.png');

interface LoginHeroSectionProps {
  isMfaRequired: boolean;
  textColor: string;
  textSecondary: string;
  primaryTint: string;
}

export function LoginHeroSection({
  isMfaRequired,
  textColor,
  textSecondary,
  primaryTint,
}: LoginHeroSectionProps) {
  return (
    <View style={styles.heroSection}>
      <View style={styles.bubbleLarge} />
      <View style={styles.bubbleSmall} />

      <View style={styles.mascotArtContainer} pointerEvents="none">
        <Image
          source={AUTH_MASCOT_LOGIN}
          style={styles.mascotArtImg}
          resizeMode="cover"
        />
      </View>

      <View style={styles.topBrandRow}>
        <View style={styles.brandTitleGroup}>
          <View style={styles.heartIconPill}>
            <Ionicons name="heart" size={18} color={primaryTint} />
          </View>
          <Text style={[styles.brandTitleText, { color: textColor }]}>AnimaUnity</Text>
        </View>

        <View style={styles.taglineBlock}>
          <Text style={[styles.taglineTopText, { color: textSecondary }]}>Better Care</Text>
          <Text style={[styles.taglineBottomText, { color: textSecondary }]}>for Every Living Thing</Text>
        </View>
      </View>

      <View style={styles.heroBody}>
        <Text style={[styles.heroHeadingBold, { color: textColor }]}>
          {isMfaRequired ? 'Security' : 'Welcome back,'}
        </Text>
        <Text style={[styles.heroHeadingAccent, { color: primaryTint }]}>
          {isMfaRequired ? 'Verification.' : 'Good to see you again.'}
        </Text>
        <Text style={[styles.heroSubtitle, { color: textSecondary }]}>
          {isMfaRequired
            ? 'Enter the 6-digit token from your authenticator app.'
            : 'Log in to continue your journey in building a safer and kinder world for animals.'}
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
    height: 190,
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
  mascotArtImg: { width: '100%', height: '100%' },
  topBrandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    zIndex: 2,
  },
  brandTitleGroup: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  heartIconPill: {
    width: 32,
    height: 32,
    borderRadius: 9,
    backgroundColor: '#E6F4EA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitleText: { fontFamily: THEME.font.bold, fontSize: 19, letterSpacing: -0.4 },
  taglineBlock: { alignItems: 'flex-end' },
  taglineTopText: { fontFamily: THEME.font.bold, fontSize: 10 },
  taglineBottomText: { fontFamily: THEME.font.regular, fontSize: 9 },
  heroBody: { position: 'relative', zIndex: 2, maxWidth: '65%' },
  heroHeadingBold: { fontFamily: THEME.font.bold, fontSize: 27, letterSpacing: -0.5, lineHeight: 33 },
  heroHeadingAccent: { fontFamily: THEME.font.bold, fontSize: 27, letterSpacing: -0.5, lineHeight: 33, marginBottom: 6 },
  heroSubtitle: { fontFamily: THEME.font.regular, fontSize: 12, lineHeight: 17 },
});
