// apps/mobile/src/app/notifications.tsx atau lokasi file NotificationsScreen Anda
import React, { useState, useRef } from 'react';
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

type NotifItem = {
  id: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  themeKey: 'accent' | 'success' | 'info' | 'secondary' | 'warning';
  title: string;
  body: string;
  time: string;
  unread: boolean;
};

// COMPASSIONATE COPYWRITING MATRIX (Friendly Natural Casing)
const NOTIFICATIONS: { group: string; data: NotifItem[] }[] = [
  {
    group: 'Hari Ini',
    data: [
      {
        id: '1',
        icon: 'alert-circle-outline',
        themeKey: 'accent',
        title: 'Laporan Insiden Terdekat',
        body: 'Seekor kucing membutuhkan bantuan di Bekasi Barat (2.4 km dari lokasimu). Tim relawan sedang bergerak.',
        time: '2 menit lalu',
        unread: true,
      },
      {
        id: '2',
        icon: 'checkmark-circle-outline',
        themeKey: 'success',
        title: 'Penyelamatan Berhasil',
        body: 'Hewan telantar pada laporan #INC-9901 berhasil dievakuasi dengan aman. Terima kasih atas kepedulianmu!',
        time: '1 jam lalu',
        unread: true,
      },
      {
        id: '3',
        icon: 'heart-outline',
        themeKey: 'info',
        title: 'Donasi Diterima',
        body: 'Terima kasih! Kontribusi sebesar Rp50.000 telah kami terima untuk mendukung operasional posko darurat.',
        time: '3 jam lalu',
        unread: false,
      },
    ],
  },
  {
    group: 'Kemarin',
    data: [
      {
        id: '4',
        icon: 'chatbubble-outline',
        themeKey: 'secondary',
        title: 'Tanggapan Diskusi',
        body: 'Seseorang membalas catatanmu tentang panduan penanganan kucing liar di forum komunitas.',
        time: '1 hari lalu',
        unread: false,
      },
      {
        id: '5',
        icon: 'award-outline',
        themeKey: 'warning',
        title: 'Apresiasi Baru Terbuka',
        body: 'Selamat! Kamu menerima lencana "First Responder" atas kontribusi pengiriman laporan darurat pertamamu.',
        time: '1 hari lalu',
        unread: false,
      },
      {
        id: '6',
        icon: 'location-outline',
        themeKey: 'accent',
        title: 'Kapasitas Shelter Penuh',
        body: 'Shelter mitra di area Bekasi Barat saat ini telah mencapai kapasitas maksimum. Cek alternatif lokasi terdekat.',
        time: '1 hari lalu',
        unread: false,
      },
    ],
  },
  {
    group: 'Minggu Ini',
    data: [
      {
        id: '7',
        icon: 'people-outline',
        themeKey: 'secondary',
        title: 'Selamat Bergabung!',
        body: 'Terima kasih telah mengambil peran pelindung bersama ribuan relawan aktif di ekosistem Anima Unity.',
        time: '5 hari lalu',
        unread: false,
      },
    ],
  },
];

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
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary'); // Soft tint pastel untuk item unread

  // Resolusi warna ikon berbasis kunci tema adaptif ponsel
  const colorMap = {
    accent:    useThemeColor({}, 'accent'),       // Soft Red
    success:   useThemeColor({}, 'success'),      // Calm Green
    info:      useThemeColor({}, 'info'),         // Cool Blue
    secondary: useThemeColor({}, 'secondary'),    // Mint Dark
    warning:   useThemeColor({}, 'warning'),      // Gentle Amber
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
      {/* Container Lingkaran Ikon */}
      <View style={[styles.notifIconWrap, { backgroundColor: currentBrandColor + '15' }]}>
        <Ionicons name={item.icon} size={16} color={currentBrandColor} />
      </View>

      {/* Konten Notifikasi */}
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

  // Dynamic system style hooks untuk konsistensi adaptif (Light/Dark Mode)
  const appBackground = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const cardBg = useThemeColor({}, 'card');
  
  const primaryTint = useThemeColor({}, 'tint');       // Forest Green (#1A4D33)
  const accentColor = useThemeColor({}, 'accent');       // Soft Red
  const successColor = useThemeColor({}, 'success');     // Calm Green

  // Track read state locally
  const [readIds, setReadIds] = useState<Set<string>>(new Set());

  // Master Action Button Scale Physics (Anti-Crash)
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
            onPress={markAllRead}
            style={styles.markAllBtn}
            hitSlop={12}
          >
            <Text style={[styles.markAllText, { color: primaryTint }]}>Baca Semua</Text>
          </Pressable>
        </Animated.View>
      </View>

      {/* ================= LIST CONTENT ================= */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {NOTIFICATIONS.map((section) => (
          <View key={section.group} style={styles.sectionWrap}>

            {/* Pembatas Kelompok Hari (Simetris Halus) */}
            <View style={styles.groupHeader}>
              <View style={[styles.groupLine, { backgroundColor: borderDefault }]} />
              <Text style={[styles.groupLabel, { color: textSecondary }]}>{section.group}</Text>
              <View style={[styles.groupLine, { backgroundColor: borderDefault }]} />
            </View>

            {/* Container Group Card Bersih Elegan */}
            <View style={[styles.cardGroup, { borderColor: borderDefault, backgroundColor: cardBg }]}>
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

        {/* State Kosong Saat Semua Pesan Sudah Terbaca */}
        {totalUnread === 0 && (
          <View style={styles.allReadWrap}>
            <Ionicons
              name="checkmark-done-circle"
              size={36}
              color={successColor}
            />
            <Text style={[styles.allReadText, { color: successColor }]}>Semua kabar sudah dibaca</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - ALIGNED FOR PREMIUM CLEAN MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24, // Sesuai acuan grid standard baru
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
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 18,
    letterSpacing: -0.3,
  },
  headerBadge: {
    borderRadius: 99, // Lencana kapsul melingkar penuh premium
    paddingHorizontal: 7,
    paddingVertical: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerBadgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 10,
    color: '#FFFFFF',
  },
  markAllBtn: {
    height: 36,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  markAllText: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
    letterSpacing: -0.1,
  },

  scrollContent: {
    paddingHorizontal: 24, // Selaras penuh lurus ke bawah
    paddingTop: 20,
    paddingBottom: 120,
  },
  sectionWrap: {
    marginBottom: 20,
  },
  groupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  groupLine: {
    flex: 1,
    height: 1,
    opacity: 0.4,
  },
  groupLabel: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
  },

  // Kompilasi Kelompok Kartu Minimalis
  cardGroup: {
    borderRadius: THEME.border.radius, // 20px halus standar baru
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
  notifContent: {
    flex: 1,
  },
  notifTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  notifTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 14,
    letterSpacing: -0.1,
    flex: 1,
    marginRight: 8,
  },
  unreadDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    flexShrink: 0,
  },
  notifBody: {
    fontFamily: THEME.font.regular, // Diubah dari mono kaku
    fontSize: 12,
    lineHeight: 16,
    marginBottom: 4,
  },
  notifTime: {
    fontFamily: THEME.font.regular, // Diubah dari mono kaku
    fontSize: 11,
    opacity: 0.7,
  },

  allReadWrap: {
    alignItems: 'center',
    paddingTop: 24,
    gap: 6,
  },
  allReadText: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
    letterSpacing: -0.1,
  },
});
