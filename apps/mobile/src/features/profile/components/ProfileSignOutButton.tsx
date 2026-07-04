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
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

// Internal Absolute Aliases Imports
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

// Configuration Design Tokens
const TRACK_HEIGHT = 52; 
const THUMB_SIZE = 42; 
const TRACK_PAD = 4;
const BORDER_RADIUS = THEME.border.smallRadius - 2; 

export interface ProfileSignOutButtonProps {
  onLogout: () => void;
}

type ButtonPhase = 'idle' | 'expanding' | 'loading';

// ✅ KUNCI PERBAIKAN: Menggunakan nama komponen 'ProfileSignOutButton' sesuai ekspektasi berkas profile.tsx Anda
export const ProfileSignOutButton: React.FC<ProfileSignOutButtonProps> = ({ onLogout }) => {
  
  // ===== MASTER ADAPTIVE DESIGN TOKENS (Enterprise Object Mapping) =====
  const colors = {
    text: useThemeColor({}, 'text'),
    accent: useThemeColor({}, 'accent'),       
    textSecondary: useThemeColor({}, 'textSecondary'),
    border: useThemeColor({}, 'border'),
    paperBg: useThemeColor({}, 'background'),
    cardBg: useThemeColor({}, 'card'),
  };

  const [trackWidth, setTrackWidth] = useState<number>(0);
  const trackWidthRef = useRef<number>(0);

  const [phase, setPhase] = useState<ButtonPhase>('idle');
  const phaseRef = useRef<ButtonPhase>('idle');
  const hasFiredHalf = useRef<boolean>(false);

  const dragX = useRef<Animated.Value>(new Animated.Value(0)).current;
  const expandProgress = useRef<Animated.Value>(new Animated.Value(0)).current;

  const handleLayout = (e: LayoutChangeEvent): void => {
    const w = e.nativeEvent.layout.width;
    trackWidthRef.current = w;
    setTrackWidth(w);
  };

  const getMaxPan = (): number => Math.max(trackWidthRef.current - THUMB_SIZE - TRACK_PAD * 2, 0);
  const getMaxThumb = (): number => Math.max(trackWidthRef.current - TRACK_PAD * 2, THUMB_SIZE);

  const snapBack = (): void => {
    hasFiredHalf.current = false;
    Animated.spring(dragX, {
      toValue: 0,
      tension: 140,
      friction: 14,
      useNativeDriver: false,
    }).start();
  };

  const triggerExpand = (snapToMax: number): void => {
    phaseRef.current = 'expanding';
    setPhase('expanding');
    dragX.setValue(snapToMax);
    expandProgress.setValue(0);

    Animated.timing(expandProgress, {
      toValue: 1,
      duration: 240,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start(() => {
      phaseRef.current = 'loading';
      setPhase('loading');

      setTimeout(() => {
        onLogout();
        setTimeout(() => {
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

  const isIdle      = phase === 'idle';
  const isExpanding = phase === 'expanding';
  const isLoading   = phase === 'loading';

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.track,
          {
            backgroundColor: colors.cardBg,
            borderColor: colors.border + '40',
            borderWidth: 1,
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

          const trailWidth = Animated.add(dragX, new Animated.Value(THUMB_SIZE));

          const trailTextFadeStart = Math.max(maxPan * 0.35, 1);
          const trailTextFadeEnd   = Math.max(maxPan * 0.65, 2);
          const trailTextOpacity = dragX.interpolate({
            inputRange:  [trailTextFadeStart, trailTextFadeEnd],
            outputRange: [0, 1],
            extrapolate: 'clamp',
          });

          return (
            <>
              {/* ================= STANDARD ENTERPRISE BACKGROUND TEXT ================= */}
              {isIdle && (
                <Animated.View pointerEvents="none" style={[styles.absoluteCenter, { opacity: labelOpacity }]}>
                  <Text style={[styles.labelText, { color: colors.textSecondary }]}>
                    Slide to sign out
                  </Text>
                </Animated.View>
              )}

              {/* ================= ACTIVE SLIDE TRAIL ================= */}
              {isIdle && (
                <Animated.View
                  pointerEvents="none"
                  style={{
                    position: 'absolute',
                    left: TRACK_PAD,
                    top: TRACK_PAD,
                    bottom: TRACK_PAD,
                    width: trailWidth,
                    borderRadius: BORDER_RADIUS - 2,
                    backgroundColor: colors.accent + '10',
                    overflow: 'hidden',
                    justifyContent: 'center',
                    paddingLeft: 14,
                  }}
                >
                  <Animated.Text
                    style={{
                      color: colors.accent,
                      fontSize: 13,
                      fontFamily: THEME.font.bold,
                      opacity: trailTextOpacity,
                      letterSpacing: -0.2,
                    }}
                  >
                    Signing out
                  </Animated.Text>
                </Animated.View>
              )}

              {/* ================= SLIDER THUMB ================= */}
              <Animated.View
                {...(isIdle ? panResponder.panHandlers : {})}
                style={[
                  styles.thumb,
                  isIdle
                    ? {
                        width: THUMB_SIZE,
                        backgroundColor: colors.accent,
                        transform: [{ translateX: dragX }],
                        zIndex: 2,
                      }
                    : isExpanding
                    ? {
                        width: expandThumbWidth,
                        backgroundColor: colors.accent,
                        transform: [{ translateX: expandTranslateX }],
                      }
                    : {
                        width: maxThumb,
                        backgroundColor: colors.accent,
                        transform: [{ translateX: 0 }],
                      },
                ]}
              >
                {isLoading ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <Ionicons name="log-out-outline" size={18} color="#FFFFFF" />
                )}
              </Animated.View>
            </>
          );
        })()}
      </View>
    </View>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    height: TRACK_HEIGHT,
    marginBottom: 16,
    justifyContent: 'center',
    width: '100%',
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
    fontFamily: THEME.font.regular, 
    fontSize: 14,
    letterSpacing: -0.2,
  },
  thumb: {
    position: 'absolute',
    left: TRACK_PAD,
    height: THUMB_SIZE,
    borderRadius: BORDER_RADIUS - 2, 
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
