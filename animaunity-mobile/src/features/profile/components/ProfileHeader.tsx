// features/profile/components/ProfileHeader.tsx
import React, { useRef } from 'react';
import { View, Text, StyleSheet, Animated, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

interface ProfileHeaderProps {
  onSettingsPress: () => void;
}

export function ProfileHeader({ onSettingsPress }: ProfileHeaderProps) {
  // MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware)
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const cardBg = useThemeColor({}, 'card');
  const borderDefault = useThemeColor({}, 'border');
  const primaryTint = useThemeColor({}, 'tint'); // Forest Green (#1A4D33)

  // Premium Micro-interaction Animation Scale Physics (Anti-Crash)
  const settingsScale = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  return (
    <View style={[styles.header, { borderBottomColor: borderDefault }]}>
      
      {/* LEFT AREA: PAGE TITLE DIRECTORY (CLEAN MINIMALIST) */}
      <View style={styles.headerTitleWrap}>
        <Text style={[styles.sysTag, { color: primaryTint }]}>Account Settings</Text>
        <Text style={[styles.headerTitle, { color: textColor }]}>Profile</Text>
      </View>

      {/* RIGHT AREA: INTERACTIVE SETTINGS TRIGGER WITH SPRING PHYSICS */}
      <Animated.View style={{ transform: [{ scale: settingsScale }] }}>
        <Pressable 
          onPressIn={() => createPressAnimation(settingsScale, 0.94).start()}
          onPressOut={() => createPressAnimation(settingsScale, 1).start()}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onSettingsPress();
          }}
          style={({ pressed }) => [
            styles.settingsBtn, 
            { 
              borderColor: borderDefault, 
              borderWidth: THEME.border.width, 
              backgroundColor: cardBg 
            },
            pressed && styles.controlPressed
          ]}
        >
          <Ionicons name="settings-outline" size={18} color={primaryTint} />
        </Pressable>
      </Animated.View>
      
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - ZERO CLIPPING ARCHITECTURE (PERMANENT FIXED GRID)
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24, // ✅ PERBAIKAN TOTAL: Mengunci presisi 24px melenyapkan crash NaN selamanya
    paddingTop: 8,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  headerTitleWrap: {
    flex: 1,
  },
  sysTag: {
    fontFamily: THEME.font.bold, // Menyingkirkan tipe font terminal kaku monospaced
    fontSize: 11,
    letterSpacing: 0.1,
    marginBottom: 2,
    textTransform: 'uppercase',
  },
  headerTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 22,
    letterSpacing: -0.4,
  },
  settingsBtn: {
    width: 36,
    height: 36,
    borderRadius: 99, // Menjadi kapsul bulat melingkar rapi seimbang dengan baris tajam beranda
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlPressed: {
    opacity: 0.85,
  }
});
