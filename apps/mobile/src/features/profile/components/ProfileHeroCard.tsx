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

  // Sistem hook mendeteksi token warna adaptif secara global
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const secondaryColor = useThemeColor({}, 'secondary');
  const accentColor = useThemeColor({}, 'accent');
  const successColor = useThemeColor({}, 'success');

  // Ambil token modern terpusat dari Colors.ts
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgInfo = useThemeColor({}, 'subtleBgInfo');
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSecondary = useThemeColor({}, 'subtleBgSecondary');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');

  const subtleTextSuccess = useThemeColor({}, 'subtleTextSuccess');
  const subtleTextInfo = useThemeColor({}, 'subtleTextInfo');
  const subtleTextPrimary = useThemeColor({}, 'subtleTextPrimary');
  const subtleTextSecondary = useThemeColor({}, 'subtleTextSecondary');
  const subtleTextAccent = useThemeColor({}, 'accent');

  // Animation system synced with THEME values
  const translateAnim = useRef(new Animated.Value(0)).current;

  const handlePressIn = () => {
    Animated.spring(translateAnim, {
      toValue: THEME.shadow.offset / 2, 
      useNativeDriver: true,
      tension: THEME.animation.spring.tension,
      friction: THEME.animation.spring.friction,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(translateAnim, {
      toValue: 0,
      useNativeDriver: true,
      tension: THEME.animation.spring.tension,
      friction: THEME.animation.spring.friction,
    }).start();
  };

  return (
    <View style={styles.heroWrap}>
      <BentoCard 
        bg={cardBg} 
        shadowBg={borderColor} 
        radius={THEME.border.radius} 
        style={[styles.heroCard, { borderColor: borderColor, borderWidth: THEME.border.width }]}
      >
        <View style={styles.heroTopRow}>
          
          {/* Avatar Area */}
          <Animated.View style={[styles.avatarContainer, { transform: [{ translateX: translateAnim }, { translateY: translateAnim }] }]}>
            <Pressable
              onPress={onAvatarPress}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              disabled={avatarUploading}
              style={[styles.avatarTouchable, { borderColor: borderColor, borderWidth: THEME.border.width }]}
            >
              <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
              
              <View style={[styles.avatarOverlay, { backgroundColor: borderColor }]}>
                {avatarUploading ? (
                  <ActivityIndicator size="small" color={PALETTE.white} />
                ) : (
                  <Ionicons name="camera" size={12} color={PALETTE.white} />
                )}
              </View>

              {/* Dynamic Badge Background & Text dari Token System */}
              <View style={[styles.avatarBadge, { backgroundColor: hasRealAvatar ? subtleBgSuccess : subtleBgInfo }]}>
                <Text style={[styles.avatarBadgeText, { color: hasRealAvatar ? subtleTextSuccess : subtleTextInfo }]}>
                  {hasRealAvatar ? 'VERIFIED' : 'RESCUER'}
                </Text>
              </View>
            </Pressable>
            
            <View style={[styles.statusDotOuter, { borderColor: borderColor, borderWidth: THEME.border.width }]}>
              <View style={[styles.statusDotInner, { backgroundColor: successColor }]} />
            </View>
          </Animated.View>

          {/* Info Content Area */}
          <View style={styles.infoContent}>
            <View style={styles.greetingContainer}>
              <Ionicons name="heart" size={13} color={accentColor} style={styles.heartIcon} />
              <Text style={[styles.greetingText, { color: textColor }]}>WILDLIFE GUARDIAN</Text>
            </View>
            
            <Text style={[styles.userName, { color: textColor }]} numberOfLines={1} ellipsizeMode="tail">
              {displayData?.name || 'Animal Lover'}
            </Text>
            
            <Text style={[styles.userEmail, { color: textColor }]} numberOfLines={1} ellipsizeMode="tail">
              {displayData?.email || 'No email linked'}
            </Text>
            
            {/* Pill Badges - Menggunakan microWidth terpusat */}
            <View style={styles.badgeRow}>
              <View style={[styles.levelBadge, { backgroundColor: subtleBgPrimary, borderWidth: THEME.border.microWidth }]}>
                <Ionicons name="shield" size={11} color={subtleTextPrimary} />
                <Text style={[styles.levelBadgeText, { color: subtleTextPrimary }]}>RANK 01</Text>
              </View>
              
              <View style={[
                styles.roleBadge, 
                { 
                  backgroundColor: displayData?.role === 'admin' ? subtleBgAccent : subtleBgSecondary, 
                  borderWidth: THEME.border.microWidth 
                }
              ]}>
                <View style={[
                  styles.roleDot, 
                  { backgroundColor: displayData?.role === 'admin' ? subtleTextAccent : secondaryColor }
                ]} />
                <Text style={[
                  styles.roleBadgeText, 
                  { color: displayData?.role === 'admin' ? subtleTextAccent : subtleTextSecondary }
                ]}>
                  {displayData?.role?.toUpperCase() || 'VOLUNTEER'}
                </Text>
              </View>
            </View>
          </View>

        </View>

        {/* Progress Section */}
        {avatarUploading && (
          <View style={styles.uploadSection}>
            <View style={styles.uploadTextRow}>
              <Text style={[styles.uploadText, { color: textColor }]}>Syncing new identity...</Text>
              <Text style={[styles.uploadPercent, { color: secondaryColor }]}>70%</Text>
            </View>
            <View style={[styles.uploadTrack, { backgroundColor: subtleBgSecondary }]}>
              <View style={[styles.uploadFill, { backgroundColor: secondaryColor }]} />
            </View>
          </View>
        )}

        <View style={[styles.heroDivider, { backgroundColor: borderColor }]} />

        {/* Bottom Metadata Grid */}
        <View style={styles.metaGrid}>
          <View style={[styles.metaChip, { backgroundColor: cardBg, borderColor: borderColor, borderWidth: THEME.border.width }]}>
            <View style={[styles.iconBox, { backgroundColor: subtleBgSuccess }]}>
              <Ionicons name="id-card" size={14} color={successColor} />
            </View>
            <View style={styles.metaLabelArea}>
              <Text style={[styles.metaTitle, { color: textColor, opacity: 0.5 }]}>MEMBER ID</Text>
              <Text style={[styles.metaValue, { color: textColor }]} numberOfLines={1} ellipsizeMode="tail">
                #{displayData?.id?.substring(0, 8).toUpperCase() || 'PENDING'}
              </Text>
            </View>
          </View>

          <View style={[styles.metaChip, { backgroundColor: cardBg, borderColor: borderColor, borderWidth: THEME.border.width }]}>
            <View style={[styles.iconBox, { backgroundColor: subtleBgPrimary }]}>
              <Ionicons name="map" size={14} color={subtleTextPrimary} />
            </View>
            <View style={styles.metaLabelArea}>
              <Text style={[styles.metaTitle, { color: textColor, opacity: 0.5 }]}>ACTION ZONE</Text>
              <Text style={[styles.metaValue, { color: textColor }]} numberOfLines={1} ellipsizeMode="tail">
                {isFetchingMe 
                  ? 'Locating...' 
                  : displayData?.city 
                    ? `${displayData.city}, ${displayData?.country?.toUpperCase() || 'ID'}`
                    : 'Global Network'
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
    marginBottom: THEME.spacing.lg, 
    marginRight: THEME.shadow.offset, 
    width: '100%',
  },
  heroCard: {
    padding: THEME.spacing.md + 2, 
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  avatarContainer: {
    position: 'relative',
    width: 80,
    height: 80,
    marginRight: THEME.spacing.md,
  },
  avatarTouchable: {
    width: '100%',
    height: '100%',
    borderRadius: THEME.border.radius - 4,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  statusDotOuter: {
    position: 'absolute',
    bottom: -1,
    right: -1,
    width: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 12,
  },
  statusDotInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  avatarOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarBadge: {
    position: 'absolute',
    top: 4,
    alignSelf: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    zIndex: 11,
  },
  avatarBadgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 7,
    letterSpacing: 0.5,
  },
  infoContent: {
    flex: 1,
    justifyContent: 'center',
  },
  greetingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  heartIcon: {
    marginRight: 4,
  },
  greetingText: {
    fontFamily: THEME.font.regular, 
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  userName: {
    fontFamily: THEME.font.bold, 
    fontSize: 22,
    textTransform: 'uppercase', 
    letterSpacing: -0.5,
    lineHeight: 26,
  },
  userEmail: {
    fontFamily: THEME.font.mono, 
    fontSize: 11,
    marginBottom: THEME.spacing.sm - 2,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.sm - 2,
  },
  levelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: THEME.border.smallRadius - 4,
    gap: 4,
  },
  levelBadgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: THEME.border.smallRadius - 4,
  },
  roleDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 5,
  },
  roleBadgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
  },
  uploadSection: {
    marginTop: THEME.spacing.md,
    width: '100%',
  },
  uploadTextRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing.xs,
  },
  uploadText: {
    fontFamily: THEME.font.mono,
    fontSize: 11,
  },
  uploadPercent: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
  },
  uploadTrack: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  uploadFill: {
    height: '100%',
  },
  heroDivider: {
    height: 1, 
    marginVertical: THEME.spacing.md,
    opacity: 0.15, 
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
    padding: THEME.spacing.sm,
    borderRadius: THEME.border.smallRadius,
  },
  iconBox: {
    width: 32,
    height: 32,
    borderRadius: THEME.border.smallRadius - 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: THEME.spacing.sm - 2,
  },
  metaLabelArea: {
    flex: 1,
  },
  metaTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 8,
    letterSpacing: 0.5,
  },
  metaValue: {
    fontFamily: THEME.font.mono,
    fontSize: 11,
    marginTop: 1,
  },
});
