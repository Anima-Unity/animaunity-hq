import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  PanResponder,
  LayoutChangeEvent,
  Easing,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

const TRACK_HEIGHT  = 68;
const THUMB_SIZE    = 58;
const TRACK_PAD     = 5;
const BORDER_RADIUS = 22;

export interface ProfileSignOutButtonProps {
  onLogout: () => void;
}

export function ProfileSignOutButton({ onLogout }: ProfileSignOutButtonProps) {
  // ===== CENTRALIZED ACCESSIBLE TOKEN INJECTION =====
  const paperBg         = useThemeColor({}, 'background');
  const inkColor        = useThemeColor({}, 'text');
  const accentColor     = useThemeColor({}, 'accent');
  const borderColor     = useThemeColor({}, 'border');

  // Accessible Typography & Component Custom Tokens [EXTENDED]
  const textAccentColor = useThemeColor({}, 'subtleTextAccent'); 
  const trackBgColor    = useThemeColor({}, 'subtleBgAccent'); // Menggunakan landasan terpadu v1.0
  const trackBorder     = useThemeColor({}, 'textAccent');     // Border dipertegas demi aksesibilitas batas objek

  const [trackWidth, setTrackWidth] = useState(0);
  const trackWidthRef = useRef(0);

  const handleLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    trackWidthRef.current = w;
    setTrackWidth(w);
  };

  const [phase, setPhase] = useState<'idle' | 'expanding' | 'loading'>('idle');
  const phaseRef     = useRef<'idle' | 'expanding' | 'loading'>('idle');
  const hasFiredHalf = useRef(false);

  const dragX          = useRef(new Animated.Value(0)).current;
  const expandProgress = useRef(new Animated.Value(0)).current;
  const spinAnim       = useRef(new Animated.Value(0)).current;
  const spinLoop       = useRef<Animated.CompositeAnimation | null>(null);

  const getMaxPan   = () => Math.max(trackWidthRef.current - THUMB_SIZE - TRACK_PAD * 2, 0);
  const getMaxThumb = () => Math.max(trackWidthRef.current - TRACK_PAD * 2, THUMB_SIZE);

  const snapBack = () => {
    hasFiredHalf.current = false;
    Animated.spring(dragX, {
      toValue: 0,
      tension: THEME.animation?.spring?.tension ?? 140, // Diselaraskan dengan THEME config terbaru
      friction: THEME.animation?.spring?.friction ?? 14, // Diselaraskan dengan THEME config terbaru
      useNativeDriver: false,
    }).start();
  };

  const triggerExpand = (snapToMax: number) => {
    phaseRef.current = 'expanding';
    setPhase('expanding');
    dragX.setValue(snapToMax);
    expandProgress.setValue(0);

    Animated.timing(expandProgress, {
      toValue: 1,
      duration: 320,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start(() => {
      phaseRef.current = 'loading';
      setPhase('loading');

      spinAnim.setValue(0);
      spinLoop.current = Animated.loop(
        Animated.timing(spinAnim, {
          toValue: 1,
          duration: 900,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      );
      spinLoop.current.start();

      setTimeout(() => {
        onLogout();
        setTimeout(() => {
          spinLoop.current?.stop();
          phaseRef.current = 'idle';
          setPhase('idle');
          dragX.setValue(0);
          expandProgress.setValue(0);
          hasFiredHalf.current = false;
        }, 600);
      }, 900);
    });
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => phaseRef.current === 'idle',
      onMoveShouldSetPanResponder:  () => phaseRef.current === 'idle',

      onPanResponderMove: (_, gs) => {
        if (phaseRef.current !== 'idle') return;
        const max = getMaxPan();
        if (max <= 0) return;
        const clamped = Math.min(Math.max(gs.dx, 0), max);
        dragX.setValue(clamped);
        if (!hasFiredHalf.current && clamped / max >= 0.5) {
          hasFiredHalf.current = true;
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
      },

      onPanResponderRelease: (_, gs) => {
        if (phaseRef.current !== 'idle') return;
        const max = getMaxPan();
        if (max <= 0) return;
        const released = Math.min(Math.max(gs.dx, 0), max);
        if (released >= max - 2) {
          triggerExpand(max);
        } else {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          snapBack();
        }
      },

      onPanResponderTerminate: () => {
        if (phaseRef.current === 'idle') snapBack();
      },
    })
  ).current;

  const spin = spinAnim.interpolate({
    inputRange:  [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const isIdle      = phase === 'idle';
  const isExpanding = phase === 'expanding';
  const isLoading   = phase === 'loading';

  return (
    <View style={[styles.outerWrapper, { shadowColor: borderColor }]}>
      <View
        style={[
          styles.track,
          {
            backgroundColor: trackBgColor,
            borderColor: trackBorder,
            borderWidth: THEME.border.width, // Konsistensi ketebalan garis 2px sesuai arsitektur THEME
          },
        ]}
        onLayout={handleLayout}
      >
        {trackWidth > 0 && (() => {
          const maxPan   = getMaxPan();
          const maxThumb = getMaxThumb();

          const safeLabelEnd = Math.max(maxPan * 0.3, 1);
          const labelOpacity = dragX.interpolate({
            inputRange:  [0, safeLabelEnd],
            outputRange: [1, 0],
            extrapolate: 'clamp',
          });

          const expandThumbWidth = expandProgress.interpolate({
            inputRange:  [0, 1],
            outputRange: [THUMB_SIZE, maxThumb],
            extrapolate: 'clamp',
          });

          const expandTranslateX = expandProgress.interpolate({
            inputRange:  [0, 1],
            outputRange: [maxPan, 0],
            extrapolate: 'clamp',
          });

          const thumbBg = expandProgress.interpolate({
            inputRange:  [0, 1],
            outputRange: [inkColor, accentColor],
            extrapolate: 'clamp',
          });

          const trailWidth = Animated.add(dragX, new Animated.Value(THUMB_SIZE));

          const trailTextFadeStart = Math.max(maxPan * 0.35, 1);
          const trailTextFadeEnd   = Math.max(maxPan * 0.65, 2);
          const trailTextOpacity   = dragX.interpolate({
            inputRange:  [trailTextFadeStart, trailTextFadeEnd],
            outputRange: [0, 1],
            extrapolate: 'clamp',
          });

          return (
            <>
              {/* Label background — "SLIDE TO SIGN OUT" */}
              {isIdle && (
                <Animated.View
                  pointerEvents="none"
                  style={[styles.absoluteCenter, { opacity: labelOpacity }]}
                >
                  <Text style={[styles.labelText, { color: textAccentColor }]}>
                    SLIDE TO SIGN OUT
                  </Text>
                </Animated.View>
              )}

              {/* Trail — Area konfirmasi geser */}
              {isIdle && (
                <Animated.View
                  pointerEvents="none"
                  style={{
                    position: 'absolute',
                    left: TRACK_PAD,
                    top: TRACK_PAD,
                    bottom: TRACK_PAD,
                    width: trailWidth,
                    borderRadius: BORDER_RADIUS - 5,
                    backgroundColor: inkColor,
                    overflow: 'hidden',
                    justifyContent: 'center',
                    paddingLeft: 16,
                  }}
                >
                  <Animated.Text
                    style={{
                      color: paperBg,
                      fontSize: 11,
                      letterSpacing: 2.4,
                      fontFamily: THEME.font.monoBold,
                      fontWeight: '800',
                      opacity: trailTextOpacity,
                    }}
                  >
                    SIGN OUT
                  </Animated.Text>
                </Animated.View>
              )}

              {/* Thumb */}
              <Animated.View
                {...(isIdle ? panResponder.panHandlers : {})}
                style={[
                  styles.thumb,
                  isIdle
                    ? {
                        width: THUMB_SIZE,
                        backgroundColor: inkColor,
                        transform: [{ translateX: dragX }],
                        zIndex: 2,
                      }
                    : isExpanding
                    ? {
                        width: expandThumbWidth,
                        backgroundColor: thumbBg,
                        transform: [{ translateX: expandTranslateX }],
                      }
                    : {
                        width: maxThumb,
                        backgroundColor: accentColor,
                        transform: [{ translateX: 0 }],
                      },
                ]}
              >
                {isLoading ? (
                  <Animated.View style={{ transform: [{ rotate: spin }] }}>
                    <View style={[styles.spinnerOuter, { borderColor: 'rgba(255, 248, 240, 0.35)' }]}>
                      <View
                        style={[
                          styles.spinnerArc,
                          { borderTopColor: paperBg, borderRightColor: paperBg },
                        ]}
                      />
                    </View>
                  </Animated.View>
                ) : (
                  <Ionicons name="power" size={22} color={paperBg} />
                )}
              </Animated.View>
            </>
          );
        })()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerWrapper: {
    height: TRACK_HEIGHT + 10,
    marginBottom: THEME.spacing.xl,
    justifyContent: 'center',
    // [RESTORED] Mengembalikan Hard Shadow tanda tangan visual Neo-Brutalist Anima Unity
    shadowOffset: { 
      width: THEME.shadow.offset, 
      height: THEME.shadow.offset 
    },
    shadowOpacity: THEME.shadow.opacity,
    shadowRadius: 0, // Solid shadow wajib bernilai radius 0
    elevation: 4,
  },
  track: {
    height: TRACK_HEIGHT,
    borderRadius: BORDER_RADIUS,
    overflow: 'hidden',
    justifyContent: 'center',
    padding: TRACK_PAD,
  },
  absoluteCenter: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  labelText: {
    fontSize: 12,
    letterSpacing: 2.8,
    fontFamily: THEME.font.monoBold,
    fontWeight: '800',
  },
  thumb: {
    position: 'absolute',
    left: TRACK_PAD,
    height: TRACK_HEIGHT - TRACK_PAD * 2,
    borderRadius: BORDER_RADIUS - 5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    // Menghilangkan soft shadow internal thumb untuk menjaga kedatasan aset Neo-Brutalist
    elevation: 0,
  },
  spinnerOuter: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  spinnerArc: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2.5,
    borderColor: 'transparent',
  },
});
