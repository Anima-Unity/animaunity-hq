// features/home/components/HeaderBar.tsx
import React, { useRef } from 'react';
import { View, Text, Image, StyleSheet, Animated, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard'; 
import { useThemeColor } from '@/hooks/useThemeColor';
import { useNotificationStore } from '@/store/useNotificationStore'; // ✅ IMPORT ZUSTAND STORE

interface HeaderBarProps {
  activeUser: { name?: string | null; role?: string | null } | null;
  avatarUri: string;
  notifVisible: boolean;
  onToggleNotif: () => void;
  onLayout: (y: number, height: number) => void;
}

export function HeaderBar({
  activeUser,
  avatarUri,
  notifVisible,
  onToggleNotif,
  onLayout,
}: HeaderBarProps) {
  // 1. ZUSTAND STORE CONNECTION UNTUK UNREAD COUNT
  const unreadCount = useNotificationStore((state) => state.getUnreadCount());

  // 2. DEKLARASI SEMUA HOOKS DI LEVEL TERATAS (TOP-LEVEL HOOKS)
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  const accentColor         = useThemeColor({}, 'accent');       // Soft Red State
  const textSuccessColor    = useThemeColor({}, 'subtleTextSuccess');
  const subtleBgSuccess     = useThemeColor({}, 'subtleBgSuccess');

  // Interactive State Theme Mapping
  const notifBtnBg          = notifVisible ? accentColor : cardBg;
  const notifIconColor      = notifVisible ? cardBg : primaryTint;

  // Animation Scale Physics
  const notifScale = useRef(new Animated.Value(1)).current;

  const handleNotifPressIn = () => {
    Animated.spring(notifScale, {
      toValue: 0.92,
      tension: 140,
      friction: 14,
      useNativeDriver: true,
    }).start();
  };

  const handleNotifPressOut = () => {
    Animated.spring(notifScale, {
      toValue: 1,
      tension: 140,
      friction: 14,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View
      style={[styles.header, { borderBottomColor: borderDefault }]}
      onLayout={(e) => {
        const { y, height } = e.nativeEvent.layout;
        onLayout(y, height);
      }}
    >
      {/* ===== LEFT: CLEAN USER PROFILE INFRASTRUCTURE ===== */}
      <View style={styles.headerProfile}>
        <View style={styles.avatarContainer}>
          <BentoCard 
            bg={cardBg} 
            borderColor={borderDefault} 
            radius={14} 
            noShadow={false}
            style={styles.avatarCardFix}
          >
            <Image source={{ uri: avatarUri }} style={styles.avatar} />
          </BentoCard>
        </View>
        
        <View style={styles.headerText}>
          <View style={[styles.sysTagWrapper, { backgroundColor: subtleBgSuccess }]}>
            <View style={[styles.liveDotCircle, { backgroundColor: textSuccessColor }]} />
            <Text style={[styles.sysTag, { color: textSuccessColor }]}>System Active</Text>
          </View>

          <Text style={[styles.greeting, { color: textColor }]} numberOfLines={1} ellipsizeMode="tail">
            {activeUser?.name || 'Welcome Back'}
          </Text>
          
          <View style={styles.badgeContainer}>
            <View style={[styles.levelBadge, { backgroundColor: borderDefault }]}>
              <Text style={[styles.levelText, { color: primaryTint }]}>LVL.1</Text>
            </View>
            <View style={[styles.roleLabelArea, { backgroundColor: borderDefault + '30' }]}>
              <Text style={[styles.roleText, { color: textSecondaryColor }]}>
                {activeUser?.role === 'admin' ? 'Admin' : 'Rescue Team'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* ===== RIGHT: INTERACTIVE NOTIFICATION HUB ===== */}
      <Animated.View style={[styles.notifBtnWrap, { transform: [{ scale: notifScale }] }]}>
        <Pressable 
          onPressIn={handleNotifPressIn}
          onPressOut={handleNotifPressOut}
          onPress={onToggleNotif}
          style={styles.notifTouchTarget}
        >
          <BentoCard
            bg={notifBtnBg}
            borderColor={notifVisible ? 'transparent' : borderDefault}
            radius={14}
            noShadow={notifVisible}
            style={styles.notifCard}
          >
            <Ionicons name={notifVisible ? "close" : "notifications-outline"} size={20} color={notifIconColor} />
          </BentoCard>

          {/* Lencana Angka Notifikasi Terhubung ke Zustand */}
          {unreadCount > 0 && !notifVisible && (
            <View style={[styles.notifDot, { backgroundColor: accentColor, borderColor: cardBg }]}>
              <Text style={[styles.dotText, { color: '#FFFFFF' }]}>
                {unreadCount > 99 ? '99+' : unreadCount}
              </Text>
            </View>
          )}
        </Pressable>
      </Animated.View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES 
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 16,
    borderBottomWidth: 1, 
  },
  headerProfile: { 
    flexDirection: 'row', 
    alignItems: 'center',
    flex: 1,
    marginRight: THEME.spacing.sm,
  },
  avatarContainer: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarCardFix: {
    width: '100%',
    height: '100%',
    overflow: 'hidden', 
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: { 
    width: '100%', 
    height: '100%',
    resizeMode: 'cover',
  },
  headerText: { 
    marginLeft: 12,
    flex: 1,
    justifyContent: 'center',
  },
  sysTagWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 99,
    marginBottom: 4,
  },
  liveDotCircle: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    marginRight: 4,
  },
  sysTag: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
    letterSpacing: -0.1,
  },
  greeting: {
    fontFamily: THEME.font.bold,
    fontSize: 18,
    letterSpacing: -0.3,
    lineHeight: 22,
  },
  badgeContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginTop: 6,
  },
  levelBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 99,
    marginRight: 6,
  },
  levelText: { 
    fontFamily: THEME.font.bold,
    fontSize: 8,
  },
  roleLabelArea: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 99,
  },
  roleText: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
    letterSpacing: -0.1,
  },
  notifBtnWrap: { 
    width: 42, 
    height: 42,
    position: 'relative', 
  },
  notifTouchTarget: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  notifCard: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifDot: {
    position: 'absolute',
    top: -3, 
    right: -3, 
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
    zIndex: 99, 
  },
  dotText: {
    fontFamily: THEME.font.bold,
    fontSize: 8,
    lineHeight: 11,
  },
});
