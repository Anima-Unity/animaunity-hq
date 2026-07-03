// features/profile/components/ProfileAdminSection.tsx
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';

import BentoCard from '@/components/ui/atoms/BentoCard'; // Menggunakan Clean Card adaptif kita
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { ProfileDisplayData } from '../types';

interface ProfileAdminSectionProps {
  displayData: ProfileDisplayData;
}

export function ProfileAdminSection({ displayData }: ProfileAdminSectionProps) {
  // 1. KUNCI PERBAIKAN: Deklarasikan semua hooks di level teratas (top-level) sebelum conditional return!
  const router = useRouter();

  // Master Adaptive Design Tokens (Light/Dark Mode Aware)
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  const accentColor         = useThemeColor({}, 'accent');       // Soft Red State
  const successColor        = useThemeColor({}, 'success');      // Calm Green
  const infoColor           = useThemeColor({}, 'info');         // Cool Blue

  // Background Subtle Pairs
  const subtleBgPrimary     = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgInfo        = useThemeColor({}, 'subtleBgInfo');
  const subtleBgSecondary   = useThemeColor({}, 'subtleBgSecondary');
  const subtleBgAccent      = useThemeColor({}, 'subtleBgAccent');

  // 2. Conditional return dipindahkan dengan aman di bawah deklarasi tumpukan hook
  if (displayData?.role !== 'admin') return null;

  const handleAdminNavigation = (targetPath: '/admin' | '/admin/manage-users' | '/admin/manage-vets' | '/admin/manage-shelters') => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push(targetPath);
  };

  return (
    <View style={styles.sectionWrap}>
      {/* ================= SECTION HEADER WITH AUTHENTICATION BADGE ================= */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleRow}>
          <Ionicons name="shield-half-outline" size={16} color={primaryTint} style={styles.headerIcon} />
          <Text style={[styles.sectionTitle, { color: textColor }]}>Administrative Controls</Text>
        </View>
        <View style={[styles.authTag, { backgroundColor: subtleBgAccent }]}>
          <Text style={[styles.authText, { color: accentColor }]}>Admin</Text>
        </View>
      </View>

      {/* ================= ADMIN CONTROL LIST GROUP CARD ================= */}
      <View style={styles.menuGroup}>
        <BentoCard 
          bg={cardBg} 
          borderColor={borderDefault}
          radius={THEME.border.radius} 
          noShadow={false} // Soft ambient shadow premium baru
          style={styles.menuContainer}
        >
          {/* MENU ITEM: SYSTEM DASHBOARD */}
          <Pressable 
            onPress={() => handleAdminNavigation('/admin')}
            style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
          >
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgAccent }]}>
              <Ionicons name="analytics-outline" size={16} color={accentColor} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>System Dashboard</Text>
              <Text style={[styles.menuSub, { color: textSecondaryColor }]}>Platform health and live system statistics</Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={14} color={textSecondaryColor} style={styles.chevronIcon} />
          </Pressable>
          
          <View style={[styles.menuDivider, { backgroundColor: borderDefault }]} />

          {/* MENU ITEM: MANAGE USERS */}
          <Pressable 
            onPress={() => handleAdminNavigation('/admin/manage-users')}
            style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
          >
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgInfo }]}>
              <Ionicons name="people-outline" size={16} color={infoColor} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>Manage Users</Text>
              <Text style={[styles.menuSub, { color: textSecondaryColor }]}>Moderate member accounts and assignments</Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={14} color={textSecondaryColor} style={styles.chevronIcon} />
          </Pressable>
          
          <View style={[styles.menuDivider, { backgroundColor: borderDefault }]} />

          {/* MENU ITEM: VET APPROVALS WITH BADGE COUNTER */}
          <Pressable 
            onPress={() => handleAdminNavigation('/admin/manage-vets')}
            style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
          >
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgSecondary }]}>              
              <Ionicons name="medical-outline" size={16} color={successColor} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>Vet Approvals</Text>
              <Text style={[styles.menuSub, { color: textSecondaryColor }]}>Review pending medical credentials</Text>
            </View>
            
            <View style={[styles.notifBadge, { backgroundColor: accentColor }]}>
              <Text style={styles.notifText}>3</Text>
            </View>
            
            <Ionicons name="chevron-forward-outline" size={14} color={textSecondaryColor} style={styles.chevronIcon} />
          </Pressable>

          <View style={[styles.menuDivider, { backgroundColor: borderDefault }]} />

          {/* MENU ITEM: MANAGE SHELTERS */}
          <Pressable 
            onPress={() => handleAdminNavigation('/admin/manage-shelters')}
            style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
          >
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgPrimary }]}>              
              <Ionicons name="business-outline" size={15} color={primaryTint} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>Manage Shelters</Text>
              <Text style={[styles.menuSub, { color: textSecondaryColor }]}>Control shelter capacities and verified spots</Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={14} color={textSecondaryColor} style={styles.chevronIcon} />
          </Pressable>
        </BentoCard>
      </View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - RE-DESIGNED FOR PREMIUM SOFT CLEAN MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  sectionWrap: {
    width: '100%',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: THEME.spacing.xs,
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
  authTag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 99, // Sudut melengkung kapsul bulat penuh premium
  },
  authText: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
    letterSpacing: -0.1,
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
  notifBadge: {
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    marginRight: 2,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  notifText: {
    fontFamily: THEME.font.bold, // Menyingkirkan tipe font mono pada angka badge
    fontSize: 9,
    color: '#FFFFFF',
  },
  chevronIcon: {
    opacity: 0.6,
  }
});
