// features/profile/components/ProfileSignOutButton.tsx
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

const TRACK_HEIGHT  = 60; // Diperlembut ke dimensi ergonomis premium
const THUMB_SIZE    = 50; // Disesuaikan proporsional terhadap tinggi track
const TRACK_PAD     = 5;
const BORDER_RADIUS = THEME.border.pillRadius; // Menggunakan bulat kapsul penuh (99px) menggantikan sudut bento kaku

export interface ProfileSignOutButtonProps {
  onLogout: () => void;
}

export function ProfileSignOutButton({ onLogout }: ProfileSignOutButtonProps) {
  // ===== MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware) =====
  const paperBg         = useThemeColor({}, 'background');
  const textColor       = useThemeColor({}, 'text');
  const accentColor     = useThemeColor({}, 'accent');       // Soft Red State
  const borderDefault   = useThemeColor({}, 'border');
  
  // Custom subtle state tokens for premium clean aesthetics
  const trackBgColor    = useThemeColor({}, 'subtleBgAccent'); 
  const trackBorder     = useThemeColor({}, 'border');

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
      tension: 140, // Mengunci nilai langsung anti-crash fisis
      friction: 14,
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
      duration: 280,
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
        }, 400);
      }, 800);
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
        if (released >= max - 4) {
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
    <View style={styles.outerWrapper}>
      <View
        style={[
          styles.track,
          {
            backgroundColor: trackBgColor,
            borderColor: trackBorder,
            borderWidth: THEME.border.width,
          },
        ]}
        onLayout={handleLayout}
      >
        {trackWidth > 0 && (() => {
          const maxPan   = getMaxPan();
          const maxThumb = getMaxThumb();

          const safeLabelEnd = Math.max(maxPan * 0.4, 1);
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
            outputRange: [accentColor, accentColor],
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
              {/* Label Latar Belakang (Friendly Casing) */}
              {isIdle && (
                <Animated.View pointerEvents="none" style={[styles.absoluteCenter, { opacity: labelOpacity }]}>
                  <Text style={[styles.labelText, { color: accentColor }]}>
                    Slide to sign out
                  </Text>
                </Animated.View>
              )}

              {/* Trail — Area konfirmasi visual yang halus */}
              {isIdle && (
                <Animated.View
                  pointerEvents="none"
                  style={{
                    position: 'absolute',
                    left: TRACK_PAD,
                    top: TRACK_PAD,
                    bottom: TRACK_PAD,
                    width: trailWidth,
                    borderRadius: BORDER_RADIUS,
                    backgroundColor: accentColor + '20',
                    overflow: 'hidden',
                    justifyContent: 'center',
                    paddingLeft: 20,
                  }}
                >
                  <Animated.Text
                    style={{
                      color: accentColor,
                      fontSize: 13,
                      fontFamily: THEME.font.bold,
                      opacity: trailTextOpacity,
                      letterSpacing: -0.2,
                    }}
                  >
                    Sign out
                  </Animated.Text>
                </Animated.View>
              )}

              {/* Tombol Geser (Symmetrical Round Thumb) */}
              <Animated.View
                {...(isIdle ? panResponder.panHandlers : {})}
                style={[
                  styles.thumb,
                  isIdle
                    ? {
                        width: THUMB_SIZE,
                        backgroundColor: accentColor,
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
                    <View style={[styles.spinnerOuter, { borderColor: 'rgba(255, 255, 255, 0.35)' }]}>
                      <View style={[styles.spinnerArc, { borderTopColor: '#FFFFFF', borderRightColor: '#FFFFFF' }]} />
                    </View>
                  </Animated.View>
                ) : (
                  <Ionicons name="log-out-outline" size={20} color="#FFFFFF" />
                )}
              </Animated.View>
            </>
          );
        })()}
      </View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - RE-DESIGNED FOR SOFT CLEAN MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  outerWrapper: {
    height: TRACK_HEIGHT,
    marginBottom: 12,
    justifyContent: 'center',
    width: '100%',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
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
    fontFamily: THEME.font.bold, // Menyingkirkan tipe font terminal monospaced kaku
    fontSize: 14,
    letterSpacing: -0.2,
  },
  thumb: {
    position: 'absolute',
    left: TRACK_PAD,
    height: THUMB_SIZE,
    borderRadius: BORDER_RADIUS, // Lingkaran sempurna mengikuti track luar
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 0,
  },
  spinnerOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  spinnerArc: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
});
