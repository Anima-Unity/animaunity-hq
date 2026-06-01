import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BentoCard } from '@/components/ui';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';

interface ProfileSignOutButtonProps {
  onLogout: () => void;
}

export function ProfileSignOutButton({ onLogout }: ProfileSignOutButtonProps) {
  return (
    <View style={styles.dangerZoneWrap}>
      <BentoCard bg={PALETTE.paper} shadowBg={PALETTE.coral} radius={20} style={styles.dangerCard}>
        <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
          <Ionicons name="power" size={18} color={PALETTE.coral} />
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>
      </BentoCard>
    </View>
  );
}

const styles = StyleSheet.create({
  dangerZoneWrap: {
    marginBottom: 16,
  },
  dangerCard: {
    padding: 4,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    gap: 10,
  },
  logoutText: {
    fontFamily: THEME.font.bold,
    fontSize: 14,
    color: PALETTE.coral,
    letterSpacing: 1,
  },
});