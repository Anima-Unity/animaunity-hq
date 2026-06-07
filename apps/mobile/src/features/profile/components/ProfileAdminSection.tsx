// features/profile/components/ProfileAdminSection.tsx
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { BentoCard } from '@/components/ui';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { ProfileDisplayData } from '../types';

interface ProfileAdminSectionProps {
  displayData: ProfileDisplayData;
}

export function ProfileAdminSection({ displayData }: ProfileAdminSectionProps) {
  // Sembunyikan bagian jika pengguna bukan administrator
  if (displayData?.role !== 'admin') return null;

  const router = useRouter();

  // ===== MASTER ADAPTIVE DESIGN TOKENS =====
  const textColor           = useThemeColor({}, 'text');
  const cardBg              = useThemeColor({}, 'card');
  const borderColor         = useThemeColor({}, 'border');
  
  const primaryColor        = useThemeColor({}, 'primary'); // Amber/Yellow untuk Shelters
  const purpleColor         = useThemeColor({}, 'info'); 
  const tealColor           = useThemeColor({}, 'secondary'); 
  const coralColor          = useThemeColor({}, 'accent'); 

  const subtleBgPrimary    = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgInfo       = useThemeColor({}, 'subtleBgInfo');
  const subtleBgSecondary  = useThemeColor({}, 'subtleBgSecondary');
  const subtleBgAccent     = useThemeColor({}, 'subtleBgAccent');
  
  const textSecondaryColor = useThemeColor({}, 'textSecondary');
  const dividerColor       = useThemeColor({}, 'divider');

  // [FIXED] Routing Engine langsung mengarah ke file fisik tujuan masing-masing
  const handleAdminNavigation = (targetPath: '/admin' | '/admin/manage-users' | '/admin/manage-vets' | '/admin/manage-shelters') => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push(targetPath);
  };

  return (
    <View style={styles.sectionWrap}>
      {/* SECTION HEADER WITH AUTHENTICATION BADGE */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>ADMIN OPERATIONS</Text>
        <View style={[styles.authTag, { backgroundColor: subtleBgAccent, borderColor: coralColor }]}>
          <Text style={[styles.authText, { color: coralColor }]}>ADMIN ACCESS</Text>
        </View>
      </View>

      {/* ADMIN CONTROL GROUP CARD */}
      <View style={styles.menuGroup}>
        <BentoCard 
          bg={cardBg} 
          shadowBg={borderColor} 
          radius={THEME.border.radius} 
          style={[styles.menuContainer, { borderColor: borderColor, borderWidth: THEME.border.width }]}
        >
          {/* MENU ITEM: SYSTEM DASHBOARD */}
          <Pressable 
            onPress={() => handleAdminNavigation('/admin')}
            style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
          >
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgAccent, borderColor: coralColor }]}>
              <Ionicons name="options-sharp" size={16} color={coralColor} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>System Dashboard</Text>
              <Text style={[styles.menuSub, { color: textSecondaryColor }]}>Platform health & live statistics</Text>
            </View>
            <Ionicons name="chevron-forward-sharp" size={14} color={textSecondaryColor} />
          </Pressable>
          
          <View style={[styles.menuDivider, { backgroundColor: dividerColor }]} />

          {/* MENU ITEM: MANAGE USERS */}
          <Pressable 
            onPress={() => handleAdminNavigation('/admin/manage-users')}
            style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
          >
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgInfo, borderColor: purpleColor }]}>
              <Ionicons name="people-sharp" size={16} color={purpleColor} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>Manage Users</Text>
              <Text style={[styles.menuSub, { color: textSecondaryColor }]}>Moderate accounts & rescue assignments</Text>
            </View>
            <Ionicons name="chevron-forward-sharp" size={14} color={textSecondaryColor} />
          </Pressable>
          
          <View style={[styles.menuDivider, { backgroundColor: dividerColor }]} />

          {/* MENU ITEM: VET APPROVALS WITH BADGE COUNTER */}
          <Pressable 
            onPress={() => handleAdminNavigation('/admin/manage-vets')}
            style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
          >
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgSecondary, borderColor: tealColor }]}>              
              <Ionicons name="medical-sharp" size={16} color={tealColor} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>Vet Approvals</Text>
              <Text style={[styles.menuSub, { color: textSecondaryColor }]}>Pending verification credentials</Text>
            </View>
            
            <View style={[styles.notifBadge, { backgroundColor: coralColor, borderColor: borderColor }]}>
              <Text style={[styles.notifText, { color: cardBg }]}>3</Text>
            </View>
            
            <Ionicons name="chevron-forward-sharp" size={14} color={textSecondaryColor} />
          </Pressable>

          <View style={[styles.menuDivider, { backgroundColor: dividerColor }]} />

          {/* MENU ITEM: MANAGE SHELTERS [FIXED ROUTE DIRECT TARGET] */}
          <Pressable 
            onPress={() => handleAdminNavigation('/admin/manage-shelters')}
            style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
          >
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgPrimary, borderColor: primaryColor }]}>              
              <Ionicons name="business-sharp" size={15} color={primaryColor} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>Manage Shelters</Text>
              <Text style={[styles.menuSub, { color: textSecondaryColor }]}>Control shelter capacities & verified spots</Text>
            </View>
            <Ionicons name="chevron-forward-sharp" size={14} color={textSecondaryColor} />
          </Pressable>
        </BentoCard>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionWrap: {
    marginRight: THEME.shadow.offset, 
    width: '100%',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing.sm,
    marginTop: THEME.spacing.md,
  },
  sectionTitle: {
    fontFamily: THEME.font.monoBold,
    fontSize: 10,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  authTag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderWidth: 1,
    borderRadius: 4,
  },
  authText: {
    fontFamily: THEME.font.bold,
    fontSize: 8,
    letterSpacing: 0.5,
  },
  menuGroup: {
    marginBottom: THEME.spacing.md,
  },
  menuContainer: {
    padding: 4,
  },
  menuItem: {
    flexDirection: 'row',    
    alignItems: 'center',
    padding: THEME.spacing.md - 2,
    gap: THEME.spacing.sm + 2,
    borderRadius: THEME.border.radius - 8,
  },
  menuItemPressed: {
    backgroundColor: 'rgba(156, 163, 175, 0.08)',
  },
  menuIconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuTextWrap: {
    flex: 1,
    gap: 1,
  },
  menuTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
    letterSpacing: -0.1,
  },
  menuSub: {
    fontFamily: THEME.font.mono,
    fontSize: 9,
    lineHeight: 12,
  },
  menuDivider: {
    height: 1,
    marginHorizontal: THEME.spacing.md,
  },
  notifBadge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.2,
    marginRight: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 8,
    lineHeight: 11,
  },
});
