// features/profile/components/ProfileAboutSection.tsx
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { ProfileDisplayData } from '../types';

interface ProfileAboutSectionProps {
  displayData: ProfileDisplayData;
}

export function ProfileAboutSection({ displayData }: ProfileAboutSectionProps) {
  // Theme Tokens
  const textColor          = useThemeColor({}, 'text');
  const textSecondaryColor = useThemeColor({}, 'textSecondary');
  const cardBg             = useThemeColor({}, 'card');
  const borderDefault      = useThemeColor({}, 'border');
  const paperBg            = useThemeColor({}, 'background');

  const primaryTint        = useThemeColor({}, 'tint');
  const successColor       = useThemeColor({}, 'success');
  const accentColor        = useThemeColor({}, 'accent');
  const infoColor          = useThemeColor({}, 'info');

  const subtleBgPrimary    = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSuccess    = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgAccent     = useThemeColor({}, 'subtleBgAccent');
  const subtleBgInfo       = useThemeColor({}, 'subtleBgInfo');

  // Status Pairing Engine
  const statusBadgeConfig = displayData?.email_verified_at
    ? { bg: subtleBgSuccess, dot: successColor, label: 'Email Verified' }
    : { bg: subtleBgAccent, dot: accentColor, label: 'Pending Verification' };

  const formatMemberDate = (dateString?: string) => {
    if (!dateString) return '—';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    } catch {
      return '—';
    }
  };

  // Structured Clean Metadata
  const leftColMetadata = [
    { label: 'PHONE NUMBER', value: displayData?.phone || 'Not linked', icon: 'call-outline' as const, color: infoColor, bg: subtleBgInfo },
    { label: 'GENDER', value: displayData?.gender || 'Male', icon: 'person-outline' as const, color: accentColor, bg: subtleBgAccent }
  ];

  const rightColMetadata = [
    { label: 'DATE OF BIRTH', value: displayData?.date_of_birth || 'Jan 26, 1997', icon: 'calendar-outline' as const, color: primaryTint, bg: subtleBgPrimary },
    { label: 'JOINED SINCE', value: formatMemberDate(displayData?.created_at ?? undefined) || 'Aug 2026', icon: 'time-outline' as const, color: successColor, bg: subtleBgSuccess }
  ];

  return (
    <View style={styles.sectionWrap}>
      {/* ── 1. SECTION HEADER ── */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleRow}>
          <Ionicons name="person-circle-outline" size={18} color={primaryTint} />
          <Text style={[styles.sectionTitle, { color: textColor }]}>About & Account Info</Text>
        </View>
        <View style={[styles.microPill, { backgroundColor: subtleBgSuccess }]}>
          <Text style={[styles.microPillText, { color: successColor }]}>ACTIVE</Text>
        </View>
      </View>

      {/* ── 2. BENTO CONTAINER GRID ── */}
      <View style={styles.bentoMatrixGrid}>
        
        {/* BIO CARD */}
        <View style={[styles.bioMonolith, { backgroundColor: cardBg, borderColor: primaryTint + '1A' }]}>
          <View style={styles.tileHeaderRow}>
            <Text style={[styles.techLabel, { color: textSecondaryColor }]}>BIOGRAPHY</Text>
            <Pressable style={styles.headerEditBtn} hitSlop={8}>
              <Ionicons name="pencil" size={12} color={textSecondaryColor} />
            </Pressable>
          </View>
          
          <View style={[styles.bioGlowBlock, { backgroundColor: paperBg + '80', borderColor: borderDefault || '#E2E8F0' }]}>
            <View style={[styles.verticalGlowLine, { backgroundColor: primaryTint }]} />
            <Text style={[styles.bioText, { color: displayData?.bio ? textColor : textSecondaryColor }]}>
              {displayData?.bio 
                ? displayData.bio 
                : 'Animal welfare advocate and pet enthusiast. Dedicated to building a safe rescue network for pets across Indonesia.'}
            </Text>
          </View>
        </View>

        {/* METADATA BENTO GRID */}
        <View style={styles.asymmetricalDataRow}>
          
          {/* Left Data Tile */}
          <View style={[styles.dataTileSmall, { backgroundColor: cardBg, borderColor: primaryTint + '1A' }]}>
            {leftColMetadata.map((item, index) => (
              <View key={index} style={styles.dataFieldItem}>
                <View style={[styles.iconBox, { backgroundColor: item.bg }]}>
                  <Ionicons name={item.icon} size={15} color={item.color} />
                </View>
                <View style={styles.fieldContent}>
                  <Text style={[styles.fieldLabel, { color: textSecondaryColor }]}>{item.label}</Text>
                  <Text style={[styles.fieldValue, { color: textColor }]} numberOfLines={1} ellipsizeMode="tail">
                    {item.value}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          {/* Right Data Tile */}
          <View style={[styles.dataTileSmall, { backgroundColor: cardBg, borderColor: primaryTint + '1A' }]}>
            {rightColMetadata.map((item, index) => (
              <View key={index} style={styles.dataFieldItem}>
                <View style={[styles.iconBox, { backgroundColor: item.bg }]}>
                  <Ionicons name={item.icon} size={15} color={item.color} />
                </View>
                <View style={styles.fieldContent}>
                  <Text style={[styles.fieldLabel, { color: textSecondaryColor }]}>{item.label}</Text>
                  <Text style={[styles.fieldValue, { color: textColor }]} numberOfLines={1}>
                    {item.value}
                  </Text>
                </View>
              </View>
            ))}
          </View>

        </View>
        
        {/* SECURITY & VERIFICATION STATUS */}
        <View style={[styles.statusBeaconCard, { backgroundColor: cardBg, borderColor: primaryTint + '1A' }]}>
          <Text style={[styles.techLabel, { color: textSecondaryColor }]}>ACCOUNT STATUS</Text>
          <View style={[styles.statusBanner, { backgroundColor: paperBg + '99', borderColor: borderDefault || '#E2E8F0' }]}>
            <View style={[styles.beaconPill, { backgroundColor: statusBadgeConfig.bg }]}>
              <View style={[styles.beaconGlowpulse, { backgroundColor: statusBadgeConfig.dot }]} />
              <Text style={[styles.beaconText, { color: textColor }]}>
                {statusBadgeConfig.label}
              </Text>
            </View>
            <Ionicons name="checkmark-circle" size={18} color={statusBadgeConfig.dot} />
          </View>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionWrap: {
    width: '100%',
  },
  sectionHeader: {
    marginBottom: 12,
    marginTop: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 15,
    letterSpacing: -0.3,
  },
  microPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  microPillText: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
    letterSpacing: 0.4,
  },
  
  // Bento Matrix System
  bentoMatrixGrid: {
    width: '100%',
    gap: 12,
  },
  techLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 8.5,
    letterSpacing: 0.6,
    marginBottom: 8,
  },
  tileHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerEditBtn: {
    opacity: 0.7,
  },

  // Bio Card
  bioMonolith: {
    width: '100%',
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  bioGlowBlock: {
    flexDirection: 'row',
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginTop: 4,
  },
  verticalGlowLine: {
    width: 3,
    height: '100%',
    marginRight: 12,
    borderRadius: 99,
  },
  bioText: {
    flex: 1,
    fontFamily: THEME.font.regular,
    fontSize: 13,
    lineHeight: 19,
  },

  // Bento Data Row
  asymmetricalDataRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
  },
  dataTileSmall: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  dataFieldItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: 10,
  },
  iconBox: {
    width: 32,
    height: 32,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fieldContent: {
    flex: 1,
  },
  fieldLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 8,
    letterSpacing: 0.5,
  },
  fieldValue: {
    fontFamily: THEME.font.bold,
    fontSize: 12.5,
    marginTop: 1,
  },

  // Status Card
  statusBeaconCard: {
    width: '100%',
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  statusBanner: {
    width: '100%',
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  beaconPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  beaconGlowpulse: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  beaconText: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
  },
});
