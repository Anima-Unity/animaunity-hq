import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
  Animated,
  Modal,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// IMPORT THEME ENGINE
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/BentoCard';

// IMPORT STORES
import { useAuthStore } from '@/store/useAuthStore';
import { useProfileStore } from '@/store/useProfileStore';

const { width } = Dimensions.get('window');
const MOD_CARD_WIDTH = (width - 32 - 16) / 2;

// ─────────────────────────────────────────────
// DUMMY NOTIFICATION DATA
// ─────────────────────────────────────────────
const DUMMY_NOTIFICATIONS = [
  {
    id: '1',
    icon: 'alert-circle' as const,
    iconColor: PALETTE.coral,
    title: 'Insiden Baru Didekatmu',
    body: 'Kucing terjebak di Bekasi Barat, 2.4km dari lokasimu.',
    time: '2m ago',
    unread: true,
  },
  {
    id: '2',
    icon: 'checkmark-circle' as const,
    iconColor: PALETTE.green,
    title: 'Laporan #INC-9901 Selesai',
    body: 'Tim relawan berhasil menyelamatkan hewan. Terima kasih kontribusimu!',
    time: '1h ago',
    unread: true,
  },
  {
    id: '3',
    icon: 'heart' as const,
    iconColor: PALETTE.purple,
    title: 'Donasi Berhasil',
    body: 'Donasi Rp50.000 ke PAW_FUND telah dikonfirmasi.',
    time: '3h ago',
    unread: false,
  },
  {
    id: '4',
    icon: 'chatbubble' as const,
    iconColor: PALETTE.teal,
    title: 'Balasan di Forum',
    body: 'Seseorang membalas postinganmu di COMM_FORUM.',
    time: '5h ago',
    unread: false,
  },
];

// ─────────────────────────────────────────────
// Helper: resolve avatar URI
// ─────────────────────────────────────────────
function resolveAvatarUri(
  user: { name?: string | null; avatar_url?: string | null } | null
): string {
  if (user?.avatar_url && user.avatar_url.trim() !== '') {
    return user.avatar_url;
  }
  const seed = encodeURIComponent(user?.name || 'Member');
  return `https://api.dicebear.com/7.x/avataaars/png?seed=${seed}&backgroundColor=FFD166`;
}

// ─────────────────────────────────────────────
// NOTIFICATION DROPDOWN COMPONENT
// ─────────────────────────────────────────────
interface NotifDropdownProps {
  visible: boolean;
  onClose: () => void;
  onViewAll: () => void;
  animValue: Animated.Value;
  topOffset: number;
}

function NotifDropdown({ visible, onClose, onViewAll, animValue, topOffset }: NotifDropdownProps) {
  if (!visible) return null;

  const unreadCount = DUMMY_NOTIFICATIONS.filter((n) => n.unread).length;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      {/* Backdrop */}
      <Pressable style={dropStyles.modalBackdrop} onPress={onClose} />

      {/* Panel */}
      <Animated.View
        style={[
          dropStyles.panel,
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
        {/* Panel Header */}
        <View style={dropStyles.panelHeader}>
          <View style={dropStyles.panelTitleRow}>
            <Text style={dropStyles.panelTitle}>NOTIFIKASI</Text>
            {unreadCount > 0 && (
              <View style={dropStyles.unreadBadge}>
                <Text style={dropStyles.unreadCount}>{unreadCount}</Text>
              </View>
            )}
          </View>
          <Pressable onPress={onClose} hitSlop={8}>
            <Ionicons name="close" size={18} color={PALETTE.gray} />
          </Pressable>
        </View>

        {/* Divider */}
        <View style={dropStyles.divider} />

        {/* Notification List */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={dropStyles.notifScroll}
        >
          {DUMMY_NOTIFICATIONS.map((notif, index) => (
            <Pressable
              key={notif.id}
              style={[
                dropStyles.notifItem,
                notif.unread && dropStyles.notifItemUnread,
                index === DUMMY_NOTIFICATIONS.length - 1 && { borderBottomWidth: 0 },
              ]}
              onPress={onClose}
            >
              <View
                style={[
                  dropStyles.notifIconWrap,
                  { backgroundColor: notif.iconColor + '22' },
                ]}
              >
                <Ionicons name={notif.icon} size={16} color={notif.iconColor} />
              </View>
              <View style={dropStyles.notifContent}>
                <View style={dropStyles.notifTopRow}>
                  <Text style={dropStyles.notifTitle} numberOfLines={1}>
                    {notif.title}
                  </Text>
                  <Text style={dropStyles.notifTime}>{notif.time}</Text>
                </View>
                <Text style={dropStyles.notifBody} numberOfLines={2}>
                  {notif.body}
                </Text>
              </View>
              {notif.unread && <View style={dropStyles.unreadDot} />}
            </Pressable>
          ))}
        </ScrollView>

        {/* Footer */}
        <View style={dropStyles.panelFooter}>
          <Pressable onPress={onViewAll} hitSlop={12}>
            <Text style={dropStyles.footerLink}>LIHAT SEMUA →</Text>
          </Pressable>
        </View>
      </Animated.View>
    </Modal>
  );
}

// ─────────────────────────────────────────────
// MAIN HOME SCREEN
// ─────────────────────────────────────────────
export default function HomeScreen() {
  const router = useRouter();

  const authUser = useAuthStore((state) => state.user);
  const profileUser = useProfileStore((state) => state.currentUserProfile);
  const fetchCurrentUserProfile = useProfileStore((state) => state.fetchCurrentUserProfile);

  // ✅ FIX: Auto-fetch profile on mount jika currentUserProfile belum ada.
  // checkAuth() di _layout sudah set authUser (dengan avatar_url dari /users/me/profile),
  // tapi profileStore belum ter-populate. Fetch sekali saat HomeScreen mount.
  useEffect(() => {
    if (authUser?.id && !profileUser) {
      fetchCurrentUserProfile();
    }
  }, [authUser?.id]);

  // ✅ Prioritaskan profileUser (data terlengkap), fallback ke authUser
  const activeUser = profileUser ?? authUser;
  const avatarUri = resolveAvatarUri(activeUser);

  // Notification dropdown state
  const [notifVisible, setNotifVisible] = useState(false);
  const notifAnim = useRef(new Animated.Value(0)).current;
  const [headerBottom, setHeaderBottom] = useState(100);

  const openNotif = () => {
    setNotifVisible(true);
    Animated.timing(notifAnim, {
      toValue: 1,
      duration: 160,
      useNativeDriver: true,
    }).start();
  };

  const closeNotif = (cb?: () => void) => {
    Animated.timing(notifAnim, {
      toValue: 0,
      duration: 120,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) {
        setNotifVisible(false);
        if (typeof cb === 'function') cb();
      }
    });
  };

  const toggleNotif = () => {
    if (notifVisible) closeNotif();
    else openNotif();
  };

  const handleViewAll = () => {
    closeNotif(() => router.push('/notifications'));
  };

  const unreadCount = DUMMY_NOTIFICATIONS.filter((n) => n.unread).length;

  return (
    <SafeAreaView style={styles.container}>

      {/* ================= HEADER ================= */}
      <View
        style={styles.header}
        onLayout={(e) => {
          const { y, height } = e.nativeEvent.layout;
          setHeaderBottom(y + height);
        }}
      >
        <View style={styles.headerProfile}>
          <View style={styles.avatarWrap}>
            <BentoCard
              bg={PALETTE.card}
              shadowBg={PALETTE.teal}
              radius={16}
              style={styles.iconCard}
            >
              <Image source={{ uri: avatarUri }} style={styles.avatar} />
            </BentoCard>
          </View>
          <View style={styles.headerText}>
            <Text style={styles.sysTag}>ANIMA_UNITY // CONNECTED</Text>
            <Text style={styles.greeting}>
              {activeUser?.name?.toUpperCase() || 'ANGGOTA'}
            </Text>
            <View style={styles.badgeContainer}>
              <View style={styles.levelBadge}>
                <Text style={styles.levelText}>LVL.1</Text>
              </View>
              <Text style={styles.roleText}>
                [{' '}
                {activeUser?.role === 'admin'
                  ? 'SYSTEM_ADMIN'
                  : 'COMMUNITY_MEMBER'}{' '}
                ]
              </Text>
            </View>
          </View>
        </View>

        {/* Notif Button */}
        <View style={styles.notifBtnWrap}>
          <BentoCard
            bg={notifVisible ? PALETTE.coral : PALETTE.ink}
            shadowBg={PALETTE.coral}
            radius={16}
            onPress={toggleNotif}
            style={styles.iconCard}
          >
            <Ionicons name="notifications-outline" size={20} color="#FFFFFF" />
            {unreadCount > 0 && <View style={styles.notifDot} />}
          </BentoCard>
        </View>
      </View>

      {/* ================= NOTIFICATION DROPDOWN ================= */}
      <NotifDropdown
        visible={notifVisible}
        onClose={closeNotif}
        onViewAll={handleViewAll}
        animValue={notifAnim}
        topOffset={headerBottom}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* ================= TELEMETRY ROW ================= */}
        <View style={styles.sectionWrap}>
          <View style={styles.telemetryRow}>
            <View style={styles.colLarge}>
              <BentoCard
                bg={PALETTE.card}
                shadowBg={PALETTE.coral}
                radius={16}
                style={styles.telemetryBox}
              >
                <Text style={styles.telLabel}>TOTAL_KONTRIBUSI</Text>
                <Text style={styles.telValue}>128</Text>
                <View style={styles.trendRow}>
                  <Ionicons name="trending-up" size={12} color={PALETTE.green} />
                  <Text style={styles.trendText}>+12% MINGGU INI</Text>
                </View>
              </BentoCard>
            </View>
            <View style={styles.colSmall}>
              <BentoCard
                bg={PALETTE.card}
                shadowBg={PALETTE.yellow}
                radius={16}
                style={styles.telemetryBox}
              >
                <Text style={styles.telLabel}>PERINGKAT</Text>
                <Text style={styles.telValue}>#12</Text>
                <Text style={styles.telSub}>SE_KOTA</Text>
              </BentoCard>
            </View>
          </View>
        </View>

        {/* ================= NEARBY INCIDENT (HERO) ================= */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>INSIDEN_TERDEKAT</Text>
            <Text style={styles.sectionLink}>[ PANTAU ]</Text>
          </View>

          <BentoCard
            bg={PALETTE.ink}
            shadowBg={PALETTE.teal}
            radius={24}
            onPress={() => console.log('Monitor Active Incident')}
            style={styles.heroCard}
          >
            <View style={styles.heroHeader}>
              <View style={styles.liveTag}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>SEDANG_BERLANGSUNG</Text>
              </View>
              <Text style={styles.timerText}>T-MINUS 00:12:45</Text>
            </View>

            <View style={styles.heroBody}>
              <View style={styles.heroImgContainer}>
                <Image
                  source={{
                    uri: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
                  }}
                  style={styles.heroImg}
                />
                <View style={styles.camLabel}>
                  <Text style={styles.camText}>CAM_04</Text>
                </View>
              </View>
              <View style={styles.heroInfo}>
                <Text style={styles.incidentId}>#INC-9902</Text>
                <Text style={styles.incidentTitle}>KUCING_TERJEBAK</Text>
                <View style={styles.locRow}>
                  <Ionicons
                    name="location-sharp"
                    size={12}
                    color={PALETTE.teal}
                  />
                  <Text style={styles.locText}>BEKASI_BARAT // 2.4KM</Text>
                </View>

                <View style={styles.progressSection}>
                  <View style={styles.progressHeader}>
                    <Text style={styles.progressLabel}>STATUS_PENYELAMATAN</Text>
                    <Text style={styles.progressPct}>65%</Text>
                  </View>
                  <View style={styles.progressTrack}>
                    <View style={[styles.progressFill, { width: '65%' }]} />
                  </View>
                </View>
              </View>
            </View>
          </BentoCard>
        </View>

        {/* ================= QUICK ACCESS GRID ================= */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>AKSES_CEPAT</Text>
          </View>

          <View style={styles.modGrid}>

            {/* MOD 1: REPORT */}
            <View style={[styles.gridCol, { width: MOD_CARD_WIDTH }]}>
              <BentoCard
                bg={PALETTE.card}
                shadowBg={PALETTE.coral}
                radius={16}
                onPress={() => router.push('/report/create')}
                style={styles.modCard}
              >
                <View style={[styles.modIcon, { backgroundColor: PALETTE.coral }]}>
                  <Ionicons name="megaphone" size={18} color="#FFFFFF" />
                </View>
                <Text style={styles.modTitle}>LAPORKAN</Text>
                <Text style={styles.modSub}>BUAT LAPORAN</Text>
              </BentoCard>
            </View>

            {/* MOD 2: VET */}
            <View style={[styles.gridCol, { width: MOD_CARD_WIDTH }]}>
              <BentoCard
                bg={PALETTE.card}
                shadowBg={PALETTE.purple}
                radius={16}
                onPress={() => router.push('/vet')}
                style={styles.modCard}
              >
                <View style={[styles.modIcon, { backgroundColor: PALETTE.purple }]}>
                  <Ionicons name="medical" size={18} color="#FFFFFF" />
                </View>
                <Text style={styles.modTitle}>DOKTER_HEWAN</Text>
                <Text style={styles.modSub}>LAYANAN MEDIS</Text>
              </BentoCard>
            </View>

            {/* MOD 3: SHELTER */}
            <View style={[styles.gridCol, { width: MOD_CARD_WIDTH }]}>
              <BentoCard
                bg={PALETTE.card}
                shadowBg={PALETTE.yellow}
                radius={16}
                onPress={() => router.push('/shelters')}
                style={styles.modCard}
              >
                <View style={[styles.modIcon, { backgroundColor: PALETTE.yellow }]}>
                  <Ionicons name="home" size={18} color={PALETTE.ink} />
                </View>
                <Text style={styles.modTitle}>SHELTER</Text>
                <Text style={styles.modSub}>TITIK AMAN</Text>
              </BentoCard>
            </View>

            {/* MOD 4: DONATE */}
            <View style={[styles.gridCol, { width: MOD_CARD_WIDTH }]}>
              <BentoCard
                bg={PALETTE.card}
                shadowBg={PALETTE.green}
                radius={16}
                onPress={() => router.push('/pawhelp')}
                style={styles.modCard}
              >
                <View style={[styles.modIcon, { backgroundColor: PALETTE.green }]}>
                  <Ionicons name="heart" size={18} color={PALETTE.ink} />
                </View>
                <Text style={styles.modTitle}>DONASI</Text>
                <Text style={styles.modSub}>PAW_FUND</Text>
              </BentoCard>
            </View>

            {/* MOD 5: COMMUNITY */}
            <View style={[styles.gridCol, { width: MOD_CARD_WIDTH }]}>
              <BentoCard
                bg={PALETTE.card}
                shadowBg={PALETTE.ink}
                radius={16}
                onPress={() => router.push('/community')}
                style={styles.modCard}
              >
                <View style={[styles.modIcon, { backgroundColor: PALETTE.ink }]}>
                  <Ionicons name="chatbubbles" size={18} color="#FFFFFF" />
                </View>
                <Text style={styles.modTitle}>KOMUNITAS</Text>
                <Text style={styles.modSub}>FORUM PUBLIK</Text>
              </BentoCard>
            </View>

            {/* MOD 6: ARTICLES */}
            <View style={[styles.gridCol, { width: MOD_CARD_WIDTH }]}>
              <BentoCard
                bg={PALETTE.card}
                shadowBg={PALETTE.teal}
                radius={16}
                onPress={() => router.push('/articles')}
                style={styles.modCard}
              >
                <View style={[styles.modIcon, { backgroundColor: PALETTE.teal }]}>
                  <Ionicons name="document-text" size={18} color={PALETTE.ink} />
                </View>
                <Text style={styles.modTitle}>PANDUAN</Text>
                <Text style={styles.modSub}>ARTIKEL & INFO</Text>
              </BentoCard>
            </View>

          </View>
        </View>

        {/* ================= RADAR_SCANNER ================= */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>PANTAU_AREA</Text>
          </View>

          <BentoCard
            bg={PALETTE.card}
            shadowBg={PALETTE.ink}
            radius={24}
            onPress={() => console.log('Open Full Radar')}
            style={styles.radarCard}
          >
            <View style={styles.radarHUD}>
              <View style={styles.radarCircle}>
                <View style={[styles.radarCircle, { width: '60%', height: '60%' }]}>
                  <View style={styles.radarCenter} />
                  <View style={[styles.ping, { top: 4, left: 16, backgroundColor: PALETTE.coral }]} />
                  <View style={[styles.ping, { bottom: 12, right: 4, backgroundColor: PALETTE.yellow }]} />
                </View>
              </View>
              <View style={styles.radarTerminal}>
                <Text style={styles.termText}>TERDETEKSI: 02 INSIDEN</Text>
                <Text style={styles.termSub}>RADIUS: 5.0KM // MEMINDAI...</Text>
              </View>
            </View>
          </BentoCard>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// DROPDOWN STYLES
// ─────────────────────────────────────────────────────────────────────────────
const dropStyles = StyleSheet.create({
  modalBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'transparent',
  },
  panel: {
    position: 'absolute',
    top: 0,
    left: 16,
    right: 16,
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
  panelTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  panelTitle: {
    fontFamily: THEME.font.monoBold,
    fontSize: 12,
    color: PALETTE.ink,
    letterSpacing: 1.5,
  },
  unreadBadge: {
    backgroundColor: PALETTE.coral,
    borderRadius: 10,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  unreadCount: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: '#FFFFFF',
  },
  divider: {
    height: 1,
    backgroundColor: PALETTE.ink + '10',
    marginHorizontal: 0,
  },
  notifScroll: {
    maxHeight: 300,
  },
  notifItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: PALETTE.ink + '08',
    gap: 12,
  },
  notifItemUnread: {
    backgroundColor: PALETTE.teal + '08',
  },
  notifIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  notifContent: {
    flex: 1,
  },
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
  footerLink: {
    fontFamily: THEME.font.monoBold,
    fontSize: 10,
    color: PALETTE.teal,
    letterSpacing: 1,
  },
});

// ─────────────────────────────────────────────────────────────────────────────
// MAIN STYLES
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PALETTE.paper,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 160,
  },

  // --- HEADER ---
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  headerProfile: { flexDirection: 'row', alignItems: 'center' },
  avatarWrap: { width: 48, height: 48 },
  notifBtnWrap: { width: 48, height: 48 },
  iconCard: {
    width: '100%',
    height: '100%',
    padding: 0,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: { width: '100%', height: '100%' },
  headerText: { marginLeft: 16 },
  sysTag: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: PALETTE.green,
    letterSpacing: 1,
    marginBottom: 2,
  },
  greeting: {
    fontFamily: THEME.font.bold,
    fontSize: 18,
    color: PALETTE.ink,
    textTransform: 'uppercase',
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  levelBadge: {
    backgroundColor: PALETTE.ink,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 8,
  },
  levelText: {
    fontFamily: THEME.font.monoBold,
    color: PALETTE.yellow,
    fontSize: 8,
  },
  roleText: {
    fontFamily: THEME.font.monoBold,
    color: PALETTE.gray,
    fontSize: 9,
    letterSpacing: 1,
  },
  notifDot: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: PALETTE.coral,
    borderWidth: 1.5,
    borderColor: PALETTE.ink,
  },

  // --- SPACING ---
  sectionWrap: { marginBottom: 32 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontFamily: THEME.font.monoBold,
    fontSize: 12,
    color: PALETTE.ink,
    letterSpacing: 1,
  },
  sectionLink: {
    fontFamily: THEME.font.monoBold,
    fontSize: 10,
    color: PALETTE.teal,
  },

  // --- TELEMETRY ---
  telemetryRow: { flexDirection: 'row', gap: 16 },
  colLarge: { flex: 1.3 },
  colSmall: { flex: 1 },
  telemetryBox: { padding: 16, minHeight: 90, justifyContent: 'center' },
  telLabel: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: PALETTE.gray,
    letterSpacing: 1,
    marginBottom: 8,
  },
  telValue: {
    fontFamily: THEME.font.bold,
    fontSize: 28,
    color: PALETTE.ink,
    lineHeight: 32,
  },
  telSub: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: PALETTE.gray,
    marginTop: 4,
  },
  trendRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  trendText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: PALETTE.green,
    marginLeft: 6,
  },

  // --- HERO / INCIDENT ---
  heroCard: { padding: 20 },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#FFFFFF33',
    paddingBottom: 12,
  },
  liveTag: { flexDirection: 'row', alignItems: 'center' },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: PALETTE.coral,
    marginRight: 8,
  },
  liveText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 10,
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  timerText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 10,
    color: PALETTE.yellow,
  },
  heroBody: { flexDirection: 'row' },
  heroImgContainer: {
    width: 96,
    height: 96,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#FFFFFF44',
    marginRight: 16,
  },
  heroImg: { width: '100%', height: '100%' },
  camLabel: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingVertical: 4,
    alignItems: 'center',
  },
  camText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 8,
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  heroInfo: { flex: 1, justifyContent: 'space-between' },
  incidentId: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: PALETTE.gray,
    marginBottom: 4,
  },
  incidentTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 18,
    color: '#FFFFFF',
    textTransform: 'uppercase',
    lineHeight: 22,
  },
  locRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 8 },
  locText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: PALETTE.teal,
    marginLeft: 6,
    letterSpacing: 0.5,
  },
  progressSection: { width: '100%', marginTop: 'auto' },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  progressLabel: {
    fontFamily: THEME.font.monoBold,
    fontSize: 8,
    color: '#FFFFFF88',
    letterSpacing: 0.5,
  },
  progressPct: {
    fontFamily: THEME.font.monoBold,
    fontSize: 8,
    color: PALETTE.coral,
  },
  progressTrack: {
    height: 6,
    backgroundColor: '#FFFFFF22',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: PALETTE.coral },

  // --- MODULAR GRID ---
  modGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  gridCol: {},
  modCard: { padding: 16, flex: 1 },
  modIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  modTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
    color: PALETTE.ink,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  modSub: {
    fontFamily: THEME.font.monoBold,
    fontSize: 8,
    color: PALETTE.gray,
  },

  // --- RADAR ---
  radarCard: { height: 160, padding: 0, overflow: 'hidden' },
  radarHUD: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  radarCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 1,
    borderColor: PALETTE.ink + '33',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radarCenter: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: PALETTE.ink,
  },
  ping: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: PALETTE.ink,
  },
  radarTerminal: { marginLeft: 24, flex: 1, justifyContent: 'center' },
  termText: {
    fontFamily: THEME.font.monoBold,
    fontSize: 11,
    color: PALETTE.ink,
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  termSub: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: PALETTE.gray,
    lineHeight: 14,
  },
});
