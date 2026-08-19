// apps/mobile/src/app/profile/settings/index.tsx atau lokasi file SettingsScreen Anda
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Switch,
  Animated,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, Href } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard'; // Menggunakan Clean Card adaptif kita
import { useThemeColor } from '@/hooks/useThemeColor';

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  
  // ===== MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware) =====
  const appBackground      = useThemeColor({}, 'background');
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  const accentColor         = useThemeColor({}, 'accent');       // Soft Red State
  const successColor        = useThemeColor({}, 'success');      // Calm Green
  const infoColor           = useThemeColor({}, 'info');         // Cool Blue

  // Background Subtle Pastel Containers
  const subtleBgPrimary     = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgAccent      = useThemeColor({}, 'subtleBgAccent');
  const subtleBgSecondary   = useThemeColor({}, 'subtleBgSecondary');
  const subtleBgInfo        = useThemeColor({}, 'subtleBgInfo');
  const subtleBgSuccess     = useThemeColor({}, 'subtleBgSuccess');

  const [notifEnabled, setNotifEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  // Micro-interaction Animation Scale Physics (Anti-Crash)
  const backScale = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
      
      {/* ================= HEADER SECTION (CLEAN MINIMALIST) ================= */}
      <View style={[styles.header, { borderBottomColor: borderDefault }]}>
        <Animated.View style={{ transform: [{ scale: backScale }] }}>
          <Pressable 
            onPressIn={() => createPressAnimation(backScale, 0.92).start()}
            onPressOut={() => createPressAnimation(backScale, 1).start()}
            onPress={() => router.back()} 
            style={styles.backBtn}
            hitSlop={12}
          >
            <Ionicons name="arrow-back" size={24} color={textColor} />
          </Pressable>
        </Animated.View>
        
        <View style={styles.headerTitleWrap}>
          <Text style={[styles.sysTag, { color: primaryTint }]}>Account Settings</Text>
          <Text style={[styles.headerTitle, { color: textColor }]}>Settings</Text>
        </View>
      </View>

      {/* ================= SCROLLABLE CONTROL BLOCK ================= */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* --- SECTION: PROFILE --- */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Profile Settings</Text>
        </View>
        <BentoCard bg={cardBg} borderColor={borderDefault} radius={THEME.border.radius} noShadow={false} style={styles.menuContainer}>
          <Pressable 
            style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]} 
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push('/profile/settings/edit' as Href);
            }}
          >
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgPrimary }]}>
              <Ionicons name="document-text-outline" size={16} color={primaryTint} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>Edit Profile</Text>
              <Text style={[styles.menuSub, { color: textSecondaryColor }]}>Update your name, bio, and contact info</Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={16} color={textSecondaryColor} style={styles.chevronIcon} />
          </Pressable>
        </BentoCard>

        {/* --- SECTION: APPEARANCE --- */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Appearance</Text>
        </View>
        <BentoCard bg={cardBg} borderColor={borderDefault} radius={THEME.border.radius} noShadow={false} style={styles.menuContainer}>
          <View style={styles.menuItem}>
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgSecondary }]}>
              <Ionicons name="moon-outline" size={16} color={textColor} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>Dark Mode</Text>
              <Text style={[styles.menuSub, { color: textSecondaryColor }]}>Switch to a darker color theme</Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={(val) => { setDarkMode(val); Haptics.selectionAsync(); }}
              trackColor={{ false: borderDefault, true: primaryTint }}
              thumbColor="#FFFFFF"
            />
          </View>
          
          <View style={[styles.menuDivider, { backgroundColor: borderDefault }]} />
          
          <Pressable
            style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
            onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
          >
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgPrimary }]}>
              <Ionicons name="text-outline" size={16} color={primaryTint} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>Text Size</Text>
              <Text style={[styles.menuSub, { color: textSecondaryColor }]}>Currently: Standard (M)</Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={16} color={textSecondaryColor} style={styles.chevronIcon} />
          </Pressable>
        </BentoCard>

        {/* --- SECTION: NOTIFICATIONS --- */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Notifications</Text>
        </View>
        <BentoCard bg={cardBg} borderColor={borderDefault} radius={THEME.border.radius} noShadow={false} style={styles.menuContainer}>
          <View style={styles.menuItem}>
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgInfo }]}>
              <Ionicons name="notifications-outline" size={16} color={infoColor} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>Push Notifications</Text>
              <Text style={[styles.menuSub, { color: textSecondaryColor }]}>Rescue alerts, adoptions and vet updates</Text>
            </View>
            <Switch
              value={notifEnabled}
              onValueChange={(val) => { setNotifEnabled(val); Haptics.selectionAsync(); }}
              trackColor={{ false: borderDefault, true: successColor }}
              thumbColor="#FFFFFF"
            />
          </View>
          
          <View style={[styles.menuDivider, { backgroundColor: borderDefault }]} />
          
          <Pressable
            style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
            onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
          >
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgSuccess }]}>
              <Ionicons name="mail-outline" size={16} color={successColor} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>Weekly Email Digest</Text>
              <Text style={[styles.menuSub, { color: textSecondaryColor }]}>A summary of your activity and impact</Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={16} color={textSecondaryColor} style={styles.chevronIcon} />
          </Pressable>
        </BentoCard>

        {/* --- SECTION: SECURITY --- */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Security</Text>
        </View>
        <BentoCard bg={cardBg} borderColor={borderDefault} radius={THEME.border.radius} noShadow={false} style={styles.menuContainer}>
          <Pressable
            style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push('/profile/settings/change-password' as Href);
            }}
          >
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgAccent }]}>
              <Ionicons name="key-outline" size={16} color={accentColor} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>Change Password</Text>
              <Text style={[styles.menuSub, { color: textSecondaryColor }]}>Keep your account safe and up to date</Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={16} color={textSecondaryColor} style={styles.chevronIcon} />
          </Pressable>
        </BentoCard>

        {/* --- SECTION: DANGER ZONE (SAFEGUARDED LOOK) --- */}
        <View style={[styles.sectionHeader, { marginTop: 24 }]}>
          <Text style={[styles.sectionTitle, { color: accentColor }]}>Danger Zone</Text>
        </View>
        <BentoCard bg={cardBg} borderColor={accentColor + '30'} radius={THEME.border.radius} noShadow={false} style={styles.menuContainer}>
          <Pressable
            style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
            onPress={() => {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
              router.push('/profile/settings/danger-zone' as Href);
            }}
          >
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgAccent }]}>
              <Ionicons name="trash-outline" size={16} color={accentColor} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: accentColor }]}>Delete Account</Text>
              <Text style={[styles.menuSub, { color: textSecondaryColor }]}>Permanently remove your profile and data</Text>
            </View>
          </Pressable>
        </BentoCard>

        <View style={{ height: insets.bottom + 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - RE-DESIGNED FOR PREMIUM SOFT CLEAN MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
  },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 24, // Diselaraskan ke acuan grid horizontal utama
    paddingTop: 8, 
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  backBtn: { 
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginRight: 6,
  },
  headerTitleWrap: { 
    flex: 1,
  },
  sysTag: { 
    fontFamily: THEME.font.bold, 
    fontSize: 11, 
    letterSpacing: -0.1, 
    marginBottom: 2,
    textTransform: 'uppercase',
  },
  headerTitle: { 
    fontFamily: THEME.font.bold, 
    fontSize: 22, 
    letterSpacing: -0.4,
  },
  scrollContent: { 
    paddingHorizontal: 24, // Selaras lurus sempurna hulu ke hilir aplikasi Anda
    paddingTop: 16,
  },
  sectionHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 10, 
    marginTop: 14,
    paddingHorizontal: 2,
  },
  sectionTitle: { 
    fontFamily: THEME.font.bold, 
    fontSize: 15, 
    letterSpacing: -0.2,
  },
  menuContainer: { 
    padding: 6, 
    marginBottom: 10, 
  },
  menuItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 14,
  },
  menuItemPressed: {
    backgroundColor: 'rgba(156, 163, 175, 0.08)',
  },
  menuIconBox: { 
    width: 34, 
    height: 34, 
    borderRadius: 10, 
    justifyContent: 'center', 
    alignItems: 'center',
  },
  menuTextWrap: { 
    flex: 1, 
    marginLeft: 12,
    gap: 1,
  },
  menuTitle: { 
    fontFamily: THEME.font.bold, 
    fontSize: 14, 
    letterSpacing: -0.1,
  },
  menuSub: { 
    fontFamily: THEME.font.regular, 
    fontSize: 12,
  },
  menuDivider: { 
    height: 1, 
    marginHorizontal: 14,
    opacity: 0.4,
  },
  chevronIcon: {
    opacity: 0.6,
  },
});
