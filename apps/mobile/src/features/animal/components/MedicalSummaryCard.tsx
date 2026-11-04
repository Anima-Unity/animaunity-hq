import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Pressable,
  Animated,
  Easing,
  AccessibilityInfo,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { MedicalRecord } from '../types';

interface MedicalSummaryCardProps {
  latestVaccine?: MedicalRecord;
  nextUpcomingSchedule?: MedicalRecord | null;
  totalRecordsCount?: number;
  /** Opsional: jika diisi, kartu vaksin bisa diketuk (mis. filter ke kategori VACCINE). */
  onPressVaccine?: () => void;
  /** Opsional: jika diisi, kartu jadwal bisa diketuk. */
  onPressSchedule?: () => void;
  upcomingAppointmentText?: string | null;
  appointmentStatus?: 'PENDING' | 'CONFIRMED' | string;
}

/* Jarak waktu (hari) untuk meter urgensi: makin dekat jatuh tempo, makin penuh. */
const URGENCY_HORIZON_DAYS = 30;

function useReduceMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled().then((v) => {
      if (mounted) setReduce(v);
    });
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduce);
    return () => {
      mounted = false;
      sub.remove();
    };
  }, []);
  return reduce;
}

/** Angka yang menghitung naik (mulai dari nilai sebelumnya saat target berubah). */
function useCountUp(target: number, reduceMotion: boolean) {
  const v = useRef(new Animated.Value(0)).current;
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = v.addListener(({ value }) => setN(Math.round(value)));
    let anim: Animated.CompositeAnimation | null = null;
    if (reduceMotion) {
      v.setValue(target);
      setN(target);
    } else {
      anim = Animated.timing(v, {
        toValue: target,
        duration: 700,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      });
      anim.start();
    }
    return () => {
      v.removeListener(id);
      anim?.stop();
    };
  }, [target, reduceMotion, v]);
  return n;
}

/** Pembungkus kartu bento: bisa ditekan hanya jika onPress diberikan. */
function BentoPress({
  onPress,
  accessibilityLabel,
  children,
}: {
  onPress?: () => void;
  accessibilityLabel: string;
  children: React.ReactNode;
}) {
  const press = useRef(new Animated.Value(0)).current;
  const springTo = (toValue: number) =>
    Animated.spring(press, { toValue, tension: 140, friction: 14, useNativeDriver: true }).start();
  const scale = press.interpolate({ inputRange: [0, 1], outputRange: [1, 0.97] });

  return (
    <Animated.View style={[styles.bentoSlot, { transform: [{ scale }] }]}>
      <Pressable
        disabled={!onPress}
        onPress={() => {
          Haptics.selectionAsync();
          onPress?.();
        }}
        onPressIn={() => springTo(1)}
        onPressOut={() => springTo(0)}
        style={styles.bentoSlot}
        accessibilityRole={onPress ? 'button' : undefined}
        accessibilityLabel={accessibilityLabel}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}

export function MedicalSummaryCard({
  latestVaccine,
  nextUpcomingSchedule,
  totalRecordsCount = 0,
  onPressVaccine,
  onPressSchedule,
  upcomingAppointmentText,
  appointmentStatus,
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
  const subtleBgWarning = useThemeColor({}, 'subtleBgWarning');
  const warningColor = useThemeColor({}, 'warning');
  const accentColor = useThemeColor({}, 'accent');

  // Hitung estimasi hari tersisa
  const scheduleMeta = useMemo(() => {
    if (upcomingAppointmentText) {
      const pending = appointmentStatus === 'PENDING';
      return {
        tag: pending ? 'Menunggu' : 'Terkonfirmasi',
        isUrgent: pending,
        progress: null as number | null,
      };
    }
    if (!nextUpcomingSchedule?.nextDueDate) {
      return { tag: null, isUrgent: false, progress: null as number | null };
    }
    const target = new Date(nextUpcomingSchedule.nextDueDate).getTime();
    const now = new Date().getTime();
    const diffDays = Math.ceil((target - now) / (1000 * 60 * 60 * 24));

    // progress 0..1 untuk meter urgensi (lewat jatuh tempo / hari ini = penuh)
    const progress = Number.isFinite(diffDays)
      ? Math.min(1, Math.max(0.06, 1 - Math.max(diffDays, 0) / URGENCY_HORIZON_DAYS))
      : null;

    if (diffDays < 0) return { tag: `${Math.abs(diffDays)}h lalu`, isUrgent: true, progress };
    if (diffDays === 0) return { tag: 'Hari ini', isUrgent: true, progress };
    return { tag: `${diffDays}h lagi`, isUrgent: diffDays <= 7, progress };
  }, [nextUpcomingSchedule, upcomingAppointmentText, appointmentStatus]);

  const isVaccineActive = Boolean(latestVaccine);
  const vaccineColor = isVaccineActive ? successColor : accentColor;
  const meterColor = scheduleMeta.isUrgent ? accentColor : primaryTint;

  const displayTitle = upcomingAppointmentText
    ? 'Janji Temu Klinik'
    : nextUpcomingSchedule?.title || 'Tidak Ada Jadwal';
  const displaySubtitle =
    upcomingAppointmentText ?? (nextUpcomingSchedule?.nextDueDate || 'Semua agenda beres');

  const isPending = Boolean(upcomingAppointmentText) && appointmentStatus === 'PENDING';
  const scheduleTone = isPending ? warningColor : infoColor;
  const scheduleBg = isPending ? subtleBgWarning : subtleBgInfo;
  const scheduleIcon = isPending ? 'time-outline' : 'calendar-outline';

  /* ── Gerak ── */
  const reduceMotion = useReduceMotion();
  const count = useCountUp(totalRecordsCount, reduceMotion);

  const pulse = useRef(new Animated.Value(0)).current; // ring "live dot"
  const popVaccine = useRef(new Animated.Value(0.5)).current;
  const popSchedule = useRef(new Animated.Value(0.5)).current;
  const fill = useRef(new Animated.Value(0)).current; // meter urgensi 0..1
  const [meterW, setMeterW] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1600,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, { toValue: 0, duration: 0, useNativeDriver: true }),
        Animated.delay(600),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [reduceMotion, pulse]);

  useEffect(() => {
    if (reduceMotion) {
      popVaccine.setValue(1);
      popSchedule.setValue(1);
      return;
    }
    const anim = Animated.parallel([
      Animated.sequence([
        Animated.delay(150),
        Animated.spring(popVaccine, { toValue: 1, tension: 180, friction: 7, useNativeDriver: true }),
      ]),
      Animated.sequence([
        Animated.delay(260),
        Animated.spring(popSchedule, { toValue: 1, tension: 180, friction: 7, useNativeDriver: true }),
      ]),
    ]);
    anim.start();
    return () => anim.stop();
  }, [reduceMotion, isVaccineActive, popVaccine, popSchedule]);

  useEffect(() => {
    if (scheduleMeta.progress == null) {
      fill.setValue(0);
      return;
    }
    if (reduceMotion) {
      fill.setValue(scheduleMeta.progress);
      return;
    }
    const anim = Animated.timing(fill, {
      toValue: scheduleMeta.progress,
      duration: 800,
      delay: 350,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    anim.start();
    return () => anim.stop();
  }, [scheduleMeta.progress, reduceMotion, fill]);

  const ringScale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 2.8] });
  const ringOpacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.45, 0] });
  const meterX = fill.interpolate({ inputRange: [0, 1], outputRange: [-meterW, 0] });

  return (
    <View style={[styles.container, { backgroundColor: cardBg, borderColor: borderDefault }]}>
      {/* ── Top Micro Bar ── */}
      <View style={styles.topBar}>
        <View style={styles.badgeLabelRow}>
          <View style={styles.liveDotWrap}>
            {!reduceMotion && (
              <Animated.View
                pointerEvents="none"
                style={[
                  styles.liveRing,
                  {
                    backgroundColor: vaccineColor,
                    opacity: ringOpacity,
                    transform: [{ scale: ringScale }],
                  },
                ]}
              />
            )}
            <View style={[styles.liveDot, { backgroundColor: vaccineColor }]} />
          </View>
          <Text style={[styles.topSectionText, { color: textSecondary }]}>RINGKASAN KESEHATAN</Text>
        </View>

        <View style={[styles.countBadge, { backgroundColor: subtleBgPrimary }]}>
          <Text style={[styles.countBadgeText, { color: primaryTint }]}>{count} Tindakan</Text>
        </View>
      </View>

      {/* ── Bento 2-Column Grid ── */}
      <View style={styles.bentoGrid}>
        {/* Kolom 1: Status Vaksin */}
        <BentoPress
          onPress={onPressVaccine}
          accessibilityLabel={`Status vaksin: ${isVaccineActive ? 'aktif' : 'perlu vaksin'}`}
        >
          <View
            style={[
              styles.bentoCard,
              {
                backgroundColor: isVaccineActive ? subtleBgSuccess : subtleBgAccent,
                borderColor: isVaccineActive ? `${successColor}25` : `${accentColor}25`,
              },
            ]}
          >
            {/* Dekorasi */}
            <View pointerEvents="none" style={[styles.bubble, { backgroundColor: `${vaccineColor}20` }]} />
            <View pointerEvents="none" style={styles.watermark}>
              <Ionicons
                name={isVaccineActive ? 'shield-checkmark' : 'alert-circle'}
                size={58}
                color={vaccineColor}
              />
            </View>

            <View style={styles.cardHeader}>
              <Animated.View
                style={[
                  styles.iconWrap,
                  { backgroundColor: `${vaccineColor}20`, transform: [{ scale: popVaccine }] },
                ]}
              >
                <Ionicons
                  name={isVaccineActive ? 'shield-checkmark' : 'alert-circle'}
                  size={15}
                  color={vaccineColor}
                />
              </Animated.View>
              <Text style={[styles.statusTagText, { color: vaccineColor }]}>
                {isVaccineActive ? 'AKTIF' : 'PERLU VAKSIN'}
              </Text>
            </View>

            <View style={styles.cardContent}>
              <Text style={[styles.cardTitle, { color: textColor }]} numberOfLines={1}>
                {latestVaccine?.title || 'Belum Ada Vaksin'}
              </Text>
              <View style={styles.dateRow}>
                <Text style={[styles.cardDate, { color: textSecondary }]} numberOfLines={1}>
                  {latestVaccine ? `Log: ${latestVaccine.recordDate}` : 'Segera jadwalkan'}
                </Text>
                {onPressVaccine && (
                  <Ionicons name="chevron-forward" size={12} color={vaccineColor} />
                )}
              </View>
            </View>
          </View>
        </BentoPress>

        {/* Kolom 2: Jadwal Terdekat */}
        <BentoPress
          onPress={onPressSchedule}
          accessibilityLabel={`Jadwal terdekat: ${nextUpcomingSchedule?.title || 'tidak ada jadwal'}${
            scheduleMeta.tag ? `, ${scheduleMeta.tag}` : ''
          }`}
        >
          <View
            style={[
              styles.bentoCard,
              {
                backgroundColor: scheduleBg,
                borderColor: `${scheduleTone}25`,
              },
            ]}
          >
            {/* Dekorasi */}
            <View pointerEvents="none" style={[styles.bubble, { backgroundColor: `${scheduleTone}20` }]} />
            <View pointerEvents="none" style={styles.watermark}>
              <Ionicons name={scheduleIcon} size={58} color={scheduleTone} />
            </View>

            <View style={styles.cardHeader}>
              <Animated.View
                style={[
                  styles.iconWrap,
                  { backgroundColor: `${scheduleTone}20`, transform: [{ scale: popSchedule }] },
                ]}
              >
                <Ionicons name={scheduleIcon} size={15} color={scheduleTone} />
              </Animated.View>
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
                {displayTitle}
              </Text>
              <View style={styles.dateRow}>
                <Text style={[styles.cardDate, { color: textSecondary }]} numberOfLines={1}>
                  {displaySubtitle}
                </Text>
                {onPressSchedule && (
                  <Ionicons name="chevron-forward" size={12} color={infoColor} />
                )}
              </View>

              {/* Meter urgensi: makin penuh makin dekat jatuh tempo */}
              {scheduleMeta.progress != null && (
                <View
                  accessibilityElementsHidden
                  importantForAccessibility="no-hide-descendants"
                  onLayout={(e) => setMeterW(e.nativeEvent.layout.width)}
                  style={[styles.meterTrack, { backgroundColor: `${infoColor}20` }]}
                >
                  {meterW > 0 && (
                    <Animated.View
                      style={[
                        styles.meterFill,
                        { backgroundColor: meterColor, transform: [{ translateX: meterX }] },
                      ]}
                    />
                  )}
                </View>
              )}
            </View>
          </View>
        </BentoPress>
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
  liveDotWrap: {
    width: 6,
    height: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveRing: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 3,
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
  bentoSlot: {
    flex: 1,
  },
  bentoCard: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    padding: 10,
    justifyContent: 'space-between',
    minHeight: 104,
    overflow: 'hidden',
  },
  bubble: {
    position: 'absolute',
    top: -24,
    right: -24,
    width: 76,
    height: 76,
    borderRadius: 38,
  },
  watermark: {
    position: 'absolute',
    right: -8,
    bottom: -12,
    opacity: 0.07,
    transform: [{ rotate: '-12deg' }],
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
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
  },
  cardDate: {
    flexShrink: 1,
    fontFamily: THEME.font.medium,
    fontSize: 10.5,
  },
  meterTrack: {
    height: 3,
    borderRadius: 2,
    overflow: 'hidden',
    marginTop: 6,
  },
  meterFill: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 2,
  },
});
