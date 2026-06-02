import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BentoCard } from '@/components/ui';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

interface ProfileHeaderProps {
  onSettingsPress: () => void;
}

export function ProfileHeader({ onSettingsPress }: ProfileHeaderProps) {
  // Extract global dynamic theme tokens for full color harmony
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const purpleColor = useThemeColor({}, 'info'); // Maps cleanly to PALETTE.purple

  return (
    <View style={styles.header}>
      {/* LEFT AREA: PAGE TITLE DIRECTORY */}
      <View style={styles.headerTitleWrap}>
        <Text style={[styles.sysTag, { color: purpleColor }]}>MY ACCOUNT</Text>
        <Text style={[styles.headerTitle, { color: textColor }]}>Profile</Text>
      </View>

      {/* RIGHT AREA: INTERACTIVE SETTINGS TRIGGER */}
      <BentoCard 
        bg={cardBg} 
        shadowBg={borderColor} // Fixed: Synced to use consistent solid border outline color
        radius={THEME.border.smallRadius} // Inherits small radius from token setup
        onPress={onSettingsPress} 
        style={[styles.settingsBtn, { borderColor: borderColor, borderWidth: THEME.border.width }]}
      >
        <Ionicons name="settings" size={16} color={textColor} />
      </BentoCard>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: THEME.spacing.md,
    // FIX: Mengurangi padding kanan dengan ketebalan shadow offset bawaan 
    // agar sisi terluar bayangan tombol presisi satu garis vertikal dengan bento di bawahnya
    paddingRight: THEME.spacing.md + THEME.shadow.offset, 
    paddingTop: THEME.spacing.sm,
    paddingBottom: THEME.spacing.md,
  },
  headerTitleWrap: {
    flex: 1,
  },
  sysTag: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    letterSpacing: 0.8,
    marginBottom: 2,
    textTransform: 'uppercase',
  },
  headerTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 24,
    letterSpacing: -0.5,
  },
  settingsBtn: {
    width: 38,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
