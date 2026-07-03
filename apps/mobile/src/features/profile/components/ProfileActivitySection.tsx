// features/profile/components/ProfileActivitySection.tsx
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BentoCard from '@/components/ui/atoms/BentoCard'; // Menggunakan Clean Card adaptif kita
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

interface ProfileActivitySectionProps {
  mfaEnabled: boolean;
  onMfaPress: () => void;
}

export function ProfileActivitySection({ mfaEnabled, onMfaPress }: ProfileActivitySectionProps) {
  // ===== MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware) =====
  const textColor           = useThemeColor({}, 'text');
  const textSecondary       = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  const successColor        = useThemeColor({}, 'success');      // Calm Green
  const accentColor         = useThemeColor({}, 'accent');       // Soft Red State

  // Background Subtle Pairs
  const subtleBgSuccess     = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgPrimary     = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSecondary   = useThemeColor({}, 'subtleBgSecondary');
  const subtleBgAccent      = useThemeColor({}, 'subtleBgAccent');

  return (
    <View style={styles.sectionWrap}>
      {/* ================= SECTION HEADER ================= */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleRow}>
          <Ionicons name="options-outline" size={16} color={primaryTint} style={styles.headerIcon} />
          <Text style={[styles.sectionTitle, { color: textColor }]}>Activity & Security</Text>
        </View>
      </View>

      {/* ================= NAVIGATION MENU LIST GROUP ================= */}
      <View style={styles.menuGroup}>
        <BentoCard 
          bg={cardBg} 
          borderColor={borderDefault}
          radius={THEME.border.radius} 
          noShadow={false} // Soft ambient shadow premium baru
          style={styles.menuContainer}
        >
          {/* MENU ITEM: TWO-FACTOR AUTHENTICATION */}
          <Pressable 
            style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]} 
            onPress={onMfaPress}
          >
            <View style={[styles.menuIconBox, { backgroundColor: mfaEnabled ? subtleBgSuccess : subtleBgPrimary }]}>
              <Ionicons
                name={mfaEnabled ? 'shield-checkmark-outline' : 'shield-outline'}
                size={16}
                color={mfaEnabled ? successColor : primaryTint}
              />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>Two-Factor Authentication</Text>
              <Text style={[styles.menuSub, { color: mfaEnabled ? successColor : textSecondary }]}>
                {mfaEnabled ? 'Secure • Two-factor authentication active' : 'Tap to enable security layer'}
              </Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={14} color={textSecondary} style={styles.chevronIcon} />
          </Pressable>
          
          <View style={[styles.menuDivider, { backgroundColor: borderDefault }]} />

          {/* MENU ITEM: MY APPOINTMENTS */}
          <Pressable style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}>
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgPrimary }]}>
              <Ionicons name="calendar-outline" size={16} color={primaryTint} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>Appointments</Text>
              <Text style={[styles.menuSub, { color: textSecondary }]}>Upcoming vet and rescue visits</Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={14} color={textSecondary} style={styles.chevronIcon} />
          </Pressable>
          
          <View style={[styles.menuDivider, { backgroundColor: borderDefault }]} />

          {/* MENU ITEM: DONATION HISTORY */}
          <Pressable style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}>
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgAccent }]}>
              <Ionicons name="heart-outline" size={16} color={accentColor} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>Donations</Text>
              <Text style={[styles.menuSub, { color: textSecondary }]}>View your history and contributions</Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={14} color={textSecondary} style={styles.chevronIcon} />
          </Pressable>
          
          <View style={[styles.menuDivider, { backgroundColor: borderDefault }]} />

          {/* MENU ITEM: TERMS & PRIVACY */}
          <Pressable style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}>
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgSecondary }]}>
              <Ionicons name="document-text-outline" size={16} color={primaryTint} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>Terms & Privacy</Text>
              <Text style={[styles.menuSub, { color: textSecondary }]}>View our terms and privacy policy</Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={14} color={textSecondary} style={styles.chevronIcon} />
          </Pressable>
        </BentoCard>
      </View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - RE-DESIGNED FOR PREMIUM SOFT MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  sectionWrap: {
    width: '100%',
  },
  sectionHeader: {
    marginBottom: 12,
    marginTop: THEME.spacing.xs,
    flexDirection: 'row',
    paddingHorizontal: 2,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    marginRight: 6,
  },
  sectionTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 16,
    letterSpacing: -0.3,
  },
  menuGroup: {
    marginBottom: 4,
  },
  menuContainer: {
    padding: 6, 
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,    
    gap: 12,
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
    gap: 2,
  },
  menuTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 14,
    letterSpacing: -0.1,
  },
  menuSub: {
    fontFamily: THEME.font.regular, // Menyingkirkan tipe font terminal monospaced kaku yang melelahkan mata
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
