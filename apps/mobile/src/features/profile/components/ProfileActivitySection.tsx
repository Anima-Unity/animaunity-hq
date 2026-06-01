import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BentoCard } from '@/components/ui';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';

interface ProfileActivitySectionProps {
  mfaEnabled: boolean;
  onMfaPress: () => void;
}

export function ProfileActivitySection({ mfaEnabled, onMfaPress }: ProfileActivitySectionProps) {
  return (
    <>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>MY ACTIVITY</Text>
      </View>

      <View style={styles.menuGroup}>
        <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={20} style={styles.menuContainer}>
          <TouchableOpacity style={styles.menuItem} onPress={onMfaPress}>
            <View style={[styles.menuIconBox, { backgroundColor: mfaEnabled ? PALETTE.green : PALETTE.yellow }]}>
              <Ionicons
                name={mfaEnabled ? 'shield-checkmark' : 'shield-outline'}
                size={16}
                color={mfaEnabled ? '#FFFFFF' : PALETTE.ink}
              />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>Two-Factor Authentication</Text>
              <Text style={[styles.menuSub, { color: mfaEnabled ? PALETTE.green : PALETTE.gray }]}>
                {mfaEnabled ? 'Enabled — your account is protected' : 'Not enabled — tap to secure your account'}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
          </TouchableOpacity>
          <View style={styles.menuDivider} />
          <TouchableOpacity style={styles.menuItem}>
            <View style={[styles.menuIconBox, { backgroundColor: PALETTE.yellow }]}>
              <Ionicons name="calendar" size={16} color={PALETTE.ink} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>My Appointments</Text>
              <Text style={styles.menuSub}>Upcoming vet visits</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
          </TouchableOpacity>
          <View style={styles.menuDivider} />
          <TouchableOpacity style={styles.menuItem}><View style={[styles.menuIconBox, { backgroundColor: PALETTE.green }]}>
              <Ionicons name="heart" size={16} color="#FFFFFF" />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>Donation History</Text>
              <Text style={styles.menuSub}>Your PawHelp contributions</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
          </TouchableOpacity>
          <View style={styles.menuDivider} />
          <TouchableOpacity style={styles.menuItem}>
            <View style={[styles.menuIconBox, { backgroundColor: PALETTE.paper, borderWidth: 1, borderColor: PALETTE.ink }]}>
              <Ionicons name="document-text" size={16} color={PALETTE.ink} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>Terms & Privacy</Text>
              <Text style={styles.menuSub}>How we handle your data</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
          </TouchableOpacity>
        </BentoCard>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 8,
  },
  sectionTitle: {
    fontFamily: THEME.font.monoBold,
    fontSize: 11,
    color: PALETTE.ink,
    letterSpacing: 1,
  },
  menuGroup: {
    marginBottom: 24,
  },
  menuContainer: {
    padding: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,    gap: 12,
  },
  menuIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuTextWrap: {
    flex: 1,
  },
  menuTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
    color: PALETTE.ink,
    marginBottom: 2,
  },
  menuSub: {
    fontFamily: THEME.font.mono,
    fontSize: 10,
    color: PALETTE.gray,
  },
  menuDivider: {
    height: 1,
    backgroundColor: PALETTE.card,
    marginHorizontal: 12,
  },
});