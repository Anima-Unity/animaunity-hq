import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';

// ─────────────────────────────────────────────
// DUMMY DATA (same source of truth, grouped)
// ─────────────────────────────────────────────
type NotifItem = {
  id: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  iconColor: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
};

const NOTIFICATIONS: { group: string; data: NotifItem[] }[] = [
  {
    group: 'HARI INI',
    data: [
      {
        id: '1',
        icon: 'alert-circle',
        iconColor: PALETTE.coral,
        title: 'Insiden Baru Didekatmu',
        body: 'Kucing terjebak di Bekasi Barat, 2.4km dari lokasimu. Tim sedang dalam perjalanan.',
        time: '2 menit lalu',
        unread: true,
      },
      {
        id: '2',
        icon: 'checkmark-circle',
        iconColor: PALETTE.green,
        title: 'Laporan #INC-9901 Selesai',
        body: 'Tim relawan berhasil menyelamatkan hewan. Terima kasih atas kontribusimu!',
        time: '1 jam lalu',
        unread: true,
      },
      {
        id: '3',
        icon: 'heart',
        iconColor: PALETTE.purple,
        title: 'Donasi Berhasil Dikonfirmasi',
        body: 'Donasi Rp50.000 ke PAW_FUND telah dikonfirmasi dan sedang diproses.',
        time: '3 jam lalu',
        unread: false,
      },
    ],
  },
  {
    group: 'KEMARIN',
    data: [
      {
        id: '4',
        icon: 'chatbubble',
        iconColor: PALETTE.teal,
        title: 'Balasan di Forum',
        body: 'Seseorang membalas postinganmu di COMM_FORUM tentang perawatan kucing liar.',
        time: '1 hari lalu',
        unread: false,
      },
      {
        id: '5',
        icon: 'star',
        iconColor: PALETTE.yellow,
        title: 'Lencana Baru Terbuka',
        body: 'Kamu mendapatkan lencana "FIRST_REPORT" karena telah membuat laporan pertamamu.',
        time: '1 hari lalu',
        unread: false,
      },
      {
        id: '6',
        icon: 'location',
        iconColor: PALETTE.coral,
        title: 'Shelter Terdekat Penuh',
        body: 'Shelter Bekasi Barat kini penuh. Lihat shelter alternatif di sekitarmu.',
        time: '1 hari lalu',
        unread: false,
      },
    ],
  },
  {
    group: 'MINGGU INI',
    data: [
      {
        id: '7',
        icon: 'people',
        iconColor: PALETTE.teal,
        title: 'Kamu Bergabung ke Komunitas',
        body: 'Selamat datang di ANIMA_UNITY! Mulai eksplorasi fitur dan bergabunglah bersama ribuan relawan.',
        time: '5 hari lalu',
        unread: false,
      },
    ],
  },
];

// ─────────────────────────────────────────────
// NOTIF ITEM COMPONENT
// ─────────────────────────────────────────────
function NotifCard({
  item,
  onPress,
}: {
  item: NotifItem;
  onPress: (id: string) => void;
}) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.notifItem,
        item.unread && styles.notifItemUnread,
        pressed && styles.notifItemPressed,
      ]}
      onPress={() => onPress(item.id)}
    >
      {/* Icon */}
      <View
        style={[
          styles.notifIconWrap,
          { backgroundColor: item.iconColor + '1A' },
        ]}
      >
        <Ionicons name={item.icon} size={18} color={item.iconColor} />
      </View>

      {/* Content */}
      <View style={styles.notifContent}>
        <View style={styles.notifTopRow}>
          <Text style={styles.notifTitle} numberOfLines={1}>
            {item.title}
          </Text>
          {item.unread && <View style={styles.unreadDot} />}
        </View>
        <Text style={styles.notifBody}>{item.body}</Text>
        <Text style={styles.notifTime}>{item.time}</Text>
      </View>
    </Pressable>
  );
}

// ─────────────────────────────────────────────
// MAIN SCREEN
// ─────────────────────────────────────────────
export default function NotificationsScreen() {
  const router = useRouter();

  // Track read state locally
  const [readIds, setReadIds] = useState<Set<string>>(new Set());

  const markAsRead = (id: string) => {
    setReadIds((prev) => new Set([...prev, id]));
  };

  const markAllRead = () => {
    const allIds = NOTIFICATIONS.flatMap((g) => g.data.map((n) => n.id));
    setReadIds(new Set(allIds));
  };

  const totalUnread = NOTIFICATIONS.flatMap((g) => g.data).filter(
    (n) => n.unread && !readIds.has(n.id)
  ).length;

  return (
    <SafeAreaView style={styles.container}>

      {/* ── HEADER ── */}
      <View style={styles.header}>
        <Pressable
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.6 }]}
          onPress={() => router.back()}
          hitSlop={8}
        >
          <Ionicons name="arrow-back" size={20} color={PALETTE.ink} />
        </Pressable>

        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>NOTIFIKASI</Text>
          {totalUnread > 0 && (
            <View style={styles.headerBadge}>
              <Text style={styles.headerBadgeText}>{totalUnread}</Text>
            </View>
          )}
        </View>

        <Pressable
          style={({ pressed }) => [styles.markAllBtn, pressed && { opacity: 0.6 }]}
          onPress={markAllRead}
          hitSlop={8}
        >
          <Text style={styles.markAllText}>BACA SEMUA</Text>
        </Pressable>
      </View>

      {/* ── DIVIDER ── */}
      <View style={styles.headerDivider} />

      {/* ── LIST ── */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {NOTIFICATIONS.map((section) => (
          <View key={section.group} style={styles.sectionWrap}>

            {/* Group Label */}
            <View style={styles.groupHeader}>
              <View style={styles.groupLine} />
              <Text style={styles.groupLabel}>{section.group}</Text>
              <View style={styles.groupLine} />
            </View>

            {/* Cards */}
            <View style={styles.cardGroup}>
              {section.data.map((item) => (
                <NotifCard
                  key={item.id}
                  item={{ ...item, unread: item.unread && !readIds.has(item.id) }}
                  onPress={markAsRead}
                />
              ))}
            </View>

          </View>
        ))}

        {/* Empty state when all read */}
        {totalUnread === 0 && (
          <View style={styles.allReadWrap}>
            <Ionicons
              name="checkmark-done-circle"
              size={32}
              color={PALETTE.green}
            />
            <Text style={styles.allReadText}>SEMUA SUDAH DIBACA</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PALETTE.paper,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontFamily: THEME.font.monoBold,
    fontSize: 14,
    color: PALETTE.ink,
    letterSpacing: 2,
  },
  headerBadge: {
    backgroundColor: PALETTE.coral,
    borderRadius: 10,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  headerBadgeText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: '#FFFFFF',
  },
  markAllBtn: {
    width: 80,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  markAllText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 8,
    color: PALETTE.teal,
    letterSpacing: 0.5,
  },
  headerDivider: {
    height: 1,
    backgroundColor: PALETTE.ink + '10',
  },

  // Scroll
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 120,
  },

  // Section / Group
  sectionWrap: {
    marginBottom: 32,
  },
  groupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  groupLine: {
    flex: 1,
    height: 1,
    backgroundColor: PALETTE.ink + '12',
  },
  groupLabel: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: PALETTE.gray,
    letterSpacing: 1.5,
  },

  // Card group container
  cardGroup: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: PALETTE.ink + '0C',
    backgroundColor: PALETTE.paper,
    shadowColor: PALETTE.ink,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },

  // Notif item
  notifItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 14,
    borderBottomWidth: 1,
    borderBottomColor: PALETTE.ink + '08',
    backgroundColor: PALETTE.paper,
  },
  notifItemUnread: {
    backgroundColor: PALETTE.teal + '08',
  },
  notifItemPressed: {
    backgroundColor: PALETTE.ink + '06',
  },
  notifIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
    marginTop: 2,
  },
  notifContent: {
    flex: 1,
  },
  notifTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  notifTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
    color: PALETTE.ink,
    flex: 1,
    marginRight: 8,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: PALETTE.coral,
    flexShrink: 0,
  },
  notifBody: {
    fontFamily: THEME.font.monoBold,
    fontSize: 11,
    color: PALETTE.gray,
    lineHeight: 17,
    marginBottom: 6,
  },
  notifTime: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: PALETTE.gray + 'AA',
    letterSpacing: 0.5,
  },

  // All read state
  allReadWrap: {
    alignItems: 'center',
    paddingTop: 12,
    gap: 10,
  },
  allReadText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 11,
    color: PALETTE.green,
    letterSpacing: 1,
  },
});
