// features/home/components/NotifDropdown.tsx
import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  Modal,
  Pressable,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useNotificationStore } from '@/store/useNotificationStore';

// ✅ AKTIFKAN LAYOUT ANIMATION UNTUK ANDROID
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface NotifDropdownProps {
  visible: boolean;
  onClose: () => void;
  onViewAll: () => void;
  animValue: Animated.Value;
  topOffset: number;
}

export function NotifDropdown({
  visible,
  onClose,
  onViewAll,
  animValue,
  topOffset,
}: NotifDropdownProps) {
  const router = useRouter();

  const allNotifications = useNotificationStore((state) => state.notifications);
  const unreadCount = useNotificationStore((state) => state.getUnreadCount());
  
  const previewNotifs = allNotifications.slice(0, 5);

  // ✅ MAGIC EFFECT: Animasi otomatis saat array notifikasi bertambah/berubah
  useEffect(() => {
    if (visible) {
      // Menggunakan konfigurasi animasi pegas (spring) lembut agar terasa premium
      const customAnim = {
        duration: 350,
        create: { type: LayoutAnimation.Types.easeInEaseOut, property: LayoutAnimation.Properties.opacity },
        update: { type: LayoutAnimation.Types.spring, springDamping: 0.8 },
        delete: { type: LayoutAnimation.Types.easeInEaseOut, property: LayoutAnimation.Properties.opacity },
      };
      LayoutAnimation.configureNext(customAnim);
    }
  }, [allNotifications.length, visible]);

  const cardBg            = useThemeColor({}, 'card');
  const textColor         = useThemeColor({}, 'text');
  const textSecondary     = useThemeColor({}, 'textSecondary');
  const borderDefault     = useThemeColor({}, 'border');
  const primaryTint       = useThemeColor({}, 'tint');       
  const accentColor       = useThemeColor({}, 'accent');       
  const subtleBgPrimary   = useThemeColor({}, 'subtleBgPrimary'); 

  const colorMap = {
    accent:    useThemeColor({}, 'accent'),
    success:   useThemeColor({}, 'success'),
    info:      useThemeColor({}, 'info'),
    secondary: useThemeColor({}, 'secondary'),
    warning:   useThemeColor({}, 'warning'),
  };

  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable style={styles.modalBackdrop} onPress={onClose} />
      
      <Animated.View
        style={[
          styles.panel,
          {
            backgroundColor: cardBg,
            borderColor: borderDefault,
            borderWidth: THEME.border.width,
            top: topOffset + 8,
            opacity: animValue,
            shadowColor: THEME.shadow.darkColor,
            shadowOffset: THEME.shadow.iosOffset,
            shadowOpacity: THEME.shadow.opacity * 2.5,
            shadowRadius: THEME.shadow.radius,
            transform: [
              {
                translateY: animValue.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-8, 0],
                }),
              },
            ],
          },
        ]}
        pointerEvents="auto"
      >
        <View style={styles.panelHeader}>
          <View style={styles.panelTitleRow}>
            <Text style={[styles.panelTitle, { color: textColor }]}>Notifications</Text>
            {unreadCount > 0 && (
              <View style={[styles.unreadBadge, { backgroundColor: accentColor }]}>
                <Text style={styles.unreadCount}>{unreadCount > 99 ? '99+' : unreadCount}</Text>
              </View>
            )}
          </View>
          <Pressable onPress={onClose} hitSlop={12}>
            <Ionicons name="close" size={18} color={textSecondary} />
          </Pressable>
        </View>

        <View style={[styles.divider, { backgroundColor: borderDefault, opacity: 0.5 }]} />

        <ScrollView showsVerticalScrollIndicator={false} style={styles.notifScroll}>
          {previewNotifs.length === 0 ? (
            <View style={styles.emptyWrap}>
              <Text style={[styles.emptyText, { color: textSecondary }]}>Belum ada notifikasi</Text>
            </View>
          ) : (
            previewNotifs.map((notif, index) => {
              const currentBrandColor = colorMap[notif.themeKey];
              
              return (
                <Pressable
                  key={notif.id}
                  style={[
                    styles.notifItem,
                    notif.unread && { backgroundColor: subtleBgPrimary },
                    index === previewNotifs.length - 1 && { borderBottomWidth: 0 },
                    { borderBottomColor: borderDefault },
                  ]}
                  onPress={() => {
                    onClose();
                  }}
                >
                  <View style={[styles.notifIconWrap, { backgroundColor: currentBrandColor + '15' }]}>
                    <Ionicons name={notif.icon} size={15} color={currentBrandColor} />
                  </View>
                  
                  <View style={styles.notifContent}>
                    <View style={styles.notifTopRow}>
                      <Text style={[styles.notifTitle, { color: textColor }]} numberOfLines={1}>
                        {notif.title}
                      </Text>
                      <Text style={[styles.notifTime, { color: textSecondary }]}>{notif.time}</Text>
                    </View>
                    <Text style={[styles.notifBody, { color: textSecondary }]} numberOfLines={2}>
                      {notif.body}
                    </Text>
                  </View>
                  
                  {notif.unread && <View style={[styles.unreadDot, { backgroundColor: accentColor }]} />}
                </Pressable>
              );
            })
          )}
        </ScrollView>

        <View style={[styles.panelFooter, { borderTopColor: borderDefault, backgroundColor: cardBg }]}>
          <Pressable 
            onPress={() => {
              onClose(); 
              router.push('/notifications'); 
            }} 
            style={styles.footerPressable}
          >
            <Text style={[styles.footerLink, { color: primaryTint }]}>Lihat Semua Notifikasi</Text>
          </Pressable>
        </View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalBackdrop: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'transparent',
  },
  panel: {
    position: 'absolute',
    left: 24, right: 24,
    borderRadius: THEME.border.radius,
    elevation: 6,
    maxHeight: 420,
    overflow: 'hidden',
  },
  panelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 12,
  },
  panelTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  panelTitle: { fontFamily: THEME.font.bold, fontSize: 15, letterSpacing: -0.2 },
  unreadBadge: {
    borderRadius: 99,
    paddingHorizontal: 8,
    paddingVertical: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unreadCount: { fontFamily: THEME.font.bold, fontSize: 10, color: '#FFFFFF' },
  divider: { height: 1 },
  notifScroll: { maxHeight: 300 },
  emptyWrap: {
    paddingVertical: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontFamily: THEME.font.regular,
    fontSize: 13,
  },
  notifItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: 1,
    gap: 12,
  },
  notifIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  notifContent: { flex: 1 },
  notifTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 3,
  },
  notifTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
    flex: 1,
    marginRight: 8,
    letterSpacing: -0.1,
  },
  notifTime: {
    fontFamily: THEME.font.regular,
    fontSize: 11,
    flexShrink: 0,
  },
  notifBody: {
    fontFamily: THEME.font.regular,
    fontSize: 12,
    lineHeight: 16,
  },
  unreadDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 6,
    flexShrink: 0,
  },
  panelFooter: {
    borderTopWidth: 1,
  },
  footerPressable: {
    width: '100%',
    paddingHorizontal: 18,
    paddingVertical: 14,
    alignItems: 'center',
  },
  footerLink: { fontFamily: THEME.font.bold, fontSize: 13, letterSpacing: -0.1 },
});
