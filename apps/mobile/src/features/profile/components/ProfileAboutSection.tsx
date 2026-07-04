// features/profile/components/ProfileAboutSection.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BentoCard from '@/components/ui/atoms/BentoCard'; 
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
  const successColor        = useThemeColor({}, 'success');      // Calm Green / Active State
  const accentColor         = useThemeColor({}, 'accent');       // Soft Red State

  const subtleBgSuccess     = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgAccent      = useThemeColor({}, 'subtleBgAccent');

  // ===== COMPASSIONATE STATUS PAIRING ENGINE =====
  const statusBadgeConfig = displayData?.email_verified_at
    ? { bg: subtleBgSuccess, dot: successColor, label: 'Verified Node Connection' }
    : { bg: subtleBgAccent, dot: accentColor, label: 'Verification Protocol Pending' };

  const formatMemberDate = (dateString?: string) => {
    if (!dateString) return '—';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    } catch {
      return '—';
    }
  };

  // Kompleksitas arsitektur data telemetri identitas pengguna
  const profileMetadata = [
    { label: 'Primary Contact', value: displayData?.phone || 'Not linked', icon: 'call-outline' },
    { label: 'Gender Spec', value: displayData?.gender || 'Unspecified', icon: 'finger-print-outline' },
    { label: 'Date of Birth', value: displayData?.date_of_birth || 'Not configured', icon: 'calendar-outline' },
    { label: 'Network Sync', value: formatMemberDate(displayData?.created_at), icon: 'time-outline' }
  ];

  return (
    <View style={styles.sectionWrap}>
      {/* ================= SECTION HEADER (FUTURISTIC HUD ALIGNED) ================= */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleRow}>
          <View style={[styles.pulseCore, { backgroundColor: primaryTint + '15' }]}>
            <View style={[styles.pulseDotCore, { backgroundColor: primaryTint }]} />
          </View>
          <Text style={[styles.sectionTitle, { color: textColor }]}>Identity Telemetry</Text>
        </View>
        <Text style={[styles.sysTagText, { color: textSecondaryColor }]}>SYS_MOD//08</Text>
      </View>

      {/* ================= PREMIUM TECH MINIMALIST MONOLITH CARD ================= */}
      <BentoCard 
        bg={cardBg} 
        borderColor={borderDefault} 
        radius={THEME.border.radius - 4} 
        noShadow={false} 
        style={styles.telemetryCard}
      >
        {/* BIO SECTION - EDITORIAL VERTICAL BAR STYLE */}
        <View style={styles.bioWrapper}>
          <Text style={[styles.techLabel, { color: textSecondaryColor }]}>USER_DESCRIPTION_DATA</Text>
          <View style={[styles.bioGlassBlock, { backgroundColor: paperBg + '40', borderColor: borderDefault + '30' }]}>
            <View style={[styles.verticalAccentLine, { backgroundColor: primaryTint }]} />
            <Text style={[styles.bioText, { color: displayData?.bio ? textColor : textSecondaryColor }]}>
              {displayData?.bio 
                ? `"${displayData.bio}"` 
                : 'No bio telemetry shared yet. Initiate configuration sequence to describe your active mission.'}
            </Text>
          </View>
        </View>

        {/* METADATA MATRIX - BORDERLESS TECH ROW PATTERN */}
        <View style={styles.matrixContainer}>
          <Text style={[styles.techLabel, { color: textSecondaryColor, marginBottom: 4 }]}>IDENTITY_DATA_FIELDS</Text>
          
          {profileMetadata.map((item, index) => (
            <View key={index} style={styles.matrixRowWrapper}>
              <View style={styles.matrixRow}>
                <View style={styles.matrixLeftCell}>
                  <Ionicons name={item.icon as any} size={14} color={primaryTint} style={styles.matrixIcon} />
                  <Text style={[styles.matrixLabel, { color: textSecondaryColor }]}>{item.label}</Text>
                </View>
                <Text style={[styles.matrixValue, { color: textColor }]} numberOfLines={1}>
                  {item.value}
                </Text>
              </View>
              {index < profileMetadata.length - 1 && (
                <View style={[styles.rowHairline, { backgroundColor: borderDefault + '20' }]} />
              )}
            </View>
          ))}
        </View>
        
        {/* NETWORK STATUS BEACON */}
        <View style={styles.statusSection}>
          <Text style={[styles.techLabel, { color: textSecondaryColor }]}>SECURITY_CLEARANCE_STATE</Text>
          <View style={[styles.statusBeacon, { backgroundColor: paperBg, borderColor: borderDefault + '40' }]}>
            <View style={[styles.beaconIndicator, { backgroundColor: statusBadgeConfig.bg }]}>
              <View style={[styles.beaconPulse, { backgroundColor: statusBadgeConfig.dot }]} />
              <Text style={[styles.beaconText, { color: textColor }]}>
                {statusBadgeConfig.label}
              </Text>
            </View>
          </View>
        </View>
      </BentoCard>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - HIGH-TECH SOFT MINIMALISM (CLEAN & FUTURISTIC)
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  sectionWrap: {
    width: '100%',
  },
  sectionHeader: {
    marginBottom: 14,
    marginTop: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 2,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pulseCore: {
    width: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pulseDotCore: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  sectionTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 14,
    letterSpacing: -0.1,
    textTransform: 'uppercase', // Menjaga kesan profesional-futuristik terkontrol
  },
  sysTagText: {
    fontFamily: THEME.font.bold,
    fontSize: 10,
    opacity: 0.6,
    letterSpacing: 0.5,
  },
  telemetryCard: {
    padding: 16,
    gap: 20, // Pemisahan spasial komponen internal yang renggang dan bersih
  },
  
  // Custom Glassmorphic Bio Styles
  bioWrapper: {
    width: '100%',
  },
  techLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
    letterSpacing: 0.8,
    marginBottom: 8,
    opacity: 0.7,
  },
  bioGlassBlock: {
    flexDirection: 'row',
    borderRadius: THEME.border.smallRadius - 2,
    borderWidth: 1,
    overflow: 'hidden',
    paddingVertical: 12,
    paddingRight: 14,
  },
  verticalAccentLine: {
    width: 3,
    height: '100%',
    marginRight: 12,
  },
  bioText: {
    flex: 1,
    fontFamily: THEME.font.regular,
    fontSize: 13,
    lineHeight: 19,
  },

  // Matrix Row Structure Styles (Stripe/Linear Style)
  matrixContainer: {
    width: '100%',
  },
  matrixRowWrapper: {
    width: '100%',
  },
  matrixRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  matrixLeftCell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  matrixIcon: {
    opacity: 0.85,
  },
  matrixLabel: {
    fontFamily: THEME.font.regular,
    fontSize: 13,
  },
  matrixValue: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
    letterSpacing: -0.1,
    textAlign: 'right',
    maxWidth: '55%',
  },
  rowHairline: {
    height: 1,
    width: '100%',
  },

  // Security Beacon Status Styles
  statusSection: {
    width: '100%',
  },
  statusBeacon: {
    width: '100%',
    borderWidth: 1,
    borderRadius: THEME.border.smallRadius - 2,
    padding: 6,
  },
  beaconIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: THEME.border.smallRadius - 4,
  },
  beaconPulse: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 8,
  },
  beaconText: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
    letterSpacing: -0.1,
  },
});
