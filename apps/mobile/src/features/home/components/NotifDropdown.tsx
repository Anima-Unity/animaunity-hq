// features/home/components/NotifDropdown.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  Modal,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

export interface Notification {
  id: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  iconColor: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
}

interface NotifDropdownProps {
  visible: boolean;
  notifications: Notification[];
  onClose: () => void;
  onViewAll: () => void;
  animValue: Animated.Value;
  topOffset: number;
}

export function NotifDropdown({
  visible,
  notifications,
  onClose,
  onViewAll,
  animValue,
  topOffset,
}: NotifDropdownProps) {
  // 1. KUNCI PERBAIKAN: Deklarasikan semua hooks di level teratas (top-level) sebelum conditional return!
  const cardBg            = useThemeColor({}, 'card');
  const textColor         = useThemeColor({}, 'text');
  const textSecondary     = useThemeColor({}, 'textSecondary');
  const borderDefault     = useThemeColor({}, 'border');
  
  const primaryTint       = useThemeColor({}, 'tint');       // Forest Green (#1A4D33)
  const accentColor       = useThemeColor({}, 'accent');       // Soft Red State
  const subtleBgPrimary   = useThemeColor({}, 'subtleBgPrimary'); // Soft Mint Green Background

  // Conditional return dipindahkan dengan aman di bawah deklarasi hook
  if (!visible) return null;

  const unreadCount = notifications.filter((n) => n.unread).length;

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
            shadowOpacity: THEME.shadow.opacity * 2.5, // Sedikit dinaikkan untuk ketegasan elevasi panel melayang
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
        pointerEvents="box-none"
      >
        {/* Header */}
        <View style={styles.panelHeader}>
          <View style={styles.panelTitleRow}>
            <Text style={[styles.panelTitle, { color: textColor }]}>Notifications</Text>
            {unreadCount > 0 && (
              <View style={[styles.unreadBadge, { backgroundColor: accentColor }]}>
                <Text style={styles.unreadCount}>{unreadCount}</Text>
              </View>
            )}
          </View>
          <Pressable onPress={onClose} hitSlop={8}>
            <Ionicons name="close" size={18} color={textSecondary} />
          </Pressable>
        </View>

        <View style={[styles.divider, { backgroundColor: borderDefault, opacity: 0.5 }]} />

        {/* Scrollable Notification List */}
        <ScrollView showsVerticalScrollIndicator={false} style={styles.notifScroll}>
          {notifications.map((notif, index) => (
            <Pressable
              key={notif.id}
              style={[
                styles.notifItem,
                notif.unread && { backgroundColor: subtleBgPrimary }, // Menggunakan soft pastel mint untuk unread item
                index === notifications.length - 1 && { borderBottomWidth: 0 },
                { borderBottomColor: borderDefault },
              ]}
              onPress={onClose}
            >
              <View style={[styles.notifIconWrap, { backgroundColor: notif.iconColor + '15' }]}>
                <Ionicons name={notif.icon} size={15} color={notif.iconColor} />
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
          ))}
        </ScrollView>

        {/* Footer */}
        <View style={[styles.panelFooter, { borderTopColor: borderDefault, backgroundColor: cardBg }]}>
          <Pressable onPress={onViewAll} hitSlop={12}>
            <Text style={[styles.footerLink, { color: primaryTint }]}>View All Reviews</Text>
          </Pressable>
        </View>
      </Animated.View>
    </Modal>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - ALIGNED FOR SOFT PREMIUM MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  modalBackdrop: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'transparent',
  },
  panel: {
    position: 'absolute',
    left: 24, right: 24, // Diselaraskan ke acuan grid horizontal 24px aplikasi kita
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
    borderRadius: 99, // Bulat kapsul sempurna premium
    paddingHorizontal: 8,
    paddingVertical: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unreadCount: { fontFamily: THEME.font.bold, fontSize: 10, color: '#FFFFFF' }, // Diubah dari mono kaku
  divider: { height: 1 },
  notifScroll: { maxHeight: 300 },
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
    fontFamily: THEME.font.regular, // Diubah dari mono kaku
    fontSize: 11,
    flexShrink: 0,
  },
  notifBody: {
    fontFamily: THEME.font.regular, // Diubah dari mono kaku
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
    paddingHorizontal: 18,
    paddingVertical: 14,
    alignItems: 'center',
    borderTopWidth: 1,
  },
  footerLink: { fontFamily: THEME.font.bold, fontSize: 13, letterSpacing: -0.1 },
});
