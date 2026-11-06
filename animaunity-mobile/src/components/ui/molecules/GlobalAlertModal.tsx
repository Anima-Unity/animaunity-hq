// apps/mobile/src/components/ui/molecules/GlobalAlertModal.tsx
import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, Animated, Easing } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics'; 
import { THEME } from '@/constants/Theme';
import { useAlertStore } from '@/store/useAlertStore';
import { useThemeColor } from '@/hooks/useThemeColor';

function GlobalAlertModalContent({ onExited }: { onExited: () => void }) {
  // Ambil state dari store untuk mentrigger animasi keluar
  const { visible, type, title, message, buttons, hideAlert } = useAlertStore();

  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  
  const successColor = useThemeColor({}, 'success'); 
  const warningColor = useThemeColor({}, 'warning'); 
  const errorColor = useThemeColor({}, 'error');     
  const primaryTint = useThemeColor({}, 'tint');      

  const scaleAnim = useRef(new Animated.Value(0.95)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  // Deteksi otomatis jika layout tombol perlu beralih ke vertikal (agar teks tidak terpotong)
  const isVerticalLayout = buttons.length > 2 || buttons.some((b) => (b.text?.length || 0) > 14);

  // Logic Animasi Masuk & Keluar yang smooth
  useEffect(() => {
    if (visible) {
      // ANIMASI MASUK
      const upperType = type?.toUpperCase();
      if (upperType === 'ERROR' || upperType === 'DANGER') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      } else if (upperType === 'SUCCESS') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } else if (upperType === 'WARNING') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      } else {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      }

      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 200,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 200,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        })
      ]).start();
    } else {
      // ANIMASI KELUAR (Cegah close mendadak)
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 0.95,
          duration: 150,
          easing: Easing.in(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 150,
          easing: Easing.in(Easing.ease),
          useNativeDriver: true,
        })
      ]).start(() => {
        onExited(); // Hancurkan komponen setelah animasi selesai
      });
    }
  }, [visible, type]);

  const getAlertConfig = () => {
    const upperType = type?.toUpperCase();
    switch (upperType) {
      case 'SUCCESS':
        return { 
          color: successColor, 
          icon: 'checkmark-circle' as const,
          bgPill: successColor + '18',
          bubbleBg: successColor + '12'
        };
      case 'ERROR':
      case 'DANGER':
        return { 
          color: errorColor, 
          icon: 'alert-circle' as const,
          bgPill: errorColor + '18',
          bubbleBg: errorColor + '10'
        };
      case 'WARNING':
        return { 
          color: warningColor, 
          icon: 'warning' as const,
          bgPill: warningColor + '18',
          bubbleBg: warningColor + '12'
        };
      default: 
        return { 
          color: primaryTint, 
          icon: 'information-circle' as const,
          bgPill: primaryTint + '18',
          bubbleBg: primaryTint + '12'
        };
    }
  };

  const config = getAlertConfig();

  return (
    <Modal
      animationType="none"
      transparent={true}
      visible={true} // Modal OS selalu aktif, yang dimatikan opacity-nya
      onRequestClose={hideAlert}
      statusBarTranslucent={true} 
      hardwareAccelerated={true}
    >
      <Animated.View style={[styles.alertOverlay, { opacity: opacityAnim }]}>
        <Animated.View 
          style={[
            styles.alertCard, 
            { 
              backgroundColor: cardBg,
              borderColor: borderDefault + '30',
              transform: [{ scale: scaleAnim }],
              elevation: 0, 
            }
          ]}
        >
          {/* DECORATIVE AMBIENT BUBBLES */}
          <View 
            style={[styles.bubbleLarge, { backgroundColor: config.bubbleBg }]} 
            pointerEvents="none" 
          />
          <View 
            style={[styles.bubbleSmall, { backgroundColor: config.bubbleBg }]} 
            pointerEvents="none" 
          />

          {/* HEADER ROW */}
          <View style={styles.headerRow}>
            <View style={[styles.iconPill, { backgroundColor: config.bgPill }]}>
              <Ionicons name={config.icon} size={20} color={config.color} />
            </View>
            <Text style={[styles.alertTitle, { color: textColor }]} numberOfLines={1}>
              {title}
            </Text>
            <TouchableOpacity 
              style={styles.closeBtn} 
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                hideAlert();
              }} 
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            >
              <Ionicons name="close" size={20} color={textSecondary} />
            </TouchableOpacity>
          </View>

          {/* MESSAGE CONTENT */}
          <View style={styles.messageContainer}>
            <Text style={[styles.alertMessage, { color: textSecondary }]}>{message}</Text>
          </View>

          {/* ACTION BUTTONS */}
          <View
            style={[
              styles.actionRow,
              isVerticalLayout ? styles.actionColumn : styles.actionRowHorizontal,
            ]}
          >
            {buttons && buttons.length > 0 ? (
              buttons.map((btn: any, index: number) => {
                const isCancel = btn.style === 'cancel' || btn.variant === 'cancel';
                const isDestructive =
                  type?.toUpperCase() === 'ERROR' ||
                  btn.variant === 'danger' ||
                  btn.style === 'destructive' ||
                  btn.text.toLowerCase().includes('delete') ||
                  btn.text.toLowerCase().includes('hapus');

                let textColorStyle = primaryTint; 
                if (isCancel) textColorStyle = textSecondary; 
                else if (isDestructive) textColorStyle = errorColor; 

                return (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.actionBtn,
                      isVerticalLayout && styles.actionBtnVertical,
                    ]}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      if (btn.onPress) btn.onPress();
                      else hideAlert();
                    }}
                    activeOpacity={0.6}
                  >
                    <Text
                      style={[
                        styles.actionBtnText,
                        { color: textColorStyle },
                        isVerticalLayout && styles.actionBtnTextVertical,
                      ]}
                    >
                      {btn.text}
                    </Text>
                  </TouchableOpacity>
                );
              })
            ) : (
              <TouchableOpacity 
                style={styles.actionBtn}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  hideAlert();
                }}
                activeOpacity={0.6}
              >
                <Text style={[styles.actionBtnText, { color: primaryTint }]}>Dismiss</Text>
              </TouchableOpacity>
            )}
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

// Wrapper untuk mengontrol siklus hidup (Mount/Unmount) dari luar
export function GlobalAlertModal() {
  const visible = useAlertStore((state) => state.visible);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Mount komponen jika store meminta show
    if (visible) setIsMounted(true);
  }, [visible]);

  // Jika belum dimount, jangan render apapun
  if (!isMounted) return null;

  return <GlobalAlertModalContent onExited={() => setIsMounted(false)} />;
}

const styles = StyleSheet.create({
  alertOverlay: { 
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.45)', 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 24,
    zIndex: 99999,
  },
  alertCard: { 
    width: '100%', 
    maxWidth: 340, 
    padding: 20, 
    borderRadius: 18, 
    borderWidth: 1, 
    position: 'relative',
    overflow: 'hidden', // Menjaga elemen dekoratif tetap berada di dalam radius melengkung modal
  },
  bubbleLarge: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    top: -40,
    right: -30,
  },
  bubbleSmall: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    top: 25,
    right: 40,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    zIndex: 2,
  },
  iconPill: {
    width: 32,
    height: 32,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  alertTitle: { 
    flex: 1, 
    fontFamily: THEME.font.bold, 
    fontSize: 17, 
    letterSpacing: -0.3, 
  },
  closeBtn: {
    padding: 4,
    marginLeft: 6,
  },
  messageContainer: {
    marginBottom: 20,
    zIndex: 2,
  },
  alertMessage: { 
    fontFamily: THEME.font.regular, 
    fontSize: 13.5, 
    lineHeight: 19, 
  },
  actionRow: {
    width: '100%',
    zIndex: 2,
  },
  actionRowHorizontal: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 16,
    flexWrap: 'wrap',
  },
  actionColumn: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: 10,
  },
  actionBtn: { 
    paddingVertical: 6, 
    paddingHorizontal: 8, 
  },
  actionBtnVertical: {
    width: '100%',
    alignItems: 'flex-end',
    paddingVertical: 6,
  },
  actionBtnText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 14, 
    letterSpacing: -0.2,
  },
  actionBtnTextVertical: {
    textAlign: 'right',
  },
});
