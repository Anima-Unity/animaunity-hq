import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BentoCard } from '@/components/ui';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

interface ProfileActivitySectionProps {
  mfaEnabled: boolean;
  onMfaPress: () => void;
}

export function ProfileActivitySection({ mfaEnabled, onMfaPress }: ProfileActivitySectionProps) {
  // Extract automated, dynamic theme design tokens
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const secondaryColor = useThemeColor({}, 'secondary');
  const successColor = useThemeColor({}, 'success');
  const accentColor = useThemeColor({}, 'accent');

  // Subtle background & text states for modern minimal pop
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSecondary = useThemeColor({}, 'subtleBgSecondary');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');
  const subtleTextSuccess = useThemeColor({}, 'subtleTextSuccess');
  const subtleTextPrimary = useThemeColor({}, 'subtleTextPrimary');

  return (
    <View style={styles.sectionWrap}>
      {/* SECTION HEADER */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>MY ACTIVITY</Text>
      </View>

      {/* NAVIGATION MENU GROUP */}
      <View style={styles.menuGroup}>
        <BentoCard 
          bg={cardBg} 
          shadowBg={borderColor} 
          radius={THEME.border.radius} 
          style={[styles.menuContainer, { borderColor: borderColor, borderWidth: THEME.border.width }]}
        >
          {/* MENU ITEM: TWO-FACTOR AUTHENTICATION */}
          <Pressable 
            style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]} 
            onPress={onMfaPress}
          >
            <View style={[styles.menuIconBox, { backgroundColor: mfaEnabled ? subtleBgSuccess : subtleBgPrimary }]}>
              <Ionicons
                name={mfaEnabled ? 'shield-checkmark' : 'shield'}
                size={16}
                color={mfaEnabled ? successColor : subtleTextPrimary}
              />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>Two-Factor Authentication</Text>
              <Text style={[styles.menuSub, { color: mfaEnabled ? subtleTextSuccess : textColor, opacity: mfaEnabled ? 1 : 0.5 }]}>
                {mfaEnabled ? 'Protected — secure account vault active' : 'Unsecured — tap to activate safety layer'}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={14} color={textColor} style={styles.chevronIcon} />
          </Pressable>
          
          <View style={[styles.menuDivider, { backgroundColor: borderColor }]} />

          {/* MENU ITEM: MY APPOINTMENTS */}
          <Pressable style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}>
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgPrimary }]}>
              <Ionicons name="calendar" size={16} color={subtleTextPrimary} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>My Appointments</Text>
              <Text style={[styles.menuSub, { color: textColor }]}>Upcoming veterinary & rescue visits</Text>
            </View>
            <Ionicons name="chevron-forward" size={14} color={textColor} style={styles.chevronIcon} />
          </Pressable>
          
          <View style={[styles.menuDivider, { backgroundColor: borderColor }]} />

          {/* MENU ITEM: DONATION HISTORY */}
          <Pressable style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}>
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgAccent }]}>
              <Ionicons name="heart" size={16} color={accentColor} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>Donation History</Text>
              <Text style={[styles.menuSub, { color: textColor }]}>Your PawHelp compassion statement</Text>
            </View>
            <Ionicons name="chevron-forward" size={14} color={textColor} style={styles.chevronIcon} />
          </Pressable>
          
          <View style={[styles.menuDivider, { backgroundColor: borderColor }]} />

          {/* MENU ITEM: TERMS & PRIVACY */}
          <Pressable style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}>
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgSecondary }]}>
              <Ionicons name="document-text" size={16} color={secondaryColor} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>Terms & Privacy</Text>
              <Text style={[styles.menuSub, { color: textColor }]}>How we safeguard your rescue data</Text>
            </View>
            <Ionicons name="chevron-forward" size={14} color={textColor} style={styles.chevronIcon} />
          </Pressable>
        </BentoCard>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionWrap: {
    // Menyelaraskan sisa jarak kanan bento grid di atasnya agar rata dari hulu ke hilir
    marginRight: THEME.shadow.offset, 
    width: '100%',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing.sm,
    marginTop: THEME.spacing.sm,
  },
  sectionTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    opacity: 0.6,
  },
  menuGroup: {
    marginBottom: THEME.spacing.xl,
  },
  menuContainer: {
    padding: 6, // Memberikan padding dasar agar baris menu tidak menempel langsung ke border luar
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: THEME.spacing.md - 2,    
    gap: THEME.spacing.md - 2,
    borderRadius: THEME.border.radius - 8,
  },
  menuItemPressed: {
    opacity: 0.72,
    backgroundColor: 'rgba(156, 163, 175, 0.05)', // Memberikan efek kedalaman taktil saat ditekan
  },
  menuIconBox: {
    width: 34,
    height: 34,
    borderRadius: THEME.border.smallRadius - 4, // Mengurangi keramaian, no more black borders
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuTextWrap: {
    flex: 1,
  },
  menuTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
    letterSpacing: -0.1,
  },
  menuSub: {
    fontFamily: THEME.font.mono,
    fontSize: 10,
    marginTop: 1,
    opacity: 0.5,
  },
  menuDivider: {
    height: 1,
    marginHorizontal: THEME.spacing.md,
    opacity: 0.06, // Garis pembatas tipis elegan penanda list modern
  },
  chevronIcon: {
    opacity: 0.35, // Membuat ikon panah penunjuk bersifat sekunder, tidak berebut fokus visual
  },
});
