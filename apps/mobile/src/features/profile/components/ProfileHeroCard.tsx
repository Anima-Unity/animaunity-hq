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
      toValue: 0.94,
      useNativeDriver: true,
      tension: 220,
      friction: 10,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: 220,
      friction: 10,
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

  const userCode = displayData?.id ? `#${displayData.id.substring(0, 8).toUpperCase()}` : '#ANIMA2026';

  return (
    <View
      style={[
        styles.heroCard,
        {
          backgroundColor: cardBg,
          borderColor: primaryTint + '1A',
        },
      ]}
    >
      {/* AMBIENT MESH GRADIENT */}
      <View style={[styles.meshGradientTop, { backgroundColor: primaryTint + '12' }]} pointerEvents="none" />
      <View style={[styles.meshGradientBottom, { backgroundColor: infoColor + '10' }]} pointerEvents="none" />

      {/* ── 1. TOP SECTION: AVATAR & TYPOGRAPHY ── */}
      <View style={styles.topProfileSection}>
        <Animated.View style={[styles.avatarWrapper, { transform: [{ scale: scaleAnim }] }]}>
          <View style={[styles.avatarAura, { backgroundColor: primaryTint + '25' }]} />

          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              onAvatarPress();
            }}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            disabled={avatarUploading}
            style={[styles.avatarTouchable, { borderColor: cardBg }]}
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
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                onAvatarPress();
              }}
              style={[
                styles.avatarCameraBtn,
                { backgroundColor: cardBg, borderColor: borderDefault || '#E2E8F0' },
              ]}
              hitSlop={8}
            >
              <Ionicons name="camera" size={11} color={primaryTint} />
            </Pressable>
          )}

          <View style={[styles.onlineBadge, { backgroundColor: successColor, borderColor: cardBg }]} />
        </Animated.View>

        <View style={styles.identityDetails}>
          <View style={styles.badgeRow}>
            <View style={[styles.roleBadge, { backgroundColor: roleBadgeConfig.bg }]}>
              <Ionicons name="shield-checkmark" size={10} color={roleBadgeConfig.text} />
              <Text style={[styles.roleBadgeText, { color: roleBadgeConfig.text }]}>
                {roleBadgeConfig.label}
              </Text>
            </View>

            <View style={[styles.statusBadge, { backgroundColor: hasRealAvatar ? subtleBgSuccess : subtleBgInfo }]}>
              <View style={[styles.statusDot, { backgroundColor: hasRealAvatar ? successColor : infoColor }]} />
              <Text style={[styles.statusText, { color: hasRealAvatar ? successColor : infoColor }]}>
                {hasRealAvatar ? 'VERIFIED' : 'MEMBER'}
              </Text>
            </View>
          </View>

          <Text style={[styles.userName, { color: textColor }]} numberOfLines={1} ellipsizeMode="tail">
            {displayData?.name || 'Adinda Fatiharki'}
          </Text>

          <View style={[styles.emailPill, { backgroundColor: paperBg + 'CC', borderColor: borderDefault || '#E2E8F0' }]}>
            <Ionicons name="mail" size={11} color={primaryTint} />
            <Text style={[styles.userEmail, { color: textSecondaryColor }]} numberOfLines={1} ellipsizeMode="tail">
              {displayData?.email || 'dinda@gmail.com'}
            </Text>
          </View>
        </View>
      </View>

      {/* ── 2. UPLOADING PROGRESS CONSOLE ── */}
      {avatarUploading && (
        <View style={[styles.uploadConsole, { backgroundColor: paperBg, borderColor: primaryTint + '25' }]}>
          <View style={styles.uploadTextRow}>
            <View style={styles.uploadLabelGroup}>
              <Ionicons name="cloud-upload" size={13} color={primaryTint} />
              <Text style={[styles.uploadText, { color: textColor }]}>Updating photo...</Text>
            </View>
            <Text style={[styles.uploadPercent, { color: primaryTint }]}>{uploadProgress}%</Text>
          </View>
          <View style={[styles.uploadTrack, { backgroundColor: borderDefault || '#E2E8F0' }]}>
            <View style={[styles.uploadFill, { backgroundColor: primaryTint, width: `${uploadProgress}%` }]} />
          </View>
        </View>
      )}

      {/* ── 3. BENTO METRICS GRID ── */}
      <View style={styles.bentoGrid}>
        {/* MEMBER ID TILE */}
        <View style={[styles.bentoCard, { backgroundColor: paperBg + 'B3', borderColor: borderDefault || '#E2E8F0' }]}>
          <View style={[styles.bentoIconPill, { backgroundColor: subtleBgPrimary }]}>
            <Ionicons name="finger-print" size={15} color={primaryTint} />
          </View>
          <View style={styles.bentoMeta}>
            <Text style={[styles.bentoLabel, { color: textSecondaryColor }]}>MEMBER ID</Text>
            <Text style={[styles.bentoValue, { color: textColor }]} numberOfLines={1}>
              {userCode}
            </Text>
          </View>
        </View>

        {/* LOCATION TILE */}
        <View style={[styles.bentoCard, { backgroundColor: paperBg + 'B3', borderColor: borderDefault || '#E2E8F0' }]}>
          <View style={[styles.bentoIconPill, { backgroundColor: subtleBgInfo }]}>
            <Ionicons name="location" size={15} color={infoColor} />
          </View>
          <View style={styles.bentoMeta}>
            <Text style={[styles.bentoLabel, { color: textSecondaryColor }]}>LOCATION</Text>
            <Text style={[styles.bentoValue, { color: textColor }]} numberOfLines={1}>
              {locationLabel}
            </Text>
          </View>
        </View>
      </View>

      {/* ── 4. STANDARD FOOTER STATUS ── */}
      <View style={[styles.ecosystemBanner, { backgroundColor: subtleBgPrimary + '80', borderColor: primaryTint + '12' }]}>
        <View style={styles.ecoItem}>
          <View style={[styles.ecoDot, { backgroundColor: successColor }]} />
          <Text style={[styles.ecoText, { color: textColor }]}>Account Active</Text>
        </View>
        <View style={styles.ecoDivider} />
        <View style={styles.ecoItem}>
          <Ionicons name="shield-checkmark" size={11} color={primaryTint} />
          <Text style={[styles.ecoText, { color: textColor }]}>Secured</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    borderRadius: 28,
    borderWidth: 1,
    padding: 20,
    width: '100%',
    gap: 16,
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 3,
  },
  meshGradientTop: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    top: -90,
    right: -50,
  },
  meshGradientBottom: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    bottom: -50,
    left: -40,
  },

  // ── Top Profile ──
  topProfileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatarWrapper: {
    position: 'relative',
    width: 80,
    height: 80,
  },
  avatarAura: {
    position: 'absolute',
    top: 4,
    left: 4,
    right: 4,
    bottom: 4,
    borderRadius: 28,
  },
  avatarTouchable: {
    width: '100%',
    height: '100%',
    borderRadius: 26,
    overflow: 'hidden',
    borderWidth: 3,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  avatarUploadOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarCameraBtn: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 26,
    height: 26,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 20,
    borderWidth: 1.5,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  onlineBadge: {
    position: 'absolute',
    top: -1,
    right: -1,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2.5,
    zIndex: 10,
  },

  identityDetails: {
    flex: 1,
    gap: 4,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 8,
  },
  roleBadgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 9.5,
    letterSpacing: 0.2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  statusDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  statusText: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
    letterSpacing: 0.4,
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
    gap: 6,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    alignSelf: 'flex-start',
    marginTop: 2,
  },
  userEmail: {
    fontFamily: THEME.font.medium,
    fontSize: 11.5,
  },

  // ── Upload Console ──
  uploadConsole: {
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    gap: 6,
  },
  uploadTextRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  uploadLabelGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  uploadText: {
    fontFamily: THEME.font.medium,
    fontSize: 11.5,
  },
  uploadPercent: {
    fontFamily: THEME.font.bold,
    fontSize: 11.5,
  },
  uploadTrack: {
    height: 6,
    borderRadius: 99,
    overflow: 'hidden',
  },
  uploadFill: {
    height: '100%',
    borderRadius: 99,
  },

  // ── Bento Grid ──
  bentoGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  bentoCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    gap: 10,
  },
  bentoIconPill: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bentoMeta: {
    flex: 1,
    gap: 1,
  },
  bentoLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 8,
    letterSpacing: 0.5,
  },
  bentoValue: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
    letterSpacing: -0.2,
  },

  // ── Footer ──
  ecosystemBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  ecoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  ecoDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  ecoText: {
    fontFamily: THEME.font.medium,
    fontSize: 10.5,
  },
  ecoDivider: {
    width: 1,
    height: 10,
    backgroundColor: '#CBD5E1',
  },
});
