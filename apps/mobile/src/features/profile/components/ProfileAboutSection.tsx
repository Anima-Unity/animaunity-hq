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
  // ===== MASTER ADAPTIVE DESIGN TOKENS 2026 (Modern SaaS & Futuristic) =====
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  const paperBg             = useThemeColor({}, 'background');

  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green
  const successColor        = useThemeColor({}, 'success');      // Calm Green / Active
  const accentColor         = useThemeColor({}, 'accent');       // Soft Red State
  const infoColor           = useThemeColor({}, 'info');         // Cool Blue

  // Background Containers
  const subtleBgPrimary     = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSuccess     = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgAccent      = useThemeColor({}, 'subtleBgAccent');
  const subtleBgInfo        = useThemeColor({}, 'subtleBgInfo');

  // ===== COMPASSIONATE STATUS PAIRING ENGINE =====
  const statusBadgeConfig = displayData?.email_verified_at
    ? { bg: subtleBgSuccess, dot: successColor, label: 'Koneksi Terverifikasi' }
    : { bg: subtleBgAccent, dot: accentColor, label: 'Menunggu Verifikasi' };

  const formatMemberDate = (dateString?: string) => {
    if (!dateString) return '—';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('id-ID', { month: 'short', year: 'numeric' });
    } catch {
      return '—';
    }
  };

  // Arsitektur Metadata yang Lebih Padat (SaaS Dashboard Style)
  const leftColMetadata = [
    { label: 'KONTAK UTAMA', value: displayData?.phone || 'Belum ditautkan', icon: 'call-outline' as const, color: infoColor, bg: subtleBgInfo },
    { label: 'JENIS KELAMIN', value: displayData?.gender || 'Male', icon: 'finger-print-outline' as const, color: accentColor, bg: subtleBgAccent }
  ];

  const rightColMetadata = [
    { label: 'TANGGAL LAHIR', value: displayData?.date_of_birth || '1997-01-26', icon: 'calendar-outline' as const, color: primaryTint, bg: subtleBgPrimary },
    { label: 'TERDAFTAR SEJAK', value: formatMemberDate(displayData?.created_at) || 'Agu 2026', icon: 'time-outline' as const, color: successColor, bg: subtleBgSuccess }
  ];

  return (
    <View style={styles.sectionWrap}>
      {/* ================= SECTION HEADER (Enterprise SaaS Best Practice) ================= */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleRow}>
          <Ionicons name="documents-outline" size={16} color={textColor} />
          <Text style={[styles.sectionTitle, { color: textColor }]}>Informasi Akun & Telemetri</Text>
        </View>
        <View style={[styles.microPill, { backgroundColor: subtleBgSuccess }]}>
          <Text style={[styles.microPillText, { color: successColor }]}>SECURE</Text>
        </View>
      </View>

      {/* ================= 2026 MODULAR BENTO MATRIX ================= */}
      <View style={styles.bentoMatrixGrid}>
        
        {/* BIO SECTION - MONOLITH TILE (Full Width) */}
        <View style={[styles.bioMonolith, { backgroundColor: cardBg, borderColor: borderDefault }]}>
          <View style={styles.tileHeaderRow}>
            <Text style={[styles.techLabel, { color: textSecondaryColor }]}>BIOGRAFI PENGGUNA // SYS_MOD</Text>
            <Pressable style={styles.headerEditBtn}>
              <Ionicons name="pencil" size={12} color={textColor} />
            </Pressable>
          </View>
          
          <View style={[styles.bioGlowBlock, { borderColor: borderDefault + '20' }]}>
            <View style={[styles.verticalGlowLine, { backgroundColor: primaryTint }]} />
            <Text style={[styles.bioText, { color: displayData?.bio ? textColor : textSecondaryColor }]}>
              {displayData?.bio 
                ? `"${displayData.bio}"` 
                : 'Anima Unity Developer. Membina jaringan penyelamatan hewan peliharaan berbasis telemetri di seluruh Indonesia.'}
            </Text>
          </View>
        </View>

        {/* METADATA MATRIX - ASYMMETRICAL DUAL TILE ROW */}
        <View style={styles.asymmetricalDataRow}>
          
          {/* Left Data Tile */}
          <View style={[styles.dataTileSmall, { backgroundColor: cardBg, borderColor: borderDefault }]}>
            {leftColMetadata.map((item, index) => (
              <View key={index} style={styles.dataFieldItem}>
                <View style={[styles.iconBox, { backgroundColor: item.bg }]}>
                  <Ionicons name={item.icon} size={14} color={item.color} />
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
          <View style={[styles.dataTileSmall, { backgroundColor: cardBg, borderColor: borderDefault }]}>
            {rightColMetadata.map((item, index) => (
              <View key={index} style={styles.dataFieldItem}>
                <View style={[styles.iconBox, { backgroundColor: item.bg }]}>
                  <Ionicons name={item.icon} size={14} color={item.color} />
                </View>
                <View style={styles.fieldContent}>
                  <Text style={[styles.fieldLabel, { color: textSecondaryColor }]}>{item.label}</Text>
                  <Text style={[styles.fieldValue, { color: textColor }]}>
                    {item.value}
                  </Text>
                </View>
              </View>
            ))}
          </View>

        </View>
        
        {/* NETWORK STATUS BEACON - FUTURISTIC STATUS BAR */}
        <View style={[styles.statusBeaconCard, { backgroundColor: cardBg, borderColor: borderDefault }]}>
          <Text style={[styles.techLabel, { color: textSecondaryColor }]}>SECURITY_CLEARANCE</Text>
          <View style={[styles.statusBanner, { backgroundColor: paperBg }]}>
            <View style={[styles.beaconPill, { backgroundColor: statusBadgeConfig.bg }]}>
              <View style={[styles.beaconGlowpulse, { backgroundColor: statusBadgeConfig.dot }]} />
              <Text style={[styles.beaconText, { color: textColor }]}>
                {statusBadgeConfig.label}
              </Text>
            </View>
            <Ionicons name="checkmark-circle" size={20} color={statusBadgeConfig.dot} style={styles.statusConfirmIcon} />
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
    marginTop: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: THEME.spacing.xs,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 14,
    letterSpacing: -0.1,
  },
  microPill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: THEME.border.pillRadius,
  },
  microPillText: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
    letterSpacing: 0.5,
  },
  
  // Bento Matrix System
  bentoMatrixGrid: {
    width: '100%',
    gap: 10,
  },
  techLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
    letterSpacing: 0.8,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  tileHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerEditBtn: {
    opacity: 0.6,
  },

  // Monolith Bio Tile
  bioMonolith: {
    width: '100%',
    borderRadius: THEME.border.radius,
    borderWidth: 1,
    padding: 16,
    overflow: 'hidden',
    elevation: 0,
    shadowColor: 'transparent',
  },
  bioGlowBlock: {
    flexDirection: 'row',
    borderRadius: THEME.border.smallRadius,
    borderWidth: 1,
    overflow: 'hidden',
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  verticalGlowLine: {
    width: 2,
    height: '100%',
    marginRight: 12,
    borderRadius: THEME.border.pillRadius,
  },
  bioText: {
    flex: 1,
    fontFamily: THEME.font.regular,
    fontSize: 13,
    lineHeight: 18,
  },

  // Asymmetrical Dual Tiles (Metadata)
  asymmetricalDataRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
  },
  dataTileSmall: {
    flex: 1,
    borderRadius: THEME.border.radius,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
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
    borderRadius: THEME.border.smallRadius,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fieldContent: {
    flex: 1,
  },
  fieldLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
    letterSpacing: 0.5,
  },
  fieldValue: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
    marginTop: 1,
  },

  // Security Beacon Status Tile
  statusBeaconCard: {
    width: '100%',
    borderRadius: THEME.border.radius,
    borderWidth: 1,
    padding: 16,
  },
  statusBanner: {
    width: '100%',
    borderRadius: THEME.border.smallRadius,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  beaconPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: THEME.border.pillRadius,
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
  statusConfirmIcon: {
    opacity: 0.85,
  },
});
