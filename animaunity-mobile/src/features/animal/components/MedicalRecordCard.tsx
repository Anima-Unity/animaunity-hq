import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Pressable,
  Animated,
  Easing,
  PanResponder,
  AccessibilityInfo,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { MedicalRecord, MedicalRecordType } from '../types';

/* ═══════════════════════════════════════════════════════════════
   REDESIGN NOTES
   • Props, token (THEME, useThemeColor) dan semua elemen lama tetap ada.
   • Baru: swipe kiri untuk membuka aksi "Hapus" (tombol trash di header tetap ada),
     kartu masuk dengan fade + naik halus, chevron berputar, node timeline berdenyut
     saat kartu dibuka/ditutup, catatan bisa disalin (long-press) saat terbuka penuh.
   • Reduce Motion dibaca sekali secara global (bukan per kartu) dan dihormati semua animasi.
   • Tanpa dependency baru: hanya Animated, PanResponder, dan expo-haptics.
═══════════════════════════════════════════════════════════════ */

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

/** Catatan lebih panjang dari ini dilipat (2 baris) dan bisa dibuka dengan ketukan. */
const NOTES_PREVIEW_CHARS = 90;
const DANGER = '#EF4444';

/** Lebar aksi swipe dan jarak kartu saat terbuka (ada jeda 8px agar tidak menempel). */
const ACTION_W = 84;
const OPEN_X = ACTION_W + 8;

/* Reduce Motion: satu listener global, nilai sinkron di handler. */
let reduceMotion = false;
const reduceMotionReady = AccessibilityInfo.isReduceMotionEnabled().then((v) => {
  reduceMotion = v;
});
AccessibilityInfo.addEventListener('reduceMotionChanged', (v) => {
  reduceMotion = v;
});

interface MedicalRecordCardProps {
  item: MedicalRecord;
  isLast: boolean;
  onDelete: (id: string) => void;
}

export const MedicalRecordCard = React.memo(function MedicalRecordCard({
  item,
  isLast,
  onDelete,
}: MedicalRecordCardProps) {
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

  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false); // aksi swipe terbuka

  const press = useRef(new Animated.Value(0)).current; // 0 = diam, 1 = ditekan
  const nodePop = useRef(new Animated.Value(0.4)).current;
  const enter = useRef(new Animated.Value(0)).current;
  const chevron = useRef(new Animated.Value(0)).current;
  const swipeX = useRef(new Animated.Value(0)).current;
  const openRef = useRef(false);
  const crossed = useRef(false);
  const didMount = useRef(false);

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
  const canExpand = Boolean(item.notes && item.notes.length > NOTES_PREVIEW_CHARS);

  /* Masuk: kartu fade + naik halus, node timeline "muncul" dengan pegas kecil */
  useEffect(() => {
    let cancelled = false;
    const anim = Animated.parallel([
      Animated.timing(enter, {
        toValue: 1,
        duration: 320,
        delay: 60,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.delay(180),
        Animated.spring(nodePop, { toValue: 1, tension: 180, friction: 8, useNativeDriver: true }),
      ]),
    ]);
    reduceMotionReady.then(() => {
      if (cancelled) return;
      if (reduceMotion) {
        enter.setValue(1);
        nodePop.setValue(1);
      } else {
        anim.start();
      }
    });
    return () => {
      cancelled = true;
      anim.stop();
    };
  }, [enter, nodePop]);

  /* Buka/tutup: chevron berputar + node timeline berdenyut sekali */
  useEffect(() => {
    Animated.timing(chevron, {
      toValue: expanded ? 1 : 0,
      duration: reduceMotion ? 0 : 200,
      useNativeDriver: true,
    }).start();

    if (!didMount.current) {
      didMount.current = true;
      return;
    }
    if (reduceMotion) return;
    Animated.sequence([
      Animated.timing(nodePop, { toValue: 1.3, duration: 120, useNativeDriver: true }),
      Animated.spring(nodePop, { toValue: 1, tension: 200, friction: 8, useNativeDriver: true }),
    ]).start();
  }, [expanded, chevron, nodePop]);

  const springTo = (toValue: number) =>
    Animated.spring(press, { toValue, tension: 140, friction: 14, useNativeDriver: true }).start();

  const toggleExpanded = () => {
    Haptics.selectionAsync();
    if (!reduceMotion) {
      LayoutAnimation.configureNext(
        LayoutAnimation.create(200, LayoutAnimation.Types.easeInEaseOut, LayoutAnimation.Properties.opacity)
      );
    }
    setExpanded((v) => !v);
  };

  /* ── Swipe kiri: buka / tutup aksi Hapus ── */
  const settle = useCallback(
    (to: number) => {
      openRef.current = to !== 0;
      setOpen(to !== 0);
      if (reduceMotion) {
        swipeX.setValue(to);
        return;
      }
      Animated.spring(swipeX, { toValue: to, tension: 170, friction: 20, useNativeDriver: true }).start();
    },
    [swipeX]
  );

  const pan = useMemo(
    () =>
      PanResponder.create({
        // Hanya gerakan horizontal yang jelas; scroll vertikal list tidak terganggu
        onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 10 && Math.abs(g.dx) > Math.abs(g.dy) * 1.8,
        onPanResponderGrant: () => {
          swipeX.stopAnimation();
        },
        onPanResponderMove: (_, g) => {
          const base = openRef.current ? -OPEN_X : 0;
          const raw = Math.min(0, base + g.dx);
          // Resistensi saat ditarik melewati batas
          const x = raw < -OPEN_X ? -OPEN_X + (raw + OPEN_X) * 0.25 : raw;
          swipeX.setValue(x);
          const past = raw < -OPEN_X * 0.5;
          if (past !== crossed.current) {
            crossed.current = past;
            Haptics.selectionAsync();
          }
        },
        onPanResponderRelease: (_, g) => {
          const base = openRef.current ? -OPEN_X : 0;
          const end = base + g.dx;
          crossed.current = false;
          const shouldOpen = g.vx < -0.6 ? true : g.vx > 0.6 ? false : end < -OPEN_X * 0.5;
          settle(shouldOpen ? -OPEN_X : 0);
        },
        onPanResponderTerminate: () => {
          crossed.current = false;
          settle(openRef.current ? -OPEN_X : 0);
        },
      }),
    [settle, swipeX]
  );

  const handleHeaderDelete = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onDelete(item.id);
  };

  const handleSwipeDelete = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onDelete(item.id);
    settle(0); // jika parent meminta konfirmasi lalu dibatalkan, kartu kembali menutup
  };

  const handleCardPress = () => {
    if (openRef.current) {
      settle(0);
      return;
    }
    toggleExpanded();
  };

  const cardScale = press.interpolate({ inputRange: [0, 1], outputRange: [1, 0.985] });
  const enterY = enter.interpolate({ inputRange: [0, 1], outputRange: [12, 0] });
  const chevronRotate = chevron.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const actionOpacity = swipeX.interpolate({
    inputRange: [-OPEN_X, -12, 0],
    outputRange: [1, 0.6, 0],
    extrapolate: 'clamp',
  });
  const actionScale = swipeX.interpolate({
    inputRange: [-OPEN_X, 0],
    outputRange: [1, 0.7],
    extrapolate: 'clamp',
  });

  const interactive = canExpand || open;

  return (
    <View style={styles.timelineItem}>
      {/* ── Timeline Track & Node ── */}
      <View style={styles.timelineIndicator}>
        <Animated.View
          style={[
            styles.nodeHalo,
            {
              backgroundColor: `${badge.color}${expanded ? '28' : '15'}`,
              transform: [{ scale: nodePop }],
            },
          ]}
        >
          <View style={[styles.nodeCore, { backgroundColor: badge.color }]} />
        </Animated.View>
        {!isLast && <View style={[styles.trackLine, { backgroundColor: borderDefault }]} />}
      </View>

      {/* ── Main SaaS Card ── */}
      <Animated.View style={[styles.cardWrap, { opacity: enter, transform: [{ translateY: enterY }] }]}>
        {/* Aksi swipe: berada di belakang kartu */}
        <Animated.View
          style={[styles.swipeAction, { opacity: actionOpacity }]}
          pointerEvents={open ? 'auto' : 'none'}
          accessibilityElementsHidden={!open}
          importantForAccessibility={open ? 'yes' : 'no-hide-descendants'}
        >
          <Pressable
            onPress={handleSwipeDelete}
            style={styles.swipeActionBtn}
            accessibilityRole="button"
            accessibilityLabel={`Hapus catatan ${item.title}`}
          >
            <Animated.View style={[styles.swipeActionInner, { transform: [{ scale: actionScale }] }]}>
              <Ionicons name="trash" size={18} color="#FFFFFF" />
              <Text style={styles.swipeActionText}>Hapus</Text>
            </Animated.View>
          </Pressable>
        </Animated.View>

        <Animated.View style={{ transform: [{ translateX: swipeX }, { scale: cardScale }] }} {...pan.panHandlers}>
          <Pressable
            onPress={handleCardPress}
            onPressIn={() => interactive && springTo(1)}
            onPressOut={() => interactive && springTo(0)}
            disabled={!interactive}
            accessibilityRole={canExpand ? 'button' : undefined}
            accessibilityState={canExpand ? { expanded } : undefined}
            accessibilityHint={canExpand ? 'Ketuk untuk menampilkan atau menyembunyikan catatan lengkap' : undefined}
          >
            <View style={[styles.recordCard, { backgroundColor: cardBg, borderColor: borderDefault }]}>
              {/* Dekorasi: aksen warna tipe + gelembung lembut */}
              <View pointerEvents="none" style={[styles.bubble, { backgroundColor: badge.bg }]} />
              <View pointerEvents="none" style={[styles.accentBar, { backgroundColor: badge.color }]} />

              {/* Header: Type Badge, Date, Delete Action */}
              <View style={styles.cardHeader}>
                <View style={[styles.typeBadge, { backgroundColor: badge.bg, borderColor: `${badge.color}25` }]}>
                  <Ionicons name={badge.icon} size={11} color={badge.color} />
                  <Text style={[styles.typeBadgeText, { color: badge.color }]} numberOfLines={1}>
                    {badge.label}
                  </Text>
                </View>

                <View style={styles.headerRight}>
                  <View style={[styles.dateChip, { backgroundColor: appBackground }]}>
                    <Ionicons name="time-outline" size={10.5} color={textSecondary} />
                    <Text style={[styles.recordDate, { color: textSecondary }]}>{item.recordDate}</Text>
                  </View>

                  <Pressable
                    onPress={handleHeaderDelete}
                    hitSlop={10}
                    style={({ pressed }) => [
                      styles.deleteBtn,
                      { backgroundColor: pressed ? `${DANGER}18` : 'transparent' },
                    ]}
                    accessibilityRole="button"
                    accessibilityLabel={`Hapus catatan ${item.title}`}
                  >
                    {({ pressed }) => (
                      <Ionicons
                        name={pressed ? 'trash' : 'trash-outline'}
                        size={14}
                        color={pressed ? DANGER : textSecondary}
                      />
                    )}
                  </Pressable>
                </View>
              </View>

              {/* Action Title */}
              <Text style={[styles.recordTitle, { color: textColor }]}>{item.title}</Text>

              {/* Metadata Grid (Clinic, Doctor, Weight) */}
              {(!!item.clinicName || !!item.vetName || (item.weightKg !== undefined && item.weightKg !== null)) && (
                <View style={styles.metaWrap}>
                  {!!item.clinicName && (
                    <View style={[styles.metaPill, { backgroundColor: appBackground, borderColor: borderDefault }]}>
                      <Ionicons name="business-outline" size={11} color={textSecondary} />
                      <Text style={[styles.metaPillText, { color: textColor }]} numberOfLines={1}>
                        {item.clinicName}
                      </Text>
                    </View>
                  )}

                  {!!item.vetName && (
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
              {!!item.nextDueDate && (
                <View style={[styles.scheduleBanner, { backgroundColor: subtleBgInfo, borderColor: `${infoColor}20` }]}>
                  <View style={styles.scheduleBannerLeft}>
                    <View style={[styles.scheduleIconTile, { backgroundColor: `${infoColor}20` }]}>
                      <Ionicons name="calendar-outline" size={12} color={infoColor} />
                    </View>
                    <Text style={[styles.scheduleLabel, { color: infoColor }]}>Jadwal Ulang</Text>
                  </View>
                  <Text style={[styles.scheduleValue, { color: textColor }]}>{item.nextDueDate}</Text>
                </View>
              )}

              {/* Clinical Notes Box (dilipat jika panjang) */}
              {!!item.notes && (
                <View
                  style={[
                    styles.notesContainer,
                    {
                      backgroundColor: appBackground,
                      borderColor: borderDefault,
                      borderLeftColor: badge.color,
                    },
                  ]}
                >
                  <Ionicons name="chatbox-ellipses-outline" size={12} color={textSecondary} style={styles.notesIcon} />
                  <Text
                    style={[styles.notesText, { color: textColor }]}
                    numberOfLines={canExpand && !expanded ? 2 : undefined}
                    selectable={!canExpand || expanded}
                  >
                    {item.notes}
                  </Text>
                </View>
              )}

              {canExpand && (
                <View style={styles.expandRow}>
                  <Text style={[styles.expandText, { color: primaryTint }]}>
                    {expanded ? 'Tampilkan lebih sedikit' : 'Selengkapnya'}
                  </Text>
                  <Animated.View style={{ transform: [{ rotate: chevronRotate }] }}>
                    <Ionicons name="chevron-down" size={12} color={primaryTint} />
                  </Animated.View>
                </View>
              )}
            </View>
          </Pressable>
        </Animated.View>
      </Animated.View>
    </View>
  );
});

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
  cardWrap: {
    flex: 1,
  },
  swipeAction: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: ACTION_W,
    borderRadius: 16,
    backgroundColor: DANGER,
    overflow: 'hidden',
  },
  swipeActionBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  swipeActionInner: {
    alignItems: 'center',
    gap: 3,
  },
  swipeActionText: {
    fontFamily: THEME.font.bold,
    fontSize: 10.5,
    color: '#FFFFFF',
  },
  recordCard: {
    padding: 13,
    paddingLeft: 15,
    borderRadius: 16,
    borderWidth: 1,
    gap: 8,
    overflow: 'hidden',
  },
  bubble: {
    position: 'absolute',
    top: -30,
    right: -30,
    width: 90,
    height: 90,
    borderRadius: 45,
    opacity: 0.7,
  },
  accentBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    gap: 4.5,
    paddingHorizontal: 7.5,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 0.8,
  },
  typeBadgeText: {
    flexShrink: 1,
    fontFamily: THEME.font.bold,
    fontSize: 9,
    letterSpacing: 0.3,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 0,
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
    width: 26,
    height: 26,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recordTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 14,
    lineHeight: 19,
    letterSpacing: -0.2,
  },
  metaWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  metaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    maxWidth: '100%',
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 3.5,
    borderRadius: 6,
    borderWidth: 0.8,
  },
  metaPillText: {
    flexShrink: 1,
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
    gap: 6,
  },
  scheduleIconTile: {
    width: 20,
    height: 20,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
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
    borderLeftWidth: 2.5,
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
  expandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 3,
    marginTop: -2,
  },
  expandText: {
    fontFamily: THEME.font.bold,
    fontSize: 10.5,
  },
});
