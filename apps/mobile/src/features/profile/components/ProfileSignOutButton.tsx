import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BentoCard } from '@/components/ui';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

interface ProfileSignOutButtonProps {
  onLogout: () => void;
}

export function ProfileSignOutButton({ onLogout }: ProfileSignOutButtonProps) {
  // Extract adaptive dynamic system colors smoothly
  const textColor = useThemeColor({}, 'text');
  const paperBg = useThemeColor({}, 'background'); // Automatically resolves to PALETTE.paper (#FFF8F0)
  const borderColor = useThemeColor({}, 'border');
  const accentColor = useThemeColor({}, 'accent'); // Automatically resolves to PALETTE.coral (#EF476F)

  return (
    <View style={styles.dangerZoneWrap}>
      <BentoCard 
        bg={paperBg} 
        shadowBg={borderColor} // Fixed: Synced to use consistent solid outline color
        radius={THEME.border.radius} 
        style={[styles.dangerCard, { borderColor: borderColor, borderWidth: THEME.border.width }]}
      >
        <Pressable 
          style={({ pressed }) => [styles.logoutBtn, pressed && styles.logoutBtnPressed]} 
          onPress={onLogout}
        >
          <Ionicons name="power" size={16} color={accentColor} />
          <Text style={[styles.logoutText, { color: accentColor }]}>SIGN OUT</Text>
        </Pressable>
      </BentoCard>
    </View>
  );
}

const styles = StyleSheet.create({
  dangerZoneWrap: {
    // FIX: Mengunci keselarasan grid sisi kanan agar sejajar lurus dengan bento atasnya
    marginBottom: THEME.spacing.xl,
    marginRight: THEME.shadow.offset, 
    width: '100%',
  },
  dangerCard: {
    padding: 2,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: THEME.spacing.md,
    gap: THEME.spacing.sm + 2,
    borderRadius: THEME.border.radius - 4,
  },
  logoutBtnPressed: {
    opacity: 0.75,
    backgroundColor: 'rgba(239, 71, 111, 0.05)', // Memberikan rona koral tipis yang intuitif saat ditekan
  },
  logoutText: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
    letterSpacing: 0.5,
  },
});
