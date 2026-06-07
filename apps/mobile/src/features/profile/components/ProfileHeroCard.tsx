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
  uploadProgress?: number; // ✅ Dari props, bukan hardcode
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

  // ✅ Semua warna lewat useThemeColor — tidak ada PALETTE hardcode
  const textColor       = useThemeColor({}, 'text');
  const cardBg          = useThemeColor({}, 'card');
  const borderColor     = useThemeColor({}, 'border');
  const secondaryColor  = useThemeColor({}, 'secondary');
  const accentColor     = useThemeColor({}, 'accent');
  const successColor    = useThemeColor({}, 'success');

  const subtleBgSuccess   = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgInfo      = useThemeColor({}, 'subtleBgInfo');
  const subtleBgPrimary   = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSecondary = useThemeColor({}, 'subtleBgSecondary');
  const subtleBgAccent    = useThemeColor({}, 'subtleBgAccent');

  const subtleTextPrimary   = useThemeColor({}, 'subtleTextPrimary');
  const subtleTextSecondary = useThemeColor({}, 'subtleTextSecondary');

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
      tension: THEME.animation.spring.tension,   // ✅ Dari THEME
      friction: THEME.animation.spring.friction,  // ✅ Dari THEME
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: THEME.animation.spring.tension,   // ✅ Dari THEME
      friction: THEME.animation.spring.friction,  // ✅ Dari THEME
    }).start();
  };

  const roleBackgroundColor = displayData?.role === 'admin' ? subtleBgAccent : subtleBgSecondary;
  const verifiedBgColor     = hasRealAvatar ? subtleBgSuccess : subtleBgInfo;
  const verifiedDotColor    = hasRealAvatar ? successColor : secondaryColor;
  const verifiedTextColor   = hasRealAvatar ? successColor : secondaryColor;
  const verifiedLabel       = hasRealAvatar ? 'VERIFIED' : 'NEWBIE';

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
        {/* ===== TOP ROW ===== */}
        <View style={styles.heroTopRow}>

          {/* AVATAR */}
          <Animated.View style={[styles.avatarWrapper, { transform: [{ scale: scaleAnim }] }]}>
            <Pressable
              onPress={onAvatarPress}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              disabled={avatarUploading}
              style={[styles.avatarTouchable, { borderColor, borderWidth: THEME.border.width }]}
            >
              <Image source={{ uri: avatarUri }} style={styles.avatarImage} />

              {avatarUploading && (
                <View style={styles.avatarUploadOverlay}>
                  <ActivityIndicator size="small" color={textColor} /> {/* ✅ textColor, bukan PALETTE.white */}
                </View>
              )}
            </Pressable>

            {!avatarUploading && (
              <Pressable
                onPress={onAvatarPress}
                style={[styles.avatarCameraBtn, { backgroundColor: textColor, borderColor: cardBg }]}
              >
                <Ionicons name="camera" size={11} color={cardBg} />
              </Pressable>
            )}
          </Animated.View>

          {/* INFO */}
          <View style={styles.infoContent}>
            <View style={styles.taglineBadge}>
              <Ionicons name="sparkles" size={10} color={accentColor} />
              <Text style={[styles.greetingText, { color: accentColor }]}>ANABUL'S BESTIE</Text>
            </View>

            <Text style={[styles.userName, { color: textColor }]} numberOfLines={1} ellipsizeMode="tail">
              {displayData?.name || 'ADINDA FATIHARKI'}
            </Text>

            <Text style={[styles.userEmail, { color: secondaryColor }]} numberOfLines={1} ellipsizeMode="tail">
              {displayData?.email || 'dinda@gmail.com'}
            </Text>
          </View>

        </View>

        {/* ===== BADGE ROW ===== */}
        <View style={styles.badgeRow}>
          <View style={[styles.badge, { backgroundColor: subtleBgPrimary, borderColor, borderWidth: THEME.border.microWidth }]}>
            <Ionicons name="star" size={12} color={subtleTextPrimary} />
            <Text style={[styles.badgeText, { color: subtleTextPrimary }]}>RANK_01</Text>
          </View>

          <View style={[styles.badge, { backgroundColor: roleBackgroundColor, borderColor, borderWidth: THEME.border.microWidth }]}>
            <View style={[styles.dot, { backgroundColor: secondaryColor }]} />
            <Text style={[styles.badgeText, { color: subtleTextSecondary }]}>USER</Text>
          </View>

          <View style={[styles.badge, { backgroundColor: verifiedBgColor, borderColor, borderWidth: THEME.border.microWidth }]}>
            <View style={[styles.dot, { backgroundColor: verifiedDotColor }]} />
            <Text style={[styles.badgeText, { color: verifiedTextColor }]}>{verifiedLabel}</Text>
          </View>
        </View>

        {/* ===== UPLOAD PROGRESS ===== */}
        {avatarUploading && (
          <View style={styles.uploadSection}>
            <View style={styles.uploadTextRow}>
              <Text style={[styles.uploadText, { color: secondaryColor }]}>Buffing up identity look...</Text>
              <Text style={[styles.uploadPercent, { color: textColor }]}>{uploadProgress}%</Text> {/* ✅ Dari props */}
            </View>
            <View style={[styles.uploadTrack, { backgroundColor: subtleBgSecondary }]}>
              <View style={[styles.uploadFill, { backgroundColor: secondaryColor, width: `${uploadProgress}%` }]} />
            </View>
          </View>
        )}

        <View style={[styles.divider, { backgroundColor: borderColor }]} />

        {/* ===== META GRID ===== */}
        <View style={styles.metaGrid}>
          <View style={[styles.metaChip, { backgroundColor: subtleBgSecondary }]}>
            <Ionicons name="game-controller-outline" size={14} color={secondaryColor} style={styles.metaIcon} />
            <View style={styles.metaLabelArea}>
              <Text style={[styles.metaTitle, { color: secondaryColor }]}>PLAYER_ID</Text>
              <Text style={[styles.metaValue, { color: textColor }]} numberOfLines={1} ellipsizeMode="tail">
                #{displayData?.id?.substring(0, 8).toUpperCase() || '8A307192'}
              </Text>
            </View>
          </View>

          <View style={[styles.metaChip, { backgroundColor: subtleBgSecondary }]}>
            <Ionicons name="compass-outline" size={14} color={secondaryColor} style={styles.metaIcon} />
            <View style={styles.metaLabelArea}>
              <Text style={[styles.metaTitle, { color: secondaryColor }]}>CURRENT_MAP</Text>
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
    gap: THEME.spacing.md,
  },
  avatarWrapper: {
    position: 'relative',
    width: 76,
    height: 76,
    padding: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarTouchable: {
    width: 68,
    height: 68,
    borderRadius: 34,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  avatarUploadOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarCameraBtn: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 20,
    borderWidth: 2,
  },
  infoContent: {
    flex: 1,
    justifyContent: 'center',
  },
  taglineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 4,
    marginBottom: 2,
  },
  greetingText: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
    letterSpacing: 0.5,
  },
  userName: {
    fontFamily: THEME.font.bold,
    fontSize: 20,
    letterSpacing: -0.3,
    lineHeight: 24,
  },
  userEmail: {
    fontFamily: THEME.font.regular,
    fontSize: 12,
    marginTop: 1,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: THEME.spacing.md,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: THEME.border.radius / 1.5,
    gap: 4,
  },
  badgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 10,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 2,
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
    fontFamily: THEME.font.regular,
    fontSize: 11,
  },
  uploadPercent: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
  },
  uploadTrack: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  uploadFill: {
    height: '100%',
  },
  divider: {
    height: 1,
    marginVertical: THEME.spacing.md,
    opacity: 0.08,
  },
  metaGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: THEME.spacing.sm,
  },
  metaChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: THEME.spacing.sm,
    paddingHorizontal: THEME.spacing.md - 2,
    borderRadius: THEME.border.radius / 1.5,
    gap: THEME.spacing.sm - 2,
  },
  metaIcon: {
    opacity: 0.7,
  },
  metaLabelArea: {
    flex: 1,
  },
  metaTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 8,
    letterSpacing: 0.3,
  },
  metaValue: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
    marginTop: 1,
  },
});