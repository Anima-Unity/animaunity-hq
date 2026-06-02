import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BentoCard } from '@/components/ui';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { ProfileDisplayData } from '../types';

interface ProfileAdminSectionProps {
  displayData: ProfileDisplayData;
}

export function ProfileAdminSection({ displayData }: ProfileAdminSectionProps) {
  // Gracefully hide the section if the user is not an administrator
  if (displayData?.role !== 'admin') return null;

  // Extract centralized corporate dynamic theme colors
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const purpleColor = useThemeColor({}, 'info'); // Map to info token (PALETTE.purple)
  const tealColor = useThemeColor({}, 'secondary'); // Map to secondary token (PALETTE.teal)
  const coralColor = useThemeColor({}, 'accent'); // Map to accent token (PALETTE.coral)

  // Fetch adaptive flat-tint elements from token system matrix
  const subtleBgInfo = useThemeColor({}, 'subtleBgInfo');
  const subtleBgSecondary = useThemeColor({}, 'subtleBgSecondary');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');

  return (
    <View style={styles.sectionWrap}>
      {/* SECTION HEADER WITH AUTHENTICATION BADGE */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>ADMIN PANEL</Text>
        <View style={[styles.authTag, { backgroundColor: subtleBgAccent }]}>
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
          <Pressable style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}>
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgAccent }]}>
              <Ionicons name="options" size={16} color={coralColor} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>System Dashboard</Text>
              <Text style={[styles.menuSub, { color: textColor }]}>Platform health & live statistics</Text>
            </View>
            <Ionicons name="chevron-forward" size={14} color={textColor} style={styles.chevronIcon} />
          </Pressable>
          
          <View style={[styles.menuDivider, { backgroundColor: borderColor }]} />

          {/* MENU ITEM: MANAGE USERS */}
          <Pressable style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}>
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgInfo }]}>
              <Ionicons name="people" size={16} color={purpleColor} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>Manage Users</Text>
              <Text style={[styles.menuSub, { color: textColor }]}>Moderate accounts & rescue assignments</Text>
            </View>
            <Ionicons name="chevron-forward" size={14} color={textColor} style={styles.chevronIcon} />
          </Pressable>
          
          <View style={[styles.menuDivider, { backgroundColor: borderColor }]} />

          {/* MENU ITEM: VET APPROVALS WITH BADGE COUNTER */}
          <Pressable style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}>
            <View style={[styles.menuIconBox, { backgroundColor: subtleBgSecondary }]}>              
              <Ionicons name="medical" size={16} color={tealColor} />
            </View>
            <View style={styles.menuTextWrap}>
              <Text style={[styles.menuTitle, { color: textColor }]}>Vet Approvals</Text>
              <Text style={[styles.menuSub, { color: textColor }]}>Pending verification credentials</Text>
            </View>
            
            {/* Elegant Modernized Notification Counter */}
            <View style={[styles.notifBadge, { backgroundColor: coralColor }]}>
              <Text style={styles.notifText}>3</Text>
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
    // Menghilangkan deviasi jarak kanan bento grid agar seimbang lurus secara merata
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
  authTag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: THEME.border.smallRadius / 2, // Menggunakan token kelengkungan mikro penanda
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
    padding: 6,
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
    backgroundColor: 'rgba(156, 163, 175, 0.05)',
  },
  menuIconBox: {
    width: 34,
    height: 34,
    borderRadius: THEME.border.smallRadius - 4,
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
    opacity: 0.06,
  },
  notifBadge: {
    borderRadius: THEME.border.pillRadius,
    paddingHorizontal: 7,
    paddingVertical: 2,
    marginRight: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: PALETTE.white,
  },
  chevronIcon: {
    opacity: 0.35,
  },
});
