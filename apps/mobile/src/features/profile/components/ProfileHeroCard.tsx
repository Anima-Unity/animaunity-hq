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

  // ===== MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware) =====
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  const paperBg             = useThemeColor({}, 'background');

  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  const accentColor         = useThemeColor({}, 'accent');       // Soft Red State
  const successColor        = useThemeColor({}, 'success');      // Calm Green
  const infoColor           = useThemeColor({}, 'info');         // Cool Blue

  // Background Containers
  const subtleBgPrimary     = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSecondary   = useThemeColor({}, 'subtleBgSecondary');
  const subtleBgAccent      = useThemeColor({}, 'subtleBgAccent');
  const subtleBgSuccess     = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgInfo        = useThemeColor({}, 'subtleBgInfo');

  // Animation Press Scale Physics (Anti-Crash)
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  // ===== COMPASSIONATE STATUS PAIRING ENGINE =====
  const roleBadgeConfig = displayData?.role === 'admin'
    ? { bg: subtleBgAccent, text: accentColor, label: 'Admin' }
    : { bg: subtleBgSecondary, text: primaryTint, label: 'Rescue Team' };

  const verifiedBgColor     = hasRealAvatar ? subtleBgSuccess : subtleBgInfo;
  const verifiedDotColor    = hasRealAvatar ? successColor : infoColor;
  const verifiedTextColor   = hasRealAvatar ? successColor : infoColor;
  const verifiedLabel       = hasRealAvatar ? 'Verified' : 'Member';

  const locationLabel = isFetchingMe
    ? 'Locating...'
    : displayData?.city
      ? `${displayData.city}, ${displayData?.country || 'ID'}`
      : 'Active';

  return (
    <View style={styles.heroWrap}>
      <BentoCard
        bg={cardBg}
        borderColor={borderDefault}
        radius={THEME.border.radius}
        noShadow={false} // Mengaktifkan soft ambient shadow premium baru
        style={styles.heroCard}
      >
        {/* ===== TOP ROW: MAIN INFRASTRUCTURE PROFILE ===== */}
        <View style={styles.heroTopRow}>

          {/* Symmetrical Avatar Ring Assembly */}
          <Animated.View style={[styles.avatarWrapper, { transform: [{ scale: scaleAnim }] }]}>
            <Pressable
              onPress={onAvatarPress}
              onPressIn={() => createPressAnimation(scaleAnim, 0.94).start()}
              onPressOut={() => createPressAnimation(scaleAnim, 1).start()}
              disabled={avatarUploading}
              style={[styles.avatarTouchable, { borderColor: borderDefault, backgroundColor: paperBg }]}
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
                onPress={onAvatarPress}
                style={[styles.avatarCameraBtn, { backgroundColor: cardBg, borderColor: borderDefault }]}
              >
                <Ionicons name="camera-outline" size={13} color={primaryTint} />
              </Pressable>
            )}
          </Animated.View>

          {/* User Meta Data Details */}
          <View style={styles.infoContent}>
            <View style={[styles.taglineBadge, { backgroundColor: subtleBgAccent }]}>
              <Ionicons name="sparkles" size={10} color={accentColor} />
              <Text style={[styles.greetingText, { color: accentColor }]}>Animal Protector</Text>
            </View>

            {/* Menghapus paksaan .toUpperCase() agar nama tampil anggun & natural */}
            <Text style={[styles.userName, { color: textColor }]} numberOfLines={1} ellipsizeMode="tail">
              {displayData?.name || 'Adinda Fatiharki'}
            </Text>

            <View style={[styles.emailContainer, { backgroundColor: borderDefault + '25' }]}>
              <Ionicons name="mail-outline" size={12} color={textSecondaryColor} />
              <Text style={[styles.userEmail, { color: textSecondaryColor }]} numberOfLines={1} ellipsizeMode="tail">
                {displayData?.email || 'dinda@gmail.com'}
              </Text>
            </View>
          </View>

        </View>

        {/* ===== MIDDLE ROW: MULTI-CHIPS BADGES SYSTEM ===== */}
        <View style={styles.badgeRow}>
          <View style={[styles.badge, { backgroundColor: subtleBgPrimary }]}>
            <Ionicons name="star-outline" size={12} color={primaryTint} />
            <Text style={[styles.badgeText, { color: primaryTint }]}>Level 1</Text>
          </View>

          <View style={[styles.badge, { backgroundColor: roleBadgeConfig.bg }]}>
            <View style={[styles.dot, { backgroundColor: roleBadgeConfig.text }]} />
            <Text style={[styles.badgeText, { color: roleBadgeConfig.text }]}>{roleBadgeConfig.label}</Text>
          </View>

          <View style={[styles.badge, { backgroundColor: verifiedBgColor }]}>
            <View style={[styles.dot, { backgroundColor: verifiedDotColor }]} />
            <Text style={[styles.badgeText, { color: verifiedTextColor }]}>{verifiedLabel}</Text>
          </View>
        </View>

        {/* ===== INTERACTIVE UPLOAD PROGRESS CONSOLE ===== */}
        {avatarUploading && (
          <View style={styles.uploadSection}>
            <View style={styles.uploadTextRow}>
              <Text style={[styles.uploadText, { color: textSecondaryColor }]}>Updating photo profile...</Text>
              <Text style={[styles.uploadPercent, { color: textColor }]}>{uploadProgress}%</Text>
            </View>
            <View style={[styles.uploadTrack, { backgroundColor: borderDefault + '30' }]}>
              <View style={[styles.uploadFill, { backgroundColor: primaryTint, width: `${uploadProgress}%` }]} />
            </View>
          </View>
        )}

        <View style={[styles.divider, { backgroundColor: borderDefault, opacity: 0.4 }]} />

        {/* ===== BOTTOM ROW: CLEAN METADATA CHIPS GRID ===== */}
        <View style={styles.metaGrid}>
          <View style={[styles.metaChip, { backgroundColor: paperBg, borderColor: borderDefault }]}>
            <View style={[styles.metaIconOuter, { backgroundColor: subtleBgPrimary }]}>
              <Ionicons name="id-card-outline" size={13} color={primaryTint} />
            </View>
            <View style={styles.metaLabelArea}>
              <Text style={[styles.metaTitle, { color: textSecondaryColor }]}>User ID</Text>
              <Text style={[styles.metaValue, { color: textColor }]} numberOfLines={1} ellipsizeMode="tail">
                #{displayData?.id?.substring(0, 8).toUpperCase() || '8A307192'}
              </Text>
            </View>
          </View>

          <View style={[styles.metaChip, { backgroundColor: paperBg, borderColor: borderDefault }]}>
            <View style={[styles.metaIconOuter, { backgroundColor: subtleBgInfo }]}>
              <Ionicons name="location-outline" size={13} color={infoColor} />
            </View>
            <View style={styles.metaLabelArea}>
              <Text style={[styles.metaTitle, { color: textSecondaryColor }]}>Location</Text>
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

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - RE-DESIGNED FOR PREMIUM SOFT CLEAN MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  heroWrap: {
    marginBottom: 4,
    width: '100%',
  },
  heroCard: {
    padding: 16,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: 16,
  },
  avatarWrapper: {
    position: 'relative',
    width: 76,
    height: 76,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarTouchable: {
    width: '100%',
    height: '100%',
    borderRadius: 99, // Menjadi bundar sempurna super clean menggantikan squircle miring kaku
    overflow: 'hidden',
    borderWidth: 1,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  avatarUploadOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarCameraBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 20,
    borderWidth: 1,
  },
  infoContent: {
    flex: 1,
    justifyContent: 'center',
    gap: 3,
  },
  taglineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 99, // Mengubah bentuk sudut kaku lencana tagline profil
    marginBottom: 2,
  },
  greetingText: {
    fontFamily: THEME.font.bold, // Menyingkirkan tipe font terminal monospaced kaku
    fontSize: 9,
    letterSpacing: -0.1,
  },
  userName: {
    fontFamily: THEME.font.bold,
    fontSize: 20,
    letterSpacing: -0.4,
    lineHeight: 24,
  },
  emailContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 99, // Kapsul bulat penuh premium
    marginTop: 2,
  },
  userEmail: {
    fontFamily: THEME.font.regular, // Diubah dari mono kaku
    fontSize: 11,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 16,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99, // Mengunci semua lencana status ke kapsul melingkar penuh premium
    gap: 4,
  },
  badgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  uploadSection: {
    marginTop: 14,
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
    fontSize: 12,
  },
  uploadPercent: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
  },
  uploadTrack: {
    height: 6, // Dipertipis tipis mewah
    borderRadius: 99,
    overflow: 'hidden',
  },
  uploadFill: {
    height: '100%',
    borderRadius: 99,
  },
  divider: {
    height: 1,
    marginVertical: 16,
  },
  metaGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 10,
  },
  metaChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: THEME.border.smallRadius,
    borderWidth: 1,
    gap: 8,
  },
  metaIconOuter: {
    width: 26,
    height: 26,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  metaLabelArea: {
    flex: 1,
  },
  metaTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 10,
  },
  metaValue: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
    marginTop: 1,
  },
});
