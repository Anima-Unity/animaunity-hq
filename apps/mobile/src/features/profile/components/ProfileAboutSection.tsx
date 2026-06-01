import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BentoCard } from '@/components/ui';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { ProfileDisplayData } from '../types';

interface ProfileAboutSectionProps {
  displayData: ProfileDisplayData;
}

export function ProfileAboutSection({ displayData }: ProfileAboutSectionProps) {
  return (
    <>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>ABOUT ME</Text>
      </View>
      <BentoCard bg={PALETTE.card} shadowBg={PALETTE.purple} radius={20} style={styles.dossierCard}>
        {/* BIO */}
        <View style={styles.dossierRow}>
          <View style={styles.dossierTextWrap}>
            <Text style={styles.dossierLabel}>BIO</Text>
            <Text style={styles.dossierBioText}>
              {displayData?.bio 
                ? `"${displayData.bio}"` 
                : 'No bio yet. Tell the community a little about yourself and your love for animals.'}
            </Text>
          </View>
        </View>
        
        <View style={styles.dossierDivider} />

        {/* PHONE & GENDER */}
        <View style={styles.dossierGrid}>
          <View style={styles.dossierCol}>
            <Text style={styles.dossierLabel}>PHONE</Text>
            <Text style={styles.dossierValue}>{displayData?.phone || 'Not added'}</Text>
          </View>
          <View style={styles.dossierCol}>
            <Text style={styles.dossierLabel}>GENDER</Text>
            <Text style={styles.dossierValue}>{displayData?.gender || 'Not added'}</Text>
          </View>
        </View>

        <View style={styles.dossierDivider} />

        {/* DOB & JOINED */}
        <View style={styles.dossierGrid}>
          <View style={styles.dossierCol}>
            <Text style={styles.dossierLabel}>BIRTHDAY</Text><Text style={styles.dossierValue}>{displayData?.date_of_birth || 'Not added'}</Text>
          </View>
          <View style={styles.dossierCol}>
            <Text style={styles.dossierLabel}>MEMBER SINCE</Text>
            <Text style={styles.dossierValue}>
              {displayData?.created_at ? displayData.created_at.split('T')[0] : '—'}
            </Text>
          </View>
        </View>
        
        <View style={styles.dossierDivider} />
        
        <View style={styles.dossierRow}>
          <View style={styles.dossierTextWrap}>
            <Text style={styles.dossierLabel}>ACCOUNT STATUS</Text>
            <Text style={[styles.dossierValue, { color: displayData?.email_verified_at ? PALETTE.green : PALETTE.coral }]}>
              {displayData?.email_verified_at 
                ? 'Verified ✓' 
                : 'Not verified — check your email to confirm'}
            </Text>
          </View>
        </View>
      </BentoCard>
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
  dossierCard: {
    padding: 16,
    marginBottom: 24,
  },
  dossierRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  dossierTextWrap: {    flex: 1,
  },
  dossierLabel: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: PALETTE.gray,
    marginBottom: 4,
    letterSpacing: 1,
  },
  dossierValue: {
    fontFamily: THEME.font.bold,
    fontSize: 14,
    color: PALETTE.ink,
  },
  dossierBioText: {
    fontFamily: THEME.font.regular,
    fontSize: 13,
    color: PALETTE.ink,
    fontStyle: 'italic',
    lineHeight: 20,
  },
  dossierDivider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.06)',
    marginVertical: 12,
  },
  dossierGrid: {
    flexDirection: 'row',
    gap: 16,
  },
  dossierCol: {
    flex: 1,
  },
});