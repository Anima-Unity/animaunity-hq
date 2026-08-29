// features/profile/components/ProfileHeroCard.tsx
import React, { useRef } from 'react';
import {
  View,
  Text,
  Image,
  Animated,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { ProfileDisplayData } from '../types';
import { resolveAvatarUri } from '../utils';

interface ProfileHeroCardProps {
  displayData: ProfileDisplayData;
  isFetchingMe: boolean;
  avatarUploading: boolean;
  uploadProgress?: number;
  onAvatarPress: () => void;
}

export function ProfileHeroCard({
  displayData,
  isFetchingMe,
  avatarUploading,
  uploadProgress = 0,
  onAvatarPress,
}: ProfileHeroCardProps) {
  const avatarUri = resolveAvatarUri(displayData);
  const hasRealAvatar = !!displayData?.avatar_url && displayData.avatar_url.trim() !== '';

  // Theme Tokens
  const textColor = useThemeColor({}, 'text');
  const textSecondaryColor = useThemeColor({}, 'textSecondary');
  const cardBg = useThemeColor({}, 'card');
  const borderDefault = useThemeColor({}, 'border');
  const paperBg = useThemeColor({}, 'background');

  const primaryTint = useThemeColor({}, 'tint');
  const accentColor = useThemeColor({}, 'accent');
  const successColor = useThemeColor({}, 'success');
  const infoColor = useThemeColor({}, 'info');

  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSecondary = useThemeColor({}, 'subtleBgSecondary');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgInfo = useThemeColor({}, 'subtleBgInfo');

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
      tension: 180,
      friction: 12,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: 180,
      friction: 12,
    }).start();
  };

  const roleBadgeConfig =
    displayData?.role === 'admin'
      ? { bg: subtleBgAccent, text: accentColor, label: 'Admin Pass' }
      : { bg: subtleBgSecondary, text: primaryTint, label: 'Rescue Guardian' };

  const locationLabel = isFetchingMe
    ? 'Locating...'
    : displayData?.city
    ? `${displayData.city}, ${displayData?.country || 'ID'}`
    : 'Indonesia';

  const userCode = displayData?.id ? `#${displayData.id.substring(0, 8).toUpperCase()}` : '#8A307192';

  return (
    <View
      style={[
        styles.heroCard,
        {
          backgroundColor: cardBg,
          borderColor: borderDefault || 'rgba(0, 0, 0, 0.08)',
        },
      ]}
    >
      {/* Glow Accent Ambient Background */}
      <View style={[styles.ambientGlow, { backgroundColor: primaryTint }]} />

      {/* ── 1. TOP HEADER: AVATAR & USER IDENTITY ── */}
      <View style={styles.topProfileSection}>
        <Animated.View style={[styles.avatarContainer, { transform: [{ scale: scaleAnim }] }]}>
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              onAvatarPress();
            }}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            disabled={avatarUploading}
            style={[styles.avatarTouchable, { borderColor: borderDefault || '#E2E8F0', backgroundColor: paperBg }]}
          >
            <Image source={{ uri: avatarUri }} style={styles.avatarImage} />

            {avatarUploading && (
              <View style={styles.avatarUploadOverlay}>
                <ActivityIndicator size="small" color="#FFFFFF" />
              </View>
            )}
          </Pressable>

          {!avatarUploading && (
            <Pressable
              onPress={() => {
                Haptics.selectionAsync();
                onAvatarPress();
              }}
              style={[styles.avatarCameraBtn, { backgroundColor: cardBg, borderColor: borderDefault || '#E2E8F0' }]}
              hitSlop={8}
            >
              <Ionicons name="camera" size={12} color={primaryTint} />
            </Pressable>
          )}

          {/* Live Online Dot */}
          <View style={[styles.statusRingDot, { backgroundColor: successColor, borderColor: cardBg }]} />
        </Animated.View>

        <View style={styles.identityDetails}>
          <View style={styles.roleHeaderRow}>
            <View style={[styles.microTagPill, { backgroundColor: roleBadgeConfig.bg }]}>
              <Ionicons name="shield-checkmark" size={10} color={roleBadgeConfig.text} />
              <Text style={[styles.microTagText, { color: roleBadgeConfig.text }]}>
                {roleBadgeConfig.label}
              </Text>
            </View>

            <View style={[styles.verifiedPill, { backgroundColor: hasRealAvatar ? subtleBgSuccess : subtleBgInfo }]}>
              <View style={[styles.pulseDot, { backgroundColor: hasRealAvatar ? successColor : infoColor }]} />
              <Text style={[styles.verifiedText, { color: hasRealAvatar ? successColor : infoColor }]}>
                {hasRealAvatar ? 'VERIFIED' : 'MEMBER'}
              </Text>
            </View>
          </View>

          <Text style={[styles.userName, { color: textColor }]} numberOfLines={1} ellipsizeMode="tail">
            {displayData?.name || 'Adinda Fatiharki'}
          </Text>

          <View style={[styles.emailPill, { backgroundColor: paperBg, borderColor: borderDefault || 'rgba(0, 0, 0, 0.05)' }]}>
            <Ionicons name="mail-outline" size={11} color={textSecondaryColor} />
            <Text style={[styles.userEmail, { color: textSecondaryColor }]} numberOfLines={1} ellipsizeMode="tail">
              {displayData?.email || 'dinda@gmail.com'}
            </Text>
          </View>
        </View>
      </View>

      {/* ── 2. UPLOAD PROGRESS CONSOLE (CONDITIONAL) ── */}
      {avatarUploading && (
        <View style={styles.uploadSection}>
          <View style={styles.uploadTextRow}>
            <Text style={[styles.uploadText, { color: textSecondaryColor }]}>Mengunggah avatar baru...</Text>
            <Text style={[styles.uploadPercent, { color: textColor }]}>{uploadProgress}%</Text>
          </View>
          <View style={[styles.uploadTrack, { backgroundColor: borderDefault || 'rgba(0,0,0,0.06)' }]}>
            <View style={[styles.uploadFill, { backgroundColor: primaryTint, width: `${uploadProgress}%` }]} />
          </View>
        </View>
      )}

      {/* ── 3. BENTO METRICS MATRIX (USER ID & LOCATION TILES) ── */}
      <View style={styles.bentoMatrixGrid}>
        <View style={[styles.bentoTile, { backgroundColor: paperBg, borderColor: borderDefault || 'rgba(0, 0, 0, 0.06)' }]}>
          <View style={[styles.bentoIconBox, { backgroundColor: subtleBgPrimary }]}>
            <Ionicons name="finger-print-outline" size={15} color={primaryTint} />
          </View>
          <View style={styles.bentoTextWrap}>
            <Text style={[styles.bentoLabel, { color: textSecondaryColor }]}>ID PENGGUNA</Text>
            <Text style={[styles.bentoValue, { color: textColor }]} numberOfLines={1}>
              {userCode}
            </Text>
          </View>
        </View>

        <View style={[styles.bentoTile, { backgroundColor: paperBg, borderColor: borderDefault || 'rgba(0, 0, 0, 0.06)' }]}>
          <View style={[styles.bentoIconBox, { backgroundColor: subtleBgInfo }]}>
            <Ionicons name="location-outline" size={15} color={infoColor} />
          </View>
          <View style={styles.bentoTextWrap}>
            <Text style={[styles.bentoLabel, { color: textSecondaryColor }]}>WILAYAH AKTIF</Text>
            <Text style={[styles.bentoValue, { color: textColor }]} numberOfLines={1}>
              {locationLabel}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    borderRadius: 24,
    borderWidth: 1.2,
    padding: 18,
    width: '100%',
    gap: 16,
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 14,
    elevation: 2,
  },
  ambientGlow: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 110,
    height: 110,
    borderRadius: 55,
    opacity: 0.07,
  },

  // ── Top Profile ──
  topProfileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatarContainer: {
    position: 'relative',
    width: 74,
    height: 74,
  },
  avatarTouchable: {
    width: '100%',
    height: '100%',
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 1.5,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  avatarUploadOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarCameraBtn: {
    position: 'absolute',
    bottom: -3,
    right: -3,
    width: 24,
    height: 24,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 20,
    borderWidth: 1.2,
  },
  statusRingDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
  },

  identityDetails: {
    flex: 1,
    gap: 3,
  },
  roleHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  microTagPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3.5,
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 6,
  },
  microTagText: {
    fontFamily: THEME.font.bold,
    fontSize: 9.5,
    letterSpacing: 0.2,
  },
  verifiedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 2.5,
    borderRadius: 6,
  },
  pulseDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  verifiedText: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
    letterSpacing: 0.5,
  },
  userName: {
    fontFamily: THEME.font.bold,
    fontSize: 20,
    letterSpacing: -0.4,
    lineHeight: 25,
  },
  emailPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    borderWidth: 1,
    alignSelf: 'flex-start',
    marginTop: 2,
  },
  userEmail: {
    fontFamily: THEME.font.medium,
    fontSize: 11.5,
  },

  // ── Upload ──
  uploadSection: {
    width: '100%',
    gap: 4,
  },
  uploadTextRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  uploadText: {
    fontFamily: THEME.font.regular,
    fontSize: 11.5,
  },
  uploadPercent: {
    fontFamily: THEME.font.bold,
    fontSize: 11.5,
  },
  uploadTrack: {
    height: 5,
    borderRadius: 99,
    overflow: 'hidden',
  },
  uploadFill: {
    height: '100%',
    borderRadius: 99,
  },

  // ── Bento Grid ──
  bentoMatrixGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  bentoTile: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: 1,
    gap: 10,
  },
  bentoIconBox: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bentoTextWrap: {
    flex: 1,
    gap: 1,
  },
  bentoLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 8.5,
    letterSpacing: 0.4,
  },
  bentoValue: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
    letterSpacing: -0.2,
  },
});
