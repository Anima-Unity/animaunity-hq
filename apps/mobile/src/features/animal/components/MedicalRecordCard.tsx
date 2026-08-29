import React from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { MedicalRecord, MedicalRecordType } from '../types';

interface MedicalRecordCardProps {
  item: MedicalRecord;
  isLast: boolean;
  onDelete: (id: string) => void;
}

export function MedicalRecordCard({ item, isLast, onDelete }: MedicalRecordCardProps) {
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
  const appBackground = useThemeColor({}, 'background');

  const getBadgeConfig = (type: MedicalRecordType) => {
    switch (type) {
      case 'VACCINE':
        return { bg: subtleBgSuccess, color: successColor, label: 'VAKSINASI', icon: 'shield-checkmark' as const };
      case 'CHECKUP':
        return { bg: subtleBgInfo, color: infoColor, label: 'KONTROL RUTIN', icon: 'fitness' as const };
      case 'SURGERY':
        return { bg: subtleBgAccent, color: accentColor, label: 'STERIL / OPERASI', icon: 'medkit' as const };
      case 'WEIGHT':
        return { bg: subtleBgPrimary, color: primaryTint, label: 'TIMBANGAN', icon: 'scale' as const };
      default:
        return { bg: subtleBgPrimary, color: primaryTint, label: 'PENGOBATAN', icon: 'bandage' as const };
    }
  };

  const badge = getBadgeConfig(item.type);

  return (
    <View style={styles.timelineItem}>
      <View style={styles.timelineIndicator}>
        <View style={[styles.dot, { backgroundColor: badge.color }]} />
        {!isLast && <View style={[styles.line, { backgroundColor: borderDefault }]} />}
      </View>

      <View style={[styles.recordCard, { backgroundColor: cardBg, borderColor: borderDefault }]}>
        <View style={styles.recordCardHeader}>
          <View style={[styles.typeBadge, { backgroundColor: badge.bg }]}>
            <Ionicons name={badge.icon} size={11} color={badge.color} />
            <Text style={[styles.typeBadgeText, { color: badge.color }]}>{badge.label}</Text>
          </View>
          <View style={styles.cardHeaderRight}>
            <Text style={[styles.recordDate, { color: textSecondary }]}>{item.recordDate}</Text>
            <Pressable onPress={() => onDelete(item.id)} hitSlop={8} style={styles.deleteIconBtn}>
              <Ionicons name="trash-outline" size={14} color={accentColor} />
            </Pressable>
          </View>
        </View>

        <Text style={[styles.recordTitle, { color: textColor }]}>{item.title}</Text>

        {(item.clinicName || item.vetName) && (
          <View style={styles.clinicRow}>
            <Ionicons name="business-outline" size={12} color={textSecondary} />
            <Text style={[styles.clinicText, { color: textSecondary }]}>
              {item.clinicName || 'Klinik'}
            </Text>
            {item.vetName && (
              <>
                <Text style={[styles.clinicDot, { color: textSecondary }]}>•</Text>
                <Text style={[styles.clinicText, { color: textSecondary }]}>{item.vetName}</Text>
              </>
            )}
          </View>
        )}

        {item.weightKg !== undefined && item.weightKg !== null && (
          <View style={styles.clinicRow}>
            <Ionicons name="scale-outline" size={12} color={primaryTint} />
            <Text style={[styles.clinicText, { color: textColor }]}>
              Berat Badan: {item.weightKg} kg
            </Text>
          </View>
        )}

        {item.nextDueDate && (
          <View style={[styles.dueDatePill, { backgroundColor: subtleBgInfo }]}>
            <Ionicons name="alarm-outline" size={12} color={infoColor} />
            <Text style={[styles.dueDateText, { color: infoColor }]}>
              Jadwal Ulang: {item.nextDueDate}
            </Text>
          </View>
        )}

        {item.notes && (
          <View style={[styles.notesBox, { backgroundColor: appBackground }]}>
            <Text style={[styles.notesText, { color: textColor }]}>{item.notes}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  timelineItem: { flexDirection: 'row', gap: 10 },
  timelineIndicator: { alignItems: 'center', width: 14 },
  dot: { width: 10, height: 10, borderRadius: 5, marginTop: 6 },
  line: { flex: 1, width: 2, marginVertical: 4 },
  recordCard: {
    flex: 1,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    gap: 6,
  },
  recordCardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardHeaderRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  deleteIconBtn: { padding: 2 },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  typeBadgeText: { fontFamily: THEME.font.bold, fontSize: 9.5 },
  recordDate: { fontFamily: THEME.font.medium, fontSize: 11 },
  recordTitle: { fontFamily: THEME.font.bold, fontSize: 14 },
  clinicRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  clinicDot: { fontSize: 10 },
  clinicText: { fontFamily: THEME.font.medium, fontSize: 11.5 },
  dueDatePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginTop: 2,
  },
  dueDateText: { fontFamily: THEME.font.bold, fontSize: 10.5 },
  notesBox: { padding: 10, borderRadius: 10, marginTop: 4 },
  notesText: { fontFamily: THEME.font.regular, fontSize: 12, lineHeight: 17 },
});
