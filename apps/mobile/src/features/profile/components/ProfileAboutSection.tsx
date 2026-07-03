// features/profile/components/ProfileAboutSection.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BentoCard } from '@/components/ui';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { ProfileDisplayData } from '../types';

interface ProfileAboutSectionProps {
  displayData: ProfileDisplayData;
}

export function ProfileAboutSection({ displayData }: ProfileAboutSectionProps) {
  // ===== MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware) =====
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  const paperBg             = useThemeColor({}, 'background');

  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  const successColor        = useThemeColor({}, 'success');      // Calm Green
  const accentColor         = useThemeColor({}, 'accent');       // Soft Red State

  // Background & Typography Subtle Pairs
  const subtleBgSuccess     = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgAccent      = useThemeColor({}, 'subtleBgAccent');
  const subtleTextSuccess   = useThemeColor({}, 'subtleTextSuccess');
  const subtleTextAccent    = useThemeColor({}, 'subtleTextAccent');

  // ===== COMPASSIONATE STATUS PAIRING ENGINE =====
  const statusBadgeConfig = displayData?.email_verified_at
    ? { bg: subtleBgSuccess, dot: successColor, text: subtleTextSuccess, label: 'Verified Account' }
    : { bg: subtleBgAccent, dot: accentColor, text: subtleTextAccent, label: 'Pending Verification' };

  // Clean, descriptive metadata array matching premium standards
  const profileMetadata = [
    { label: 'Phone', value: displayData?.phone || 'Not added' },
    { label: 'Gender', value: displayData?.gender || 'Not added' },
    { label: 'Birthday', value: displayData?.date_of_birth || 'Not added' },
    { label: 'Member Since', value: displayData?.created_at ? displayData.created_at.split('T')[0] : '—' }
  ];

  return (
    <View style={styles.sectionWrap}>
      {/* ================= SECTION HEADER (CLEAN MINIMALIST) ================= */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleRow}>
          <Ionicons name="person-circle-outline" size={18} color={primaryTint} style={styles.headerIcon} />
          <Text style={[styles.sectionTitle, { color: textColor }]}>Profile Details</Text>
        </View>
      </View>

      {/* ================= MONOLITHIC CARD PROFILE CONTENT ================= */}
      <BentoCard 
        bg={cardBg} 
        borderColor={borderDefault} 
        radius={THEME.border.radius} 
        noShadow={false} // Soft ambient shadow system
        style={styles.dossierCard}
      >
        {/* BIO SECTION - PREVIEW INTEGRATION */}
        <View style={styles.bioWrapper}>
          <Text style={[styles.dossierLabel, { color: textColor }]}>Bio</Text>
          <View style={[styles.bioBlock, { backgroundColor: paperBg, borderColor: borderDefault }]}>
            <Text style={[styles.dossierBioText, { color: textSecondaryColor }]}>
              {displayData?.bio 
                ? `"${displayData.bio}"` 
                : 'No bio shared yet. Tell the community about your mission and passion for animals.'}
            </Text>
          </View>
        </View>
        
        <View style={[styles.dossierDivider, { backgroundColor: borderDefault, opacity: 0.4 }]} />

        {/* METADATA GRID - CLEAN GRID CELLS */}
        <View style={styles.gridContainer}>
          {profileMetadata.map((item, index) => (
            <View key={index} style={[styles.gridItem, { backgroundColor: paperBg, borderColor: borderDefault }]}>
              <Text style={[styles.cellLabel, { color: textSecondaryColor }]}>{item.label}</Text>
              <Text style={[styles.dossierValue, { color: textColor }]} numberOfLines={1} ellipsizeMode="tail">
                {item.value}
              </Text>
            </View>
          ))}
        </View>

        <View style={[styles.dossierDivider, { backgroundColor: borderDefault, opacity: 0.4 }]} />
        
        {/* ACCOUNT VERIFICATION STATUS */}
        <View>
          <Text style={[styles.dossierLabel, { color: textColor, marginBottom: 8 }]}>Account Status</Text>
          <View style={[styles.statusBadgeContainer, { backgroundColor: statusBadgeConfig.bg }]}>
            <View style={[styles.statusDot, { backgroundColor: statusBadgeConfig.dot }]} />
            <Text style={[styles.statusBadgeText, { color: statusBadgeConfig.text }]}>
              {statusBadgeConfig.label}
            </Text>
          </View>
        </View>
      </BentoCard>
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
    marginBottom: 12,
    marginTop: THEME.spacing.xs,
    flexDirection: 'row',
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
  dossierCard: {
    padding: 16,
  },
  bioWrapper: {
    marginBottom: 4,
  },
  dossierLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 14,
    marginBottom: 8,
    letterSpacing: -0.1,
  },
  bioBlock: {
    padding: 12,
    borderRadius: THEME.border.smallRadius,
    borderWidth: 1,
  },
  cellLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
    opacity: 0.7,
  },
  dossierValue: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
    marginTop: 1,
  },
  dossierBioText: {
    fontFamily: THEME.font.regular,
    fontSize: 13,
    lineHeight: 18,
  },
  dossierDivider: {
    height: 1,
    marginVertical: 16,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48.4%', 
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: THEME.border.smallRadius,
    gap: 2,
  },
  statusBadgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 99, // Sudut melengkung kapsul bulat penuh premium
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusBadgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
  },
});
