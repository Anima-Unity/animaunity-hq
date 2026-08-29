import React, { useMemo } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { MedicalRecord } from '../types';

interface MedicalSummaryCardProps {
  latestVaccine?: MedicalRecord;
  nextUpcomingSchedule?: MedicalRecord | null;
  totalRecordsCount?: number;
}

export function MedicalSummaryCard({
  latestVaccine,
  nextUpcomingSchedule,
  totalRecordsCount = 0,
}: MedicalSummaryCardProps) {
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const primaryTint = useThemeColor({}, 'tint');
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgInfo = useThemeColor({}, 'subtleBgInfo');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');
  const successColor = useThemeColor({}, 'success');
  const infoColor = useThemeColor({}, 'info');
  const accentColor = useThemeColor({}, 'accent');

  // Hitung estimasi hari tersisa
  const scheduleMeta = useMemo(() => {
    if (!nextUpcomingSchedule?.nextDueDate) {
      return { tag: null, isUrgent: false };
    }
    const target = new Date(nextUpcomingSchedule.nextDueDate).getTime();
    const now = new Date().getTime();
    const diffDays = Math.ceil((target - now) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { tag: `${Math.abs(diffDays)}h lalu`, isUrgent: true };
    if (diffDays === 0) return { tag: 'Hari ini', isUrgent: true };
    return { tag: `${diffDays}h lagi`, isUrgent: diffDays <= 7 };
  }, [nextUpcomingSchedule]);

  const isVaccineActive = Boolean(latestVaccine);

  return (
    <View style={[styles.container, { backgroundColor: cardBg, borderColor: borderDefault }]}>
      {/* ── Top Micro Bar ── */}
      <View style={styles.topBar}>
        <View style={styles.badgeLabelRow}>
          <View
            style={[
              styles.liveDot,
              { backgroundColor: isVaccineActive ? successColor : accentColor },
            ]}
          />
          <Text style={[styles.topSectionText, { color: textSecondary }]}>RINGKASAN KESEHATAN</Text>
        </View>

        <View style={[styles.countBadge, { backgroundColor: subtleBgPrimary }]}>
          <Text style={[styles.countBadgeText, { color: primaryTint }]}>
            {totalRecordsCount} Tindakan
          </Text>
        </View>
      </View>

      {/* ── Bento 2-Column Grid ── */}
      <View style={styles.bentoGrid}>
        {/* Kolom 1: Status Vaksin */}
        <View
          style={[
            styles.bentoCard,
            {
              backgroundColor: isVaccineActive ? subtleBgSuccess : subtleBgAccent,
              borderColor: isVaccineActive ? `${successColor}25` : `${accentColor}25`,
            },
          ]}
        >
          <View style={styles.cardHeader}>
            <View
              style={[
                styles.iconWrap,
                { backgroundColor: isVaccineActive ? `${successColor}20` : `${accentColor}20` },
              ]}
            >
              <Ionicons
                name={isVaccineActive ? 'shield-checkmark' : 'alert-circle'}
                size={15}
                color={isVaccineActive ? successColor : accentColor}
              />
            </View>
            <Text
              style={[
                styles.statusTagText,
                { color: isVaccineActive ? successColor : accentColor },
              ]}
            >
              {isVaccineActive ? 'AKTIF' : 'PERLU VAKSIN'}
            </Text>
          </View>

          <View style={styles.cardContent}>
            <Text style={[styles.cardTitle, { color: textColor }]} numberOfLines={1}>
              {latestVaccine?.title || 'Belum Ada Vaksin'}
            </Text>
            <Text style={[styles.cardDate, { color: textSecondary }]}>
              {latestVaccine ? `Log: ${latestVaccine.recordDate}` : 'Segera jadwalkan'}
            </Text>
          </View>
        </View>

        {/* Kolom 2: Jadwal Terdekat */}
        <View
          style={[
            styles.bentoCard,
            {
              backgroundColor: subtleBgInfo,
              borderColor: `${infoColor}25`,
            },
          ]}
        >
          <View style={styles.cardHeader}>
            <View style={[styles.iconWrap, { backgroundColor: `${infoColor}20` }]}>
              <Ionicons name="calendar-outline" size={15} color={infoColor} />
            </View>
            {scheduleMeta.tag && (
              <View
                style={[
                  styles.countdownPill,
                  { backgroundColor: scheduleMeta.isUrgent ? subtleBgAccent : subtleBgPrimary },
                ]}
              >
                <Text
                  style={[
                    styles.countdownPillText,
                    { color: scheduleMeta.isUrgent ? accentColor : primaryTint },
                  ]}
                >
                  {scheduleMeta.tag}
                </Text>
              </View>
            )}
          </View>

          <View style={styles.cardContent}>
            <Text style={[styles.cardTitle, { color: textColor }]} numberOfLines={1}>
              {nextUpcomingSchedule?.title || 'Tidak Ada Jadwal'}
            </Text>
            <Text style={[styles.cardDate, { color: textSecondary }]}>
              {nextUpcomingSchedule?.nextDueDate || 'Semua agenda beres'}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 13,
    gap: 10,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 2,
  },
  badgeLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  topSectionText: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
    letterSpacing: 0.5,
  },
  countBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  countBadgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 9.5,
  },
  bentoGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  bentoCard: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    padding: 10,
    justifyContent: 'space-between',
    minHeight: 96,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconWrap: {
    width: 26,
    height: 26,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusTagText: {
    fontFamily: THEME.font.bold,
    fontSize: 8.5,
    letterSpacing: 0.3,
  },
  countdownPill: {
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 4,
  },
  countdownPillText: {
    fontFamily: THEME.font.bold,
    fontSize: 8,
  },
  cardContent: {
    marginTop: 8,
    gap: 1,
  },
  cardTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 12.5,
  },
  cardDate: {
    fontFamily: THEME.font.medium,
    fontSize: 10.5,
  },
});
