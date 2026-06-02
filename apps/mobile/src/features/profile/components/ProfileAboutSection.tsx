import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BentoCard } from '@/components/ui';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { ProfileDisplayData } from '../types';

interface ProfileAboutSectionProps {
  displayData: ProfileDisplayData;
}

export function ProfileAboutSection({ displayData }: ProfileAboutSectionProps) {
  // Access dynamic, theme-aware colors securely
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const successColor = useThemeColor({}, 'success');
  const accentColor = useThemeColor({}, 'accent');

  // Modern Neo-Pop subtle backgrounds from token matrix
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');
  const subtleTextSuccess = useThemeColor({}, 'subtleTextSuccess');

  return (
    <View style={styles.sectionWrap}>
      {/* SECTION HEADER */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>ABOUT ME</Text>
      </View>

      {/* MAIN DOSSIER FRAME */}
      <BentoCard 
        bg={cardBg} 
        shadowBg={borderColor} // Sinkronisasi bayangan solid dengan interaksi hero card
        radius={THEME.border.radius} 
        style={[styles.dossierCard, { borderColor: borderColor, borderWidth: THEME.border.width }]}
      >
        {/* BIO SECTION */}
        <View style={styles.dossierRow}>
          <View style={styles.dossierTextWrap}>
            <Text style={[styles.dossierLabel, { color: textColor }]}>BIO</Text>
            <Text style={[styles.dossierBioText, { color: textColor }]}>
              {displayData?.bio 
                ? `"${displayData.bio}"` 
                : 'No bio shared yet. Tell the community about your mission and passion for animals.'}
            </Text>
          </View>
        </View>
        
        <View style={[styles.dossierDivider, { backgroundColor: borderColor }]} />

        {/* PHONE & GENDER GRID */}
        <View style={styles.dossierGrid}>
          <View style={styles.dossierCol}>
            <Text style={[styles.dossierLabel, { color: textColor }]}>PHONE</Text>
            <Text style={[styles.dossierValue, { color: textColor }]}>
              {displayData?.phone || 'Not added'}
            </Text>
          </View>
          <View style={styles.dossierCol}>
            <Text style={[styles.dossierLabel, { color: textColor }]}>GENDER</Text>
            <Text style={[styles.dossierValue, { color: textColor, textTransform: 'capitalize' }]}>
              {displayData?.gender || 'Not added'}
            </Text>
          </View>
        </View>

        <View style={[styles.dossierDivider, { backgroundColor: borderColor }]} />

        {/* DOB & JOINED GRID */}
        <View style={styles.dossierGrid}>
          <View style={styles.dossierCol}>
            <Text style={[styles.dossierLabel, { color: textColor }]}>BIRTHDAY</Text>
            <Text style={[styles.dossierValue, { color: textColor }]}>
              {displayData?.date_of_birth || 'Not added'}
            </Text>
          </View>
          <View style={styles.dossierCol}>
            <Text style={[styles.dossierLabel, { color: textColor }]}>MEMBER SINCE</Text>
            <Text style={[styles.dossierValue, { color: textColor }]}>
              {displayData?.created_at ? displayData.created_at.split('T')[0] : '—'}
            </Text>
          </View>
        </View>
        
        <View style={[styles.dossierDivider, { backgroundColor: borderColor }]} />
        
        {/* ACCOUNT STATUS PILL CHIP */}
        <View style={styles.dossierRow}>
          <View style={styles.dossierTextWrap}>
            <Text style={[styles.dossierLabel, { color: textColor }]}>ACCOUNT STATUS</Text>
            
            <View style={styles.statusBadgeRow}>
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
                <Text 
                  style={[
                    styles.statusBadgeText, 
                    { color: displayData?.email_verified_at ? subtleTextSuccess : accentColor }
                  ]}
                >
                  {displayData?.email_verified_at 
                    ? 'Verified Account' 
                    : 'Pending Verification — Check your inbox'}
                </Text>
              </View>
            </View>

          </View>
        </View>
      </BentoCard>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionWrap: {
    // Memastikan margin terluar sama persis demi ketepatan grid horizontal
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
    fontFamily: THEME.font.bold, // Menyelaraskan dengan font SpaceGrotesk-Bold utama agar clean
    fontSize: 12,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    opacity: 0.6,
  },
  dossierCard: {
    padding: THEME.spacing.md + 2, // Ketebalan padding disamakan dengan Hero Card yang baru
    marginBottom: THEME.spacing.lg,
  },
  dossierRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  dossierTextWrap: {
    flex: 1,
  },
  dossierLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
    marginBottom: 4,
    letterSpacing: 0.5,
    opacity: 0.4, // Membuat label teks bersifat sekunder namun tetap terbaca
  },
  dossierValue: {
    fontFamily: THEME.font.mono, // Data teknis dibaca menggunakan SpaceMono agar presisi
    fontSize: 13,
  },
  dossierBioText: {
    fontFamily: THEME.font.mono, // Diubah ke monospace demi kesan ketikan rekam jejak penyelamat yang jujur
    fontSize: 13,
    lineHeight: 20,
  },
  dossierDivider: {
    height: 1,
    marginVertical: THEME.spacing.md,
    opacity: 0.08, // Garis pembatas tipis, halus, dan elegan (Anti-Jadul)
  },
  dossierGrid: {
    flexDirection: 'row',
    gap: THEME.spacing.md,
  },
  dossierCol: {
    flex: 1,
  },
  statusBadgeRow: {
    flexDirection: 'row',
    marginTop: 2,
  },
  statusBadgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: THEME.border.smallRadius - 4,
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
