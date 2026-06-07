// features/profile/components/ProfileHeroCard.tsx
import React, { useRef } from 'react';
import { View, Text, Image, Animated, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BentoCard } from '@/components/ui';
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
  onAvatarPress 
}: ProfileHeroCardProps) {
  const avatarUri = resolveAvatarUri(displayData);
  const hasRealAvatar = !!displayData?.avatar_url && displayData.avatar_url.trim() !== '';

  // ===== MASTER ADAPTIVE DESIGN TOKENS =====
  const textColor           = useThemeColor({}, 'text');
  const cardBg              = useThemeColor({}, 'card');
  const borderColor         = useThemeColor({}, 'border');
  const secondaryColor      = useThemeColor({}, 'secondary');
  const accentColor         = useThemeColor({}, 'accent');
  const successColor        = useThemeColor({}, 'success');
  const paperBg             = useThemeColor({}, 'background');

  // Typography Accessible Tokens
  const textAccentColor     = useThemeColor({}, 'textAccent');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');

  // Background Containers
  const subtleBgPrimary     = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSecondary   = useThemeColor({}, 'subtleBgSecondary');
  const subtleBgAccent      = useThemeColor({}, 'subtleBgAccent');
  const subtleBgSuccess     = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgInfo        = useThemeColor({}, 'subtleBgInfo');

  // Subtle Typography Tokens
  const subtleTextPrimary   = useThemeColor({}, 'subtleTextPrimary');
  const subtleTextSecondary = useThemeColor({}, 'subtleTextSecondary');
  const subtleTextAccent    = useThemeColor({}, 'subtleTextAccent');

  // Component-Scoped Tokens
  const metaChipBg          = useThemeColor({}, 'metaChipBg');
  const dividerColor        = useThemeColor({}, 'divider');

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.94,
      useNativeDriver: true,
      tension: THEME.animation.spring.tension,
      friction: THEME.animation.spring.friction,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: THEME.animation.spring.tension,
      friction: THEME.animation.spring.friction,
    }).start();
  };

  // ===== DYNAMIC PAIRING VALIDATION ENGINE =====
  const roleBadgeConfig = displayData?.role === 'admin'
    ? { bg: subtleBgAccent, text: subtleTextAccent, label: 'ADMIN' }
    : { bg: subtleBgSecondary, text: subtleTextSecondary, label: 'FIELD_MEMBER' };

  const verifiedBgColor     = hasRealAvatar ? subtleBgSuccess : subtleBgInfo;
  const verifiedDotColor    = hasRealAvatar ? successColor : secondaryColor;
  const verifiedTextColor   = hasRealAvatar ? useThemeColor({}, 'subtleTextSuccess') : useThemeColor({}, 'subtleTextInfo');
  const verifiedLabel       = hasRealAvatar ? 'VERIFIED_PASS' : 'NEWBIE_MESH';

  const locationLabel = isFetchingMe
    ? 'Loading Map...'
    : displayData?.city
      ? `${displayData.city}, ${displayData?.country?.toUpperCase() || 'ID'}`
      : 'Main Lobby';

  return (
    <View style={styles.heroWrap}>
      <BentoCard
        bg={cardBg}
        shadowBg={borderColor}
        radius={THEME.border.radius * 1.2}
        style={[styles.heroCard, { borderColor, borderWidth: THEME.border.width }]}
      >
        {/* ===== TOP ROW: PROFILE INCISION ===== */}
        <View style={styles.heroTopRow}>

          {/* AVATAR ASYMMETRIC STACK FRAME */}
          <Animated.View style={[styles.avatarWrapper, { transform: [{ scale: scaleAnim }] }]}>
            <View style={[styles.avatarRotator, { transform: [{ rotate: '-4deg' }] }]}>
              <Pressable
                onPress={onAvatarPress}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                disabled={avatarUploading}
                style={[styles.avatarTouchable, { borderColor, borderWidth: THEME.border.width, backgroundColor: paperBg }]}
              >
                <Image source={{ uri: avatarUri }} style={styles.avatarImage} />

                {avatarUploading && (
                  <View style={styles.avatarUploadOverlay}>
                    <ActivityIndicator size="small" color={cardBg} />
                  </View>
                )}
              </Pressable>
            </View>

            {!avatarUploading && (
              <Pressable
                onPress={onAvatarPress}
                style={[styles.avatarCameraBtn, { backgroundColor: borderColor, borderColor: cardBg }]}
              >
                <Ionicons name="camera-sharp" size={11} color={cardBg} />
              </Pressable>
            )}
          </Animated.View>

          {/* INFO DETAILS CONTEXT */}
          <View style={styles.infoContent}>
            <View style={[styles.taglineBadge, { backgroundColor: subtleBgAccent, borderColor: textAccentColor }]}>
              <Ionicons name="sparkles" size={10} color={textAccentColor} />
              <Text style={[styles.greetingText, { color: textAccentColor }]}>ANABUL'S BESTIE</Text>
            </View>

            <Text style={[styles.userName, { color: textColor }]} numberOfLines={1} ellipsizeMode="tail">
              {displayData?.name || 'ADINDA FATIHARKI'}
            </Text>

            <View style={[styles.emailContainer, { backgroundColor: useThemeColor({}, 'subtleBgSecondary') }]}>
              <Ionicons name="mail-outline" size={10} color={textSecondaryColor} />
              <Text style={[styles.userEmail, { color: textSecondaryColor }]} numberOfLines={1} ellipsizeMode="tail">
                {displayData?.email || 'dinda@gmail.com'}
              </Text>
            </View>
          </View>

        </View>

        {/* ===== BADGE ROW: MATRIX SYSTEM ===== */}
        <View style={styles.badgeRow}>
          <View style={[styles.badge, { backgroundColor: subtleBgPrimary, borderColor, borderWidth: THEME.border.width }]}>
            <Ionicons name="star-sharp" size={11} color={subtleTextPrimary} />
            <Text style={[styles.badgeText, { color: subtleTextPrimary }]}>RANK_01</Text>
          </View>

          <View style={[styles.badge, { backgroundColor: roleBadgeConfig.bg, borderColor, borderWidth: THEME.border.width }]}>
            <View style={[styles.dot, { backgroundColor: secondaryColor }]} />
            <Text style={[styles.badgeText, { color: roleBadgeConfig.text }]}>{roleBadgeConfig.label}</Text>
          </View>

          <View style={[styles.badge, { backgroundColor: verifiedBgColor, borderColor, borderWidth: THEME.border.width }]}>
            <View style={[styles.dot, { backgroundColor: verifiedDotColor }]} />
            <Text style={[styles.badgeText, { color: verifiedTextColor }]}>{verifiedLabel}</Text>
          </View>
        </View>

        {/* ===== UPLOAD PROGRESS CONSOLE ===== */}
        {avatarUploading && (
          <View style={styles.uploadSection}>
            <View style={styles.uploadTextRow}>
              <Text style={[styles.uploadText, { color: textSecondaryColor }]}>Buffing up identity look...</Text>
              <Text style={[styles.uploadPercent, { color: textColor }]}>{uploadProgress}%</Text>
            </View>
            <View style={[styles.uploadTrack, { backgroundColor: subtleBgSecondary, borderColor, borderWidth: 1 }]}>
              <View style={[styles.uploadFill, { backgroundColor: secondaryColor, width: `${uploadProgress}%` }]} />
            </View>
          </View>
        )}

        <View style={[styles.divider, { backgroundColor: dividerColor }]} />

        {/* ===== META GRID: INTERLOCKING CHIPSTATION ===== */}
        <View style={styles.metaGrid}>
          <View style={[styles.metaChip, { backgroundColor: metaChipBg, borderColor, borderWidth: THEME.border.width }]}>
            <View style={[styles.metaIconOuter, { backgroundColor: secondaryColor, borderColor }]}>
              <Ionicons name="game-controller" size={12} color={cardBg} />
            </View>
            <View style={styles.metaLabelArea}>
              <Text style={[styles.metaTitle, { color: textSecondaryColor }]}>PLAYER_ID</Text>
              <Text style={[styles.metaValue, { color: textColor }]} numberOfLines={1} ellipsizeMode="tail">
                #{displayData?.id?.substring(0, 8).toUpperCase() || '8A307192'}
              </Text>
            </View>
          </View>

          <View style={[styles.metaChip, { backgroundColor: metaChipBg, borderColor, borderWidth: THEME.border.width }]}>
            <View style={[styles.metaIconOuter, { backgroundColor: secondaryColor, borderColor }]}>
              <Ionicons name="compass" size={12} color={cardBg} />
            </View>
            <View style={styles.metaLabelArea}>
              <Text style={[styles.metaTitle, { color: textSecondaryColor }]}>CURRENT_MAP</Text>
              <Text style={[styles.metaValue, { color: textColor }]} numberOfLines={1} ellipsizeMode="tail">
                {locationLabel}
              </Text>
            </View>
          </View>
        </View>

      </BentoCard>
    </View>
  );
}

const styles = StyleSheet.create({
  heroWrap: {
    marginBottom: THEME.spacing.md,
    width: '100%',
  },
  heroCard: {
    padding: THEME.spacing.lg - 2,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: THEME.spacing.md + 2,
  },
  avatarWrapper: {
    position: 'relative',
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarRotator: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 18,
    overflow: 'hidden',
  },
  avatarTouchable: {
    width: 74,
    height: 74,
    borderRadius: 18,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  avatarUploadOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(26, 26, 46, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarCameraBtn: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 24,
    height: 24,
    borderRadius: 8,
    // [FIXED] Memperbaiki malfungsi runtime sintaksis objek StyleSheet dari justify('center') ke justifyContent: 'center'
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 20,
    borderWidth: 2,
  },
  infoContent: {
    flex: 1,
    justifyContent: 'center',
    gap: 2,
  },
  taglineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
    marginBottom: 2,
    transform: [{ rotate: '-0.5deg' }],
  },
  greetingText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 8,
    letterSpacing: 0.5,
  },
  userName: {
    fontFamily: THEME.font.bold,
    fontSize: 22,
    letterSpacing: -0.5,
    lineHeight: 26,
  },
  emailContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 2,
  },
  userEmail: {
    fontFamily: THEME.font.monoBold,
    fontSize: 10,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: THEME.spacing.sm,
    marginTop: THEME.spacing.md + 4,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: THEME.border.smallRadius / 1.5,
    gap: 4,
  },
  badgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
    letterSpacing: 0.2,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  uploadSection: {
    marginTop: THEME.spacing.md,
    width: '100%',
  },
  uploadTextRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  uploadText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 10,
  },
  uploadPercent: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
  },
  uploadTrack: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  uploadFill: {
    height: '100%',
  },
  divider: {
    height: 1.5,
    marginVertical: THEME.spacing.md,
  },
  metaGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: THEME.spacing.sm + 2,
  },
  metaChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: THEME.spacing.sm - 2,
    paddingHorizontal: THEME.spacing.sm,
    borderRadius: THEME.border.smallRadius,
    gap: THEME.spacing.sm,
  },
  metaIconOuter: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  metaIcon: {
    opacity: 0.8,
  },
  metaLabelArea: {
    flex: 1,
  },
  metaTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 8,
    letterSpacing: 0.4,
  },
  metaValue: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
    marginTop: 1,
  },
});
