import React from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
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
        return { bg: subtleBgAccent, color: accentColor, label: 'OPERASI / STERIL', icon: 'medkit' as const };
      case 'WEIGHT':
        return { bg: subtleBgPrimary, color: primaryTint, label: 'TIMBANGAN', icon: 'scale' as const };
      default:
        return { bg: subtleBgPrimary, color: primaryTint, label: 'PENGOBATAN', icon: 'bandage' as const };
    }
  };

  const badge = getBadgeConfig(item.type);

  return (
    <View style={styles.timelineItem}>
      {/* ── Timeline Track & Node ── */}
      <View style={styles.timelineIndicator}>
        <View style={[styles.nodeHalo, { backgroundColor: `${badge.color}15` }]}>
          <View style={[styles.nodeCore, { backgroundColor: badge.color }]} />
        </View>
        {!isLast && <View style={[styles.trackLine, { backgroundColor: borderDefault }]} />}
      </View>

      {/* ── Main SaaS Card ── */}
      <View style={[styles.recordCard, { backgroundColor: cardBg, borderColor: borderDefault }]}>
        {/* Header: Type Badge, Date, Delete Action */}
        <View style={styles.cardHeader}>
          <View style={[styles.typeBadge, { backgroundColor: badge.bg, borderColor: `${badge.color}25` }]}>
            <Ionicons name={badge.icon} size={11} color={badge.color} />
            <Text style={[styles.typeBadgeText, { color: badge.color }]}>{badge.label}</Text>
          </View>

          <View style={styles.headerRight}>
            <View style={[styles.dateChip, { backgroundColor: appBackground }]}>
              <Ionicons name="time-outline" size={10.5} color={textSecondary} />
              <Text style={[styles.recordDate, { color: textSecondary }]}>{item.recordDate}</Text>
            </View>

            <Pressable
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                onDelete(item.id);
              }}
              hitSlop={10}
              style={styles.deleteBtn}
            >
              <Ionicons name="trash-outline" size={13.5} color={textSecondary} />
            </Pressable>
          </View>
        </View>

        {/* Action Title */}
        <Text style={[styles.recordTitle, { color: textColor }]}>{item.title}</Text>

        {/* Metadata Grid (Clinic, Doctor, Weight) */}
        {(item.clinicName || item.vetName || (item.weightKg !== undefined && item.weightKg !== null)) && (
          <View style={styles.metaWrap}>
            {item.clinicName && (
              <View style={[styles.metaPill, { backgroundColor: appBackground, borderColor: borderDefault }]}>
                <Ionicons name="business-outline" size={11} color={textSecondary} />
                <Text style={[styles.metaPillText, { color: textColor }]} numberOfLines={1}>
                  {item.clinicName}
                </Text>
              </View>
            )}

            {item.vetName && (
              <View style={[styles.metaPill, { backgroundColor: appBackground, borderColor: borderDefault }]}>
                <Ionicons name="person-outline" size={11} color={textSecondary} />
                <Text style={[styles.metaPillText, { color: textSecondary }]} numberOfLines={1}>
                  {item.vetName}
                </Text>
              </View>
            )}

            {item.weightKg !== undefined && item.weightKg !== null && (
              <View style={[styles.metaPill, { backgroundColor: subtleBgPrimary, borderColor: `${primaryTint}25` }]}>
                <Ionicons name="scale-outline" size={11} color={primaryTint} />
                <Text style={[styles.metaPillText, { color: primaryTint, fontFamily: THEME.font.bold }]}>
                  {item.weightKg} kg
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Next Due Date Schedule Banner */}
        {item.nextDueDate && (
          <View style={[styles.scheduleBanner, { backgroundColor: subtleBgInfo, borderColor: `${infoColor}20` }]}>
            <View style={styles.scheduleBannerLeft}>
              <Ionicons name="calendar-outline" size={12} color={infoColor} />
              <Text style={[styles.scheduleLabel, { color: infoColor }]}>Jadwal Ulang</Text>
            </View>
            <Text style={[styles.scheduleValue, { color: textColor }]}>{item.nextDueDate}</Text>
          </View>
        )}

        {/* Clinical Notes Box */}
        {item.notes && (
          <View style={[styles.notesContainer, { backgroundColor: appBackground, borderColor: borderDefault }]}>
            <Ionicons name="chatbox-ellipses-outline" size={12} color={textSecondary} style={styles.notesIcon} />
            <Text style={[styles.notesText, { color: textColor }]}>{item.notes}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  timelineItem: {
    flexDirection: 'row',
    gap: 12,
  },
  timelineIndicator: {
    alignItems: 'center',
    width: 18,
  },
  nodeHalo: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  nodeCore: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  trackLine: {
    flex: 1,
    width: 1.5,
    marginVertical: 4,
  },
  recordCard: {
    flex: 1,
    padding: 13,
    borderRadius: 16,
    borderWidth: 1,
    gap: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4.5,
    paddingHorizontal: 7.5,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 0.8,
  },
  typeBadgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 9,
    letterSpacing: 0.3,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dateChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3.5,
    paddingHorizontal: 6,
    paddingVertical: 2.5,
    borderRadius: 5,
  },
  recordDate: {
    fontFamily: THEME.font.medium,
    fontSize: 10,
  },
  deleteBtn: {
    padding: 3,
  },
  recordTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 13.5,
    lineHeight: 18,
  },
  metaWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  metaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 3.5,
    borderRadius: 6,
    borderWidth: 0.8,
  },
  metaPillText: {
    fontFamily: THEME.font.medium,
    fontSize: 10.5,
  },
  scheduleBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 9,
    paddingVertical: 5.5,
    borderRadius: 8,
    borderWidth: 0.8,
  },
  scheduleBannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  scheduleLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 10,
  },
  scheduleValue: {
    fontFamily: THEME.font.bold,
    fontSize: 10.5,
  },
  notesContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    padding: 8.5,
    borderRadius: 8,
    borderWidth: 0.8,
  },
  notesIcon: {
    marginTop: 1,
  },
  notesText: {
    flex: 1,
    fontFamily: THEME.font.regular,
    fontSize: 11.5,
    lineHeight: 16,
  },
});
