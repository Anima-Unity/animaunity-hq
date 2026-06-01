import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BentoCard } from '@/components/ui';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';

interface ProfileHeaderProps {
  onSettingsPress: () => void;
}

export function ProfileHeader({ onSettingsPress }: ProfileHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.headerTitleWrap}>
        <Text style={styles.sysTag}>MY ACCOUNT</Text>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>
      <BentoCard 
        bg={PALETTE.card} 
        shadowBg={PALETTE.coral} 
        radius={12} 
        onPress={onSettingsPress} 
        style={styles.settingsBtn}
      >
        <Ionicons name="settings-sharp" size={16} color={PALETTE.ink} />
      </BentoCard>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
  },
  headerTitleWrap: {
    flex: 1,
  },
  sysTag: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: PALETTE.purple,
    letterSpacing: 1,
    marginBottom: 2,
  },
  headerTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 24,
    color: PALETTE.ink,
    letterSpacing: -0.5,
  },
  settingsBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
});