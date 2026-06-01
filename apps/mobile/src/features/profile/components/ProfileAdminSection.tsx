import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BentoCard } from '@/components/ui';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { ProfileDisplayData } from '../types';

interface ProfileAdminSectionProps {
  displayData: ProfileDisplayData;
}

export function ProfileAdminSection({ displayData }: ProfileAdminSectionProps) {
  if (displayData?.role !== 'admin') return null;

  return (
    <>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>ADMIN PANEL</Text>
        <View style={[styles.authTag, { backgroundColor: PALETTE.coral }]}>
          <Text style={styles.authText}>ADMIN ACCESS</Text>
        </View>
      </View>

      <View style={styles.menuGroup}>
        <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={20} style={styles.menuContainer}>
          <TouchableOpacity style={styles.menuItem}>
            <View style={[styles.menuIconBox, { backgroundColor: PALETTE.ink }]}>
              <Ionicons name="shield" size={16} color="#FFFFFF" />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>System Dashboard</Text>
              <Text style={styles.menuSub}>Overview & platform stats</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
          </TouchableOpacity>
          <View style={styles.menuDivider} />
          <TouchableOpacity style={styles.menuItem}>
            <View style={[styles.menuIconBox, { backgroundColor: PALETTE.purple }]}>
              <Ionicons name="people" size={16} color="#FFFFFF" />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>Manage Users</Text>
              <Text style={styles.menuSub}>View and manage all members</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={PALETTE.ink} />
          </TouchableOpacity>
          <View style={styles.menuDivider} />
          <TouchableOpacity style={styles.menuItem}>
            <View style={[styles.menuIconBox, { backgroundColor: PALETTE.teal }]}>              <Ionicons name="medical" size={16} color="#FFFFFF" />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={styles.menuTitle}>Vet Approvals</Text>
              <Text style={styles.menuSub}>Pending verification requests</Text>
            </View>
            <View style={styles.notifBadge}>
              <Text style={styles.notifText}>3</Text>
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
  authTag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  authText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  menuGroup: {
    marginBottom: 24,
  },
  menuContainer: {
    padding: 4,
  },
  menuItem: {
    flexDirection: 'row',    alignItems: 'center',
    padding: 12,
    gap: 12,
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
  notifBadge: {
    backgroundColor: PALETTE.coral,
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginRight: 4,
  },
  notifText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 10,
    color: '#FFFFFF',
  },
});