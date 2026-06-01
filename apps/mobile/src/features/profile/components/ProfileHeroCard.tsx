import React from 'react';
import { View, Text, Image, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BentoCard } from '@/components/ui';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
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

  return (
    <View style={styles.heroWrap}>
      <BentoCard bg={PALETTE.ink} shadowBg={PALETTE.teal} radius={24} style={styles.heroCard}>
        <View style={styles.heroTop}>
          <TouchableOpacity
            style={styles.avatarTouchable}
            onPress={onAvatarPress}
            activeOpacity={0.8}
            disabled={avatarUploading}
          >
            <View style={styles.avatarWrap}>
              <Image source={{ uri: avatarUri }} style={styles.avatar} onError={() => {}} />
              <View style={[styles.statusDot, { backgroundColor: PALETTE.green }]} />
            </View>

            <View style={styles.avatarOverlay}>
              {avatarUploading ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : (
                <Ionicons name="camera" size={14} color="#FFFFFF" />
              )}
            </View>

            <View style={[styles.avatarBadge, { backgroundColor: hasRealAvatar ? PALETTE.green : PALETTE.purple }]}>
              <Text style={styles.avatarBadgeText}>{hasRealAvatar ? 'PHOTO' : 'AUTO'}</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.heroInfo}>
            <Text style={styles.userName}>{displayData?.name?.toUpperCase() || 'No Name Yet'}</Text>
            <Text style={styles.userRole}>{displayData?.email || 'No email on record'}</Text>
            <View style={styles.badgeRow}>
              <View style={[styles.microBadge, { backgroundColor: PALETTE.purple }]}>
                <Text style={styles.microBadgeText}>LVL.1</Text>
              </View>
              <View style={[styles.microBadge, { backgroundColor: displayData?.role === 'admin' ? PALETTE.yellow : PALETTE.teal }]}>
                <Text style={[styles.microBadgeText, { color: displayData?.role === 'admin' ? PALETTE.ink : '#FFFFFF' }]}>
                  {displayData?.role?.toUpperCase() || 'MEMBER'}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {avatarUploading && (
          <View style={styles.uploadProgressBar}>
            <View style={styles.uploadProgressFill} />
            <Text style={styles.uploadProgressText}>Uploading photo...</Text>
          </View>
        )}

        <View style={styles.heroDivider} />

        <View style={styles.heroMeta}>
          <View style={styles.metaCol}>
            <Ionicons name="finger-print" size={12} color={PALETTE.teal} />
            <Text style={styles.metaText}>
              ID: {displayData?.id?.substring(0, 8).toUpperCase() || 'N/A'}
            </Text>
          </View>
          <View style={styles.metaCol}>
            <Ionicons name="location-sharp" size={12} color={PALETTE.coral} />
            <Text style={styles.metaText}>
              {isFetchingMe 
                ? 'Loading location...' 
                : `${displayData?.city || 'City not set'}, ${displayData?.country?.toUpperCase() || 'ID'}`
              }
            </Text>
          </View>
        </View>
      </BentoCard>
    </View>
  );
}

const styles = StyleSheet.create({
  heroWrap: {
    marginBottom: 24,
  },
  heroCard: {
    padding: 20,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarTouchable: {
    position: 'relative',
    marginRight: 16,
  },
  avatarWrap: {
    width: 64,
    height: 64,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    backgroundColor: PALETTE.card,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  statusDot: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: PALETTE.ink,
  },
  avatarOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 24,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
  },
  avatarBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  avatarBadgeText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 8,
    color: '#FFFFFF',
  },
  heroInfo: {
    flex: 1,
  },
  userName: {
    fontFamily: THEME.font.bold,
    fontSize: 18,
    color: '#FFFFFF',
    letterSpacing: -0.3,
    marginBottom: 4,
  },
  userRole: {
    fontFamily: THEME.font.mono,
    fontSize: 10,
    color: PALETTE.gray,
    marginBottom: 8,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 6,
  },
  microBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  microBadgeText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  uploadProgressBar: {
    marginTop: 12,
    height: 24,
    backgroundColor: PALETTE.card,
    borderRadius: 8,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadProgressFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: '60%',
    backgroundColor: PALETTE.teal,
    opacity: 0.4,
  },
  uploadProgressText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  heroDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginVertical: 16,
  },
  heroMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metaCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 10,
    color: PALETTE.gray,
  },
});