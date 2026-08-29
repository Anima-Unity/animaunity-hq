import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { MedicalRecord } from '../types';

interface MedicalSummaryCardProps {
  latestVaccine?: MedicalRecord;
  nextUpcomingSchedule?: MedicalRecord | null;
}

export function MedicalSummaryCard({ latestVaccine, nextUpcomingSchedule }: MedicalSummaryCardProps) {
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const dividerColor = useThemeColor({}, 'divider');
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgInfo = useThemeColor({}, 'subtleBgInfo');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');
  const successColor = useThemeColor({}, 'success');
  const infoColor = useThemeColor({}, 'info');
  const accentColor = useThemeColor({}, 'accent');

  return (
    <View style={[styles.summaryCard, { backgroundColor: cardBg, borderColor: borderDefault }]}>
      <View style={styles.summaryItem}>
        <View style={[styles.summaryIconBox, { backgroundColor: latestVaccine ? subtleBgSuccess : subtleBgAccent }]}>
          <Ionicons
            name={latestVaccine ? 'shield-checkmark' : 'alert-circle'}
            size={18}
            color={latestVaccine ? successColor : accentColor}
          />
        </View>
        <View style={styles.summaryTextWrap}>
          <Text style={[styles.summaryLabel, { color: textSecondary }]}>STATUS VAKSIN</Text>
          <Text style={[styles.summaryValue, { color: latestVaccine ? successColor : accentColor }]}>
            {latestVaccine ? 'Up-to-Date' : 'Perlu Vaksin'}
          </Text>
        </View>
      </View>

      <View style={[styles.summaryDivider, { backgroundColor: dividerColor }]} />

      <View style={styles.summaryItem}>
        <View style={[styles.summaryIconBox, { backgroundColor: subtleBgInfo }]}>
          <Ionicons name="calendar-outline" size={18} color={infoColor} />
        </View>
        <View style={styles.summaryTextWrap}>
          <Text style={[styles.summaryLabel, { color: textSecondary }]}>JADWAL BERIKUTNYA</Text>
          <Text style={[styles.summaryValue, { color: textColor }]} numberOfLines={1}>
            {nextUpcomingSchedule?.nextDueDate || 'Belum Dijadwalkan'}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 18,
    borderWidth: 1.2,
  },
  summaryItem: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  summaryIconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryTextWrap: { flex: 1 },
  summaryDivider: { width: 1, height: 32, marginHorizontal: 10 },
  summaryLabel: { fontFamily: THEME.font.bold, fontSize: 8.5, letterSpacing: 0.4 },
  summaryValue: { fontFamily: THEME.font.bold, fontSize: 13.5, marginTop: 1 },
});
