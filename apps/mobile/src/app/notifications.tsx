// apps/mobile/src/app/notifications.tsx
import React, { useRef, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useNotificationStore, NotifItem } from '@/store/useNotificationStore';
import { api } from '@/services/api/client';

// ─────────────────────────────────────────────
// HELPER: GROUPING BERDASARKAN TANGGAL
// ─────────────────────────────────────────────
const groupNotifications = (notifs: NotifItem[]) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const groups: { group: string; data: NotifItem[] }[] = [
    { group: 'Hari Ini', data: [] },
    { group: 'Kemarin', data: [] },
    { group: 'Minggu Ini', data: [] },
    { group: 'Terdahulu', data: [] },
  ];

  notifs.forEach(notif => {
    const d = new Date(notif.rawDate);
    d.setHours(0, 0, 0, 0);
    const diffTime = Math.abs(today.getTime() - d.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) groups[0].data.push(notif);
    else if (diffDays === 1) groups[1].data.push(notif);
    else if (diffDays <= 7) groups[2].data.push(notif);
    else groups[3].data.push(notif);
  });

  return groups.filter(g => g.data.length > 0); // Sembunyikan grup yang kosong
};

// ─────────────────────────────────────────────
// NOTIF ITEM COMPONENT (ADAPTIVE DESIGN)
// ─────────────────────────────────────────────
function NotifCard({
  item,
  onPress,
}: {
  item: NotifItem;
  onPress: (id: string) => void;
}) {
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const cardBg = useThemeColor({}, 'card');
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary'); 

  const colorMap = {
    accent:    useThemeColor({}, 'accent'),
    success:   useThemeColor({}, 'success'),
    info:      useThemeColor({}, 'info'),
    secondary: useThemeColor({}, 'secondary'),
    warning:   useThemeColor({}, 'warning'),
  };

  const currentBrandColor = colorMap[item.themeKey];

  return (
    <Pressable
      style={({ pressed }) => [
        styles.notifItem,
        { backgroundColor: item.unread ? subtleBgPrimary : cardBg, borderBottomColor: borderDefault },
        pressed && { opacity: 0.75 }
      ]}
      onPress={() => onPress(item.id)}
    >
      <View style={[styles.notifIconWrap, { backgroundColor: currentBrandColor + '15' }]}>
        <Ionicons name={item.icon} size={16} color={currentBrandColor} />
      </View>

      <View style={styles.notifContent}>
        <View style={styles.notifTopRow}>
          <Text style={[styles.notifTitle, { color: textColor }]} numberOfLines={1}>
            {item.title}
          </Text>
          {item.unread && <View style={[styles.unreadDot, { backgroundColor: colorMap.accent }]} />}
        </View>
        <Text style={[styles.notifBody, { color: textSecondary }]}>{item.body}</Text>
        <Text style={[styles.notifTime, { color: textSecondary }]}>{item.time}</Text>
      </View>
    </Pressable>
  );
}

// ─────────────────────────────────────────────
// MAIN SCREEN INTERFACE
// ─────────────────────────────────────────────
export default function NotificationsScreen() {
  const router = useRouter();

  // Zustand Store Connection
  const notifications = useNotificationStore((state) => state.notifications);
  const markAsReadStore = useNotificationStore((state) => state.markAsRead);
  const markAllAsReadStore = useNotificationStore((state) => state.markAllAsRead);
  const totalUnread = useNotificationStore((state) => state.getUnreadCount());

  // Kelompokkan data setiap kali array notifications berubah
  const groupedData = useMemo(() => groupNotifications(notifications), [notifications]);

  // Dynamic system style hooks
  const appBackground = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const cardBg = useThemeColor({}, 'card');
  
  const primaryTint = useThemeColor({}, 'tint');
  const accentColor = useThemeColor({}, 'accent');
  const successColor = useThemeColor({}, 'success');

  const backScale = useRef(new Animated.Value(1)).current;
  const markScale = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  // ✅ Optimistic UI: Update state lokal instan, lalu kirim ke API background
  const handleMarkAsRead = async (id: string) => {
    const targetNotif = notifications.find(n => n.id === id);
    if (!targetNotif || !targetNotif.unread) return; // Jika sudah dibaca, abaikan

    markAsReadStore(id); 
    try {
      await api.patch(`/notifications/${id}/read`);
    } catch (e) {
      console.error('Failed to mark notification as read:', e);
    }
  };

  const handleMarkAllRead = () => {
    if (totalUnread === 0) return;
    markAllAsReadStore();
    // Jika ada endpoint batch-read di masa depan, panggil di sini:
    // api.patch('/notifications/read-all').catch(console.error);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]}>
      {/* ================= HEADER SECTION ================= */}
      <View style={[styles.header, { borderBottomColor: borderDefault }]}>
        <Animated.View style={{ transform: [{ scale: backScale }] }}>
          <Pressable
            onPressIn={() => createPressAnimation(backScale, 0.92).start()}
            onPressOut={() => createPressAnimation(backScale, 1).start()}
            onPress={() => router.back()}
            style={styles.backBtn}
            hitSlop={12}
          >
            <Ionicons name="arrow-back" size={24} color={textColor} />
          </Pressable>
        </Animated.View>

        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: textColor }]}>Notifikasi</Text>
          {totalUnread > 0 && (
            <View style={[styles.headerBadge, { backgroundColor: accentColor }]}>
              <Text style={styles.headerBadgeText}>{totalUnread}</Text>
            </View>
          )}
        </View>

        <Animated.View style={{ transform: [{ scale: markScale }] }}>
          <Pressable
            onPressIn={() => createPressAnimation(markScale, 0.95).start()}
            onPressOut={() => createPressAnimation(markScale, 1).start()}
            onPress={handleMarkAllRead}
            style={styles.markAllBtn}
            hitSlop={12}
          >
            <Text style={[styles.markAllText, { color: primaryTint, opacity: totalUnread === 0 ? 0.5 : 1 }]}>
              Baca Semua
            </Text>
          </Pressable>
        </Animated.View>
      </View>

      {/* ================= LIST CONTENT ================= */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {groupedData.map((section) => (
          <View key={section.group} style={styles.sectionWrap}>

            {/* Pembatas Kelompok Hari */}
            <View style={styles.groupHeader}>
              <View style={[styles.groupLine, { backgroundColor: borderDefault }]} />
              <Text style={[styles.groupLabel, { color: textSecondary }]}>{section.group}</Text>
              <View style={[styles.groupLine, { backgroundColor: borderDefault }]} />
            </View>

            {/* Container Group Card */}
            <View style={[styles.cardGroup, { borderColor: borderDefault, backgroundColor: cardBg }]}>
              {section.data.map((item) => (
                <NotifCard
                  key={item.id}
                  item={item}
                  onPress={handleMarkAsRead}
                />
              ))}
            </View>

          </View>
        ))}

        {/* State Kosong Saat Semua Pesan Sudah Terbaca */}
        {totalUnread === 0 && groupedData.length > 0 && (
          <View style={styles.allReadWrap}>
            <Ionicons
              name="checkmark-done-circle"
              size={36}
              color={successColor}
            />
            <Text style={[styles.allReadText, { color: successColor }]}>Semua kabar baru sudah dibaca</Text>
          </View>
        )}
        
        {/* State Kosong Saat Tidak Ada Riwayat Notifikasi Sama Sekali */}
        {groupedData.length === 0 && (
          <View style={[styles.allReadWrap, { marginTop: 40 }]}>
             <Ionicons
              name="notifications-off-outline"
              size={36}
              color={borderDefault}
            />
            <Text style={[styles.allReadText, { color: textSecondary }]}>Belum ada notifikasi</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES 
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  headerCenter: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 18, letterSpacing: -0.3 },
  headerBadge: {
    borderRadius: 99,
    paddingHorizontal: 7,
    paddingVertical: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerBadgeText: { fontFamily: THEME.font.bold, fontSize: 10, color: '#FFFFFF' },
  markAllBtn: { height: 36, alignItems: 'flex-end', justifyContent: 'center' },
  markAllText: { fontFamily: THEME.font.bold, fontSize: 13, letterSpacing: -0.1 },
  scrollContent: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 120 },
  sectionWrap: { marginBottom: 20 },
  groupHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  groupLine: { flex: 1, height: 1, opacity: 0.4 },
  groupLabel: { fontFamily: THEME.font.bold, fontSize: 12 },
  cardGroup: {
    borderRadius: THEME.border.radius,
    overflow: 'hidden',
    borderWidth: 1,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 3,
  },
  notifItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
    borderBottomWidth: 1,
  },
  notifIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
    marginTop: 2,
  },
  notifContent: { flex: 1 },
  notifTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 },
  notifTitle: { fontFamily: THEME.font.bold, fontSize: 14, letterSpacing: -0.1, flex: 1, marginRight: 8 },
  unreadDot: { width: 7, height: 7, borderRadius: 3.5, flexShrink: 0 },
  notifBody: { fontFamily: THEME.font.regular, fontSize: 12, lineHeight: 16, marginBottom: 4 },
  notifTime: { fontFamily: THEME.font.regular, fontSize: 11, opacity: 0.7 },
  allReadWrap: { alignItems: 'center', paddingTop: 24, gap: 6 },
  allReadText: { fontFamily: THEME.font.bold, fontSize: 13, letterSpacing: -0.1 },
});
