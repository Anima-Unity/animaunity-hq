// features/profile/components/ProfileAboutSection.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BentoCard } from '@/components/ui';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { ProfileDisplayData } from '../types';

interface ProfileAboutSectionProps {
  displayData: ProfileDisplayData;
}

export function ProfileAboutSection({ displayData }: ProfileAboutSectionProps) {
  // ===== MASTER ADAPTIVE DESIGN TOKENS =====
  const textColor           = useThemeColor({}, 'text');
  const cardBg              = useThemeColor({}, 'card');
  const borderColor         = useThemeColor({}, 'border');
  const successColor        = useThemeColor({}, 'success');
  const accentColor         = useThemeColor({}, 'accent');
  const secondaryColor      = useThemeColor({}, 'secondary');
  const paperBg             = useThemeColor({}, 'background');

  // Accessible Typography Tokens
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');

  // Background Containers
  const subtleBgSuccess     = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgAccent      = useThemeColor({}, 'subtleBgAccent');

  // Subtle Typography Pairs
  const subtleTextSuccess   = useThemeColor({}, 'subtleTextSuccess');
  const subtleTextAccent    = useThemeColor({}, 'subtleTextAccent');

  // Component-Scoped Tokens
  const dividerColor        = useThemeColor({}, 'divider');

  // ===== DYNAMIC STATUS PAIRING ENGINE =====
  const statusBadgeConfig = displayData?.email_verified_at
    ? { bg: subtleBgSuccess, dot: successColor, text: subtleTextSuccess, label: 'VERIFIED_ACCOUNT_PASS' }
    : { bg: subtleBgAccent, dot: accentColor, text: subtleTextAccent, label: 'PENDING_IDENTITY_CHECK' };

  return (
    <View style={styles.sectionWrap}>
      {/* SECTION HEADER WITH BRUTAL STAMP LOOK */}
      <View style={styles.sectionHeader}>
        <View style={[styles.titleStamp, { backgroundColor: borderColor }]}>
          <Text style={[styles.sectionTitle, { color: paperBg }]}>DOSSIER_PROFILE</Text>
        </View>
      </View>

      <BentoCard 
        bg={cardBg} 
        shadowBg={borderColor} 
        radius={THEME.border.radius * 1.2} 
        style={[styles.dossierCard, { borderColor: borderColor, borderWidth: THEME.border.width }]}
      >
        {/* BIO SECTION - REINVENTED AS BLOCK QUOTE FRAME */}
        <View style={styles.bioWrapper}>
          <Text style={[styles.dossierLabel, { color: textSecondaryColor }]}>BIO_DATA</Text>
          <View style={[styles.bioQuoteBlock, { backgroundColor: paperBg, borderColor }]}>
            <Text style={[styles.dossierBioText, { color: textColor }]}>
              {displayData?.bio 
                ? `"${displayData.bio}"` 
                : 'No bio shared yet. Tell the community about your mission and passion for animals.'}
            </Text>
          </View>
        </View>
        
        <View style={[styles.dossierDivider, { backgroundColor: dividerColor }]} />

        {/* METADATA GRID - REINVENTED AS MICRO-BORDERED CELLS */}
        <View style={styles.gridContainer}>
          {[
            { label: 'PHONE_CONTACT', value: displayData?.phone || 'NOT_ADDED' },
            { label: 'USER_GENDER', value: displayData?.gender || 'NOT_ADDED' },
            { label: 'IDENT_BIRTHDAY', value: displayData?.date_of_birth || 'NOT_ADDED' },
            { label: 'MEMBER_SINCE', value: displayData?.created_at ? displayData.created_at.split('T')[0] : '—' }
          ].map((item, index) => {
            // [EXTENDED] Memberikan rotasi minor asimetris bergantian pada kontainer data cell demi karakter Folk-Art zine
            const rotation = index % 2 === 0 ? '0.5deg' : '-0.5deg';
            return (
              <View key={index} style={[styles.gridItem, { backgroundColor: cardBg, borderColor, transform: [{ rotate: rotation }] }]}>
                <Text style={[styles.cellLabel, { color: textSecondaryColor }]}>{item.label}</Text>
                <Text style={[styles.dossierValue, { color: textColor }]} numberOfLines={1} ellipsizeMode="tail">
                  {item.value.toUpperCase()}
                </Text>
              </View>
            );
          })}
        </View>

        <View style={[styles.dossierDivider, { backgroundColor: dividerColor }]} />
        
        {/* ACCOUNT STATUS */}
        <View>
          <Text style={[styles.dossierLabel, { color: textSecondaryColor, marginBottom: THEME.spacing.sm }]}>ACCOUNT_STATUS</Text>
          <View 
            style={[
              styles.statusBadgeContainer, 
              { backgroundColor: statusBadgeConfig.bg, borderColor }
            ]}
          >
            <View 
              style={[
                styles.statusDot, 
                { backgroundColor: statusBadgeConfig.dot }
              ]} 
            />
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
// STYLES - REINVENTED FOR HIGH STRUCTURAL DYNAMICS
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  sectionWrap: {
    width: '100%',
  },
  sectionHeader: {
    marginBottom: THEME.spacing.sm + 2,
    marginTop: THEME.spacing.md,
    flexDirection: 'row',
  },
  titleStamp: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    transform: [{ rotate: '-0.8deg' }],
  },
  sectionTitle: {
    fontFamily: THEME.font.monoBold,
    fontSize: 10,
    letterSpacing: 1,
  },
  dossierCard: {
    padding: THEME.spacing.lg - 2,
  },
  bioWrapper: {
    marginBottom: THEME.spacing.xs,
  },
  dossierLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 8,
    marginBottom: 6,
    letterSpacing: 0.8,
  },
  bioQuoteBlock: {
    padding: THEME.spacing.md - 4,
    borderRadius: THEME.border.smallRadius,
    borderWidth: THEME.border.width,
    borderLeftWidth: THEME.border.width * 2, // Double outline tebal di sisi kiri khas brutalism blockquote
  },
  cellLabel: {
    fontFamily: THEME.font.monoBold,
    fontSize: 7,
    letterSpacing: 0.4,
  },
  dossierValue: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
    marginTop: 1,
  },
  dossierBioText: {
    fontFamily: THEME.font.regular,
    fontSize: 13,
    lineHeight: 20,
  },
  dossierDivider: {
    height: THEME.border.width,
    marginVertical: THEME.spacing.md,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: THEME.spacing.sm + 2,
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48.2%', 
    paddingHorizontal: THEME.spacing.sm,
    paddingVertical: THEME.spacing.sm + 2,
    borderWidth: THEME.border.width,
    borderRadius: THEME.border.smallRadius / 1.5,
    gap: 2,
  },
  statusBadgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: THEME.border.smallRadius,
    borderWidth: THEME.border.width,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 8,
  },
  statusBadgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 10,
    letterSpacing: 0.5,
  },
});
