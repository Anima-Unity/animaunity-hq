// features/home/components/HeaderBar.tsx
import React, { useRef } from 'react';
import { View, Text, Image, StyleSheet, Animated, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';

interface HeaderBarProps {
  activeUser: { name?: string | null; role?: string | null } | null;
  avatarUri: string;
  notifVisible: boolean;
  unreadCount: number;
  onToggleNotif: () => void;
  onLayout: (y: number, height: number) => void;
}

export function HeaderBar({
  activeUser,
  avatarUri,
  notifVisible,
  unreadCount,
  onToggleNotif,
  onLayout,
}: HeaderBarProps) {
  // ===== MASTER ADAPTIVE DESIGN TOKENS =====
  const textColor           = useThemeColor({}, 'text');
  const cardBg              = useThemeColor({}, 'card');
  const borderColor         = useThemeColor({}, 'border');
  const primaryColor        = useThemeColor({}, 'primary');
  const accentColor         = useThemeColor({}, 'accent');
  const paperBg             = useThemeColor({}, 'background');
  
  const textSuccessColor    = useThemeColor({}, 'subtleTextSuccess');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');

  // Interactive State Theme Mapping
  const notifBtnBg          = notifVisible ? accentColor : cardBg;
  const notifIconColor      = notifVisible ? cardBg : borderColor;

  // Animation Scale for Interactive Press
  const notifScale = useRef(new Animated.Value(1)).current;

  const handleNotifPressIn = () => {
    Animated.spring(notifScale, {
      toValue: 0.9,
      tension: THEME.animation.spring.tension,
      friction: THEME.animation.spring.friction,
      useNativeDriver: true,
    }).start();
  };

  const handleNotifPressOut = () => {
    Animated.spring(notifScale, {
      toValue: 1,
      tension: THEME.animation.spring.tension,
      friction: THEME.animation.spring.friction,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View
      style={[styles.header, { borderBottomColor: borderColor }]}
      onLayout={(e) => {
        const { y, height } = e.nativeEvent.layout;
        onLayout(y, height);
      }}
    >
      {/* ===== LEFT: ASYMMETRIC USER PROFILE BLOCK ===== */}
      <View style={styles.headerProfile}>
        <View style={styles.avatarContainer}>
          <View style={[styles.avatarRotator, { transform: [{ rotate: '-3deg' }] }]}>
            <BentoCard bg={primaryColor} shadowBg={borderColor} radius={14} style={styles.avatarCardFix}>
              <View style={[styles.avatarFrame, { backgroundColor: cardBg, borderColor }]}>
                <Image source={{ uri: avatarUri }} style={styles.avatar} />
              </View>
            </BentoCard>
          </View>
        </View>
        
        <View style={styles.headerText}>
          <View style={[styles.sysTagWrapper, { backgroundColor: useThemeColor({}, 'subtleBgSuccess') }]}>
            <View style={[styles.liveDotCircle, { backgroundColor: textSuccessColor }]} />
            <Text style={[styles.sysTag, { color: textSuccessColor }]}>ANIMA UNITY · LIVE</Text>
          </View>

          <Text style={[styles.greeting, { color: textColor }]} numberOfLines={1} ellipsizeMode="tail">
            {activeUser?.name?.toUpperCase() || 'WELCOME BACK'}
          </Text>
          
          <View style={styles.badgeContainer}>
            <View style={[styles.levelBadge, { backgroundColor: borderColor }]}>
              <Text style={[styles.levelText, { color: primaryColor }]}>LVL.1</Text>
            </View>
            <View style={[styles.roleLabelArea, { backgroundColor: paperBg, borderColor }]}>
              <Text style={[styles.roleText, { color: textSecondaryColor }]}>
                {activeUser?.role === 'admin' ? 'SYSTEM_ADMIN' : 'FIELD_MEMBER'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* ===== RIGHT: INTERACTIVE NOTIFICATION HUB (FIXED LAYER STRIP) ===== */}
      <Animated.View style={[styles.notifBtnWrap, { transform: [{ scale: notifScale }] }]}>
        <Pressable 
          onPressIn={handleNotifPressIn}
          onPressOut={handleNotifPressOut}
          onPress={onToggleNotif}
          style={styles.notifTouchTarget}
        >
          {/* [FIXED] Menggunakan styles.notifCard Tanpa overflow: hidden agar badge mencuat keluar melewati batas garis hitam */}
          <BentoCard
            bg={notifBtnBg}
            shadowBg={borderColor}
            radius={16}
            style={[styles.notifCard, { borderColor, borderWidth: THEME.border.width }]}
          >
            <Ionicons name={notifVisible ? "close-sharp" : "notifications-outline"} size={22} color={notifIconColor} />
          </BentoCard>

          {/* [FIXED] Posisikan kontainer lencana angka absolut di luar hirarki BentoCard agar tidak terpotong radius top-right */}
          {unreadCount > 0 && !notifVisible && (
            <View 
              style={[
                styles.notifDot, 
                { backgroundColor: accentColor, borderColor: borderColor }
              ]} 
            >
              <Text style={[styles.dotText, { color: cardBg }]}>{unreadCount}</Text>
            </View>
          )}
        </Pressable>
      </Animated.View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - ZERO CLIPPING ARCHITECTURE
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: THEME.spacing.md,
    paddingTop: THEME.spacing.md,
    paddingBottom: THEME.spacing.md + 4,
    borderBottomWidth: 1, 
  },
  headerProfile: { 
    flexDirection: 'row', 
    alignItems: 'center',
    flex: 1,
    marginRight: THEME.spacing.sm,
  },
  avatarContainer: {
    width: 54,
    height: 54,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarRotator: {
    width: '100%',
    height: '100%',
  },
  avatarCardFix: {
    width: '100%',
    height: '100%',
    padding: 0,
    overflow: 'hidden', // Khusus avatar tetap dikunci untuk memotong ujung file kotak gambar
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarFrame: {
    width: '92%',
    height: '92%',
    borderRadius: 12,
    borderWidth: THEME.border.width,
    overflow: 'hidden',
  },
  notifBtnWrap: { 
    width: 50, 
    height: 50,
    position: 'relative', // Membuat jangkar absolut penampung di bawahnya terkunci
  },
  notifTouchTarget: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  notifCard: {
    width: '100%',
    height: '100%',
    padding: 0,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'visible', // [FIXED] Izinkan elemen anak menembus melampaui grid kartu
  },
  avatar: { 
    width: '100%', 
    height: '100%',
    resizeMode: 'cover',
  },
  headerText: { 
    marginLeft: THEME.spacing.md - 2,
    flex: 1,
    justifyContent: 'center',
  },
  sysTagWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 4,
  },
  liveDotCircle: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginRight: 4,
  },
  sysTag: {
    fontFamily: THEME.font.monoBold,
    fontSize: 8,
    letterSpacing: 0.6,
  },
  greeting: {
    fontFamily: THEME.font.bold,
    fontSize: 19,
    letterSpacing: -0.5,
    lineHeight: 23,
  },
  badgeContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginTop: THEME.spacing.xs + 2,
  },
  levelBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 6,
  },
  levelText: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 8,
  },
  roleLabelArea: {
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 4,
    borderWidth: 1.5,
  },
  roleText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 8,
    letterSpacing: 0.2,
  },
  notifDot: {
    position: 'absolute',
    top: -5, // [FIXED] Mencuat keluar di atas garis tepi luar
    right: -5, // [FIXED] Mencuat keluar di kanan garis tepi luar
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: THEME.border.width, // Bold 2px border hitam solid mengelilingi bulatan angka
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
    zIndex: 99, // Memaksa posisi berada di urutan pohon teratas agar tidak tertindih bayangan
  },
  dotText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 8,
    lineHeight: 11,
  },
});
