import React, { useRef } from 'react';
import { View, Text, Image, Animated, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BentoCard } from '@/components/ui';
import { PALETTE } from '@/constants/Colors'; 
import { THEME } from '@/constants/Theme';   
import { useThemeColor } from '@/hooks/useThemeColor'; 
import { ProfileDisplayData } from '../types';
import { resolveAvatarUri } from '../utils';

interface ProfileHeroCardProps {
  displayData: ProfileDisplayData;
  isFetchingMe: boolean;
  avatarUploading: boolean;
  onAvatarPress: () => void;
}

export function ProfileHeroCard({ 
  displayData, 
  isFetchingMe, 
  avatarUploading, 
  onAvatarPress 
}: ProfileHeroCardProps) {
  const avatarUri = resolveAvatarUri(displayData);
  const hasRealAvatar = !!displayData?.avatar_url && displayData.avatar_url.trim() !== '';

  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const secondaryColor = useThemeColor({}, 'secondary');
  const accentColor = useThemeColor({}, 'accent');
  const successColor = useThemeColor({}, 'success');

  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgInfo = useThemeColor({}, 'subtleBgInfo');
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSecondary = useThemeColor({}, 'subtleBgSecondary');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');

  const subtleTextPrimary = useThemeColor({}, 'subtleTextPrimary');
  const subtleTextSecondary = useThemeColor({}, 'subtleTextSecondary');

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95, 
      useNativeDriver: true,
      tension: 100,
      friction: 6,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: 100,
      friction: 6,
    }).start();
  };

  return (
    <View style={styles.heroWrap}>
      <BentoCard 
        bg={cardBg} 
        shadowBg={borderColor} 
        radius={THEME.border.radius * 1.2} 
        style={[styles.heroCard, { borderColor: borderColor, borderWidth: THEME.border.width }]}
      >
        <View style={styles.heroTopRow}>
          
          {/* ================= FIX AVATAR ZONE (NO GREEN DOT) ================= */}
          <Animated.View style={[styles.avatarWrapper, { transform: [{ scale: scaleAnim }] }]}>
            <Pressable
              onPress={onAvatarPress}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              disabled={avatarUploading}
              style={[styles.avatarTouchable, { borderColor: borderColor, borderWidth: THEME.border.width }]}
            >
              <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
              
              {/* Overlay loading saat proses upload berjalan */}
              {avatarUploading && (
                <View style={styles.avatarUploadActiveOverlay}>
                  <ActivityIndicator size="small" color={PALETTE.white} />
                </View>
              )}
            </Pressable>

            {/* Tombol Kamera diintegrasikan secara presisi di sudut kanan bawah */}
            {!avatarUploading && (
              <Pressable 
                onPress={onAvatarPress}
                style={[styles.avatarActionIndicator, { backgroundColor: textColor, borderColor: cardBg }]}
              >
                <Ionicons name="camera" size={11} color={cardBg} />
              </Pressable>
            )}
          </Animated.View>

          {/* ================= INFO CONTENT ================= */}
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

        {/* ================= BADGES ROW ================= */}
        <View style={styles.badgeRow}>
          <View style={[styles.levelBadge, { backgroundColor: subtleBgPrimary, borderColor: borderColor, borderWidth: THEME.border.microWidth }]}>
            <Ionicons name="star" size={12} color={subtleTextPrimary} />
            <Text style={[styles.levelBadgeText, { color: subtleTextPrimary }]}>RANK_01</Text>
          </View>
          
          <View style={[
            styles.roleBadge, 
            { 
              backgroundColor: displayData?.role === 'admin' ? subtleBgAccent : subtleBgSecondary, 
              borderColor: borderColor,
              borderWidth: THEME.border.microWidth 
            }
          ]}>
            <View style={[styles.roleDot, { backgroundColor: secondaryColor }]} />
            <Text style={[styles.roleBadgeText, { color: subtleTextSecondary }]}>USER</Text>
          </View>

          <View style={[styles.levelBadge, { backgroundColor: hasRealAvatar ? subtleBgSuccess : subtleBgInfo, borderColor: borderColor, borderWidth: THEME.border.microWidth }]}>
            <View style={[styles.roleDot, { backgroundColor: hasRealAvatar ? successColor : secondaryColor }]} />
            <Text style={[styles.levelBadgeText, { color: hasRealAvatar ? successColor : secondaryColor }]}>
              {hasRealAvatar ? 'VERIFIED' : 'NEWBIE'}
            </Text>
          </View>
        </View>

        {avatarUploading && (
          <View style={styles.uploadSection}>
            <View style={styles.uploadTextRow}>
              <Text style={[styles.uploadText, { color: secondaryColor }]}>Buffing up identity look...</Text>
              <Text style={[styles.uploadPercent, { color: textColor }]}>70%</Text>
            </View>
            <View style={[styles.uploadTrack, { backgroundColor: subtleBgSecondary }]}>
              <View style={[styles.uploadFill, { backgroundColor: secondaryColor }]} />
            </View>
          </View>
        )}

        <View style={[styles.heroDivider, { backgroundColor: borderColor }]} />

        {/* ================= METADATA GRID ================= */}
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
                {isFetchingMe 
                  ? 'Loading Map...' 
                  : displayData?.city 
                    ? `${displayData.city}, ${displayData?.country?.toUpperCase() || 'ID'}`
                    : 'Main Lobby'
                }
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
  avatarUploadActiveOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarActionIndicator: {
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
  levelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: THEME.border.radius / 1.5,
    gap: 4,
  },
  levelBadgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 10,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: THEME.border.radius / 1.5,
  },
  roleDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  roleBadgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 10,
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
  heroDivider: {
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
