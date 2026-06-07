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
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const successColor = useThemeColor({}, 'success');
  const accentColor = useThemeColor({}, 'accent');
  const secondaryColor = useThemeColor({}, 'secondary');

  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');
  const subtleBgSecondary = useThemeColor({}, 'subtleBgSecondary');
  const subtleTextSuccess = useThemeColor({}, 'subtleTextSuccess');

  return (
    <View style={styles.sectionWrap}>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: secondaryColor }]}>DOSSIER_PROFILE</Text>
      </View>

      <BentoCard 
        bg={cardBg} 
        shadowBg={borderColor} 
        radius={THEME.border.radius * 1.2} // Matching dengan Hero Card
        style={[styles.dossierCard, { borderColor: borderColor, borderWidth: THEME.border.width }]}
      >
        {/* BIO SECTION - Lebih menonjol */}
        <View style={styles.bioWrapper}>
          <Text style={[styles.dossierLabel, { color: secondaryColor }]}>BIO_DATA</Text>
          <Text style={[styles.dossierBioText, { color: textColor }]}>
            {displayData?.bio 
              ? `"${displayData.bio}"` 
              : 'No bio shared yet. Tell the community about your mission and passion for animals.'}
          </Text>
        </View>
        
        <View style={[styles.dossierDivider, { backgroundColor: borderColor }]} />

        {/* METADATA GRID - Menggunakan layout bento yang lebih modern */}
        <View style={styles.gridContainer}>
          {[
            { label: 'PHONE', value: displayData?.phone || 'Not added' },
            { label: 'GENDER', value: displayData?.gender || 'Not added' },
            { label: 'BIRTHDAY', value: displayData?.date_of_birth || 'Not added' },
            { label: 'MEMBER SINCE', value: displayData?.created_at ? displayData.created_at.split('T')[0] : '—' }
          ].map((item, index) => (
            <View key={index} style={styles.gridItem}>
              <Text style={[styles.dossierLabel, { color: secondaryColor }]}>{item.label}</Text>
              <Text style={[styles.dossierValue, { color: textColor }]}>{item.value}</Text>
            </View>
          ))}
        </View>

        <View style={[styles.dossierDivider, { backgroundColor: borderColor }]} />
        
        {/* ACCOUNT STATUS - Badge yang lebih ringkas */}
        <View>
          <Text style={[styles.dossierLabel, { color: secondaryColor, marginBottom: 8 }]}>ACCOUNT_STATUS</Text>
          <View 
            style={[
              styles.statusBadgeContainer, 
              { backgroundColor: displayData?.email_verified_at ? subtleBgSuccess : subtleBgAccent }
            ]}
          >
            <View 
              style={[
                styles.statusDot, 
                { backgroundColor: displayData?.email_verified_at ? successColor : accentColor }
              ]} 
            />
            <Text style={[styles.statusBadgeText, { color: displayData?.email_verified_at ? subtleTextSuccess : accentColor }]}>
              {displayData?.email_verified_at ? 'VERIFIED_ACCOUNT' : 'PENDING_VERIFICATION'}
            </Text>
          </View>
        </View>
      </BentoCard>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionWrap: {
    width: '100%',
  },
  sectionHeader: {
    marginBottom: THEME.spacing.sm,
    marginTop: THEME.spacing.md,
  },
  sectionTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 10,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  dossierCard: {
    padding: THEME.spacing.lg,
  },
  bioWrapper: {
    marginBottom: THEME.spacing.sm,
  },
  dossierLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 8,
    marginBottom: 4,
    letterSpacing: 0.8,
  },
  dossierValue: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
  },
  dossierBioText: {
    fontFamily: THEME.font.regular,
    fontSize: 14,
    lineHeight: 22,
    opacity: 0.9,
  },
  dossierDivider: {
    height: 1,
    marginVertical: THEME.spacing.md,
    opacity: 0.1,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: THEME.spacing.md,
  },
  gridItem: {
    width: '45%', // Membuat layout 2 kolom yang presisi
    gap: 2,
  },
  statusBadgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: THEME.border.radius / 1.5,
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
