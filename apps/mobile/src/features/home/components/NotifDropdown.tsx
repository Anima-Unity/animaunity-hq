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
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';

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
            top: topOffset + 8,
            opacity: animValue,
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
            <Text style={styles.panelTitle}>Notifications</Text>
            {unreadCount > 0 && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadCount}>{unreadCount}</Text>
              </View>
            )}
          </View>
          <Pressable onPress={onClose} hitSlop={8}>
            <Ionicons name="close" size={18} color={PALETTE.gray} />
          </Pressable>
        </View>

        <View style={styles.divider} />

        {/* List */}
        <ScrollView showsVerticalScrollIndicator={false} style={styles.notifScroll}>
          {notifications.map((notif, index) => (
            <Pressable
              key={notif.id}
              style={[
                styles.notifItem,
                notif.unread && styles.notifItemUnread,
                index === notifications.length - 1 && { borderBottomWidth: 0 },
              ]}
              onPress={onClose}
            >
              <View style={[styles.notifIconWrap, { backgroundColor: notif.iconColor + '22' }]}>
                <Ionicons name={notif.icon} size={16} color={notif.iconColor} />
              </View>
              <View style={styles.notifContent}>
                <View style={styles.notifTopRow}>
                  <Text style={styles.notifTitle} numberOfLines={1}>
                    {notif.title}
                  </Text>
                  <Text style={styles.notifTime}>{notif.time}</Text>
                </View>
                <Text style={styles.notifBody} numberOfLines={2}>
                  {notif.body}
                </Text>
              </View>
              {notif.unread && <View style={styles.unreadDot} />}
            </Pressable>
          ))}
        </ScrollView>

        {/* Footer */}
        <View style={styles.panelFooter}>
          <Pressable onPress={onViewAll} hitSlop={12}>
            <Text style={styles.footerLink}>View All →</Text>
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
    top: 0, left: 16, right: 16,
    backgroundColor: PALETTE.paper,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: PALETTE.ink + '18',
    shadowColor: PALETTE.ink,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 24,
    elevation: 12,
    maxHeight: 420,
    overflow: 'hidden',
  },
  panelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 14,
  },
  panelTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  panelTitle: { fontFamily: THEME.font.bold, fontSize: 14, color: PALETTE.ink },
  unreadBadge: {
    backgroundColor: PALETTE.coral,
    borderRadius: 10,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  unreadCount: { fontFamily: THEME.font.monoBold, fontSize: 9, color: '#FFFFFF' },
  divider: { height: 1, backgroundColor: PALETTE.ink + '10' },
  notifScroll: { maxHeight: 300 },
  notifItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: PALETTE.ink + '08',
    gap: 12,
  },
  notifItemUnread: { backgroundColor: PALETTE.teal + '08' },
  notifIconWrap: {
    width: 36,
    height: 36,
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
    marginBottom: 4,
  },
  notifTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
    color: PALETTE.ink,
    flex: 1,
    marginRight: 8,
  },
  notifTime: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: PALETTE.gray,
    flexShrink: 0,
  },
  notifBody: {
    fontFamily: THEME.font.mono ?? THEME.font.monoBold,
    fontSize: 11,
    color: PALETTE.gray,
    lineHeight: 16,
  },
  unreadDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: PALETTE.coral,
    marginTop: 5,
    flexShrink: 0,
  },
  panelFooter: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: PALETTE.ink + '10',
  },
  footerLink: { fontFamily: THEME.font.bold, fontSize: 12, color: PALETTE.teal },
});
