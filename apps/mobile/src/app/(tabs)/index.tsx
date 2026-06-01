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

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, BrutalistModal } from '@/components/ui';

import { useAuthStore } from '@/store/useAuthStore';
import { useProfileStore } from '@/store/useProfileStore';

const { width } = Dimensions.get('window');
const MOD_CARD_WIDTH = (width - 32 - 16) / 2;

const DUMMY_NOTIFICATIONS = [
  {
    id: '1',
    icon: 'alert-circle' as const,
    iconColor: PALETTE.coral,
    title: 'New Incident Nearby',
    body: 'A cat is trapped in Bekasi Barat, 2.4km from your location.',
    time: '2m ago',
    unread: true,
  },
  {
    id: '2',
    icon: 'checkmark-circle' as const,
    iconColor: PALETTE.green,
    title: 'Report #INC-9901 Resolved',
    body: 'Volunteers successfully rescued the animal. Thank you for your help!',
    time: '1h ago',
    unread: true,
  },
  {
    id: '3',
    icon: 'heart' as const,
    iconColor: PALETTE.purple,
    title: 'Donation Confirmed',
    body: 'Your Rp50,000 donation to PAW FUND has been received.',
    time: '3h ago',
    unread: false,
  },
  {
    id: '4',
    icon: 'chatbubble' as const,
    iconColor: PALETTE.teal,
    title: 'New Reply in Community',
    body: 'Someone replied to your post in the Community Forum.',
    time: '5h ago',
    unread: false,
  },
];

const QUICK_ACCESS_ITEMS = [
  {
    id: 'report',
    title: 'Report',
    subtitle: 'File an incident',
    description: 'Report cases of animal abuse, abandonment, or emergencies in your area.',
    icon: 'megaphone' as const,
    iconBg: PALETTE.coral,
    shadowBg: PALETTE.coral,
    iconColor: '#FFFFFF',
    illustration: 'https://sdmntpraustraliaeast.oaiusercontent.com/files/00000000-c760-71fa-815b-d8ca42994d47/raw?se=2026-06-01T00:13:42Z&sp=r&sv=2026-02-06&sr=b&scid=6324c646-2bd2-47c3-8c72-c15c70522fd3&skoid=8cb40e9f-389f-4cf6-afaa-e5bd4c7fd98c&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2026-05-31T00:25:11Z&ske=2026-06-02T00:25:11Z&sks=b&skv=2026-02-06&sig=RI8u55QCTpXBxP56hJbf0AIyi/4YOUyBclfbifzWO%2BI%3D',
    route: '/report/create',
  },
  {
    id: 'vet',
    title: 'Vet Care',
    subtitle: 'Find a vet near you',
    description: 'Locate trusted veterinarians and clinics to keep your pet healthy and safe.',
    icon: 'medical' as const,
    iconBg: PALETTE.purple,
    shadowBg: PALETTE.purple,
    iconColor: '#FFFFFF',
    illustration: 'https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNmExZDJhNWUxN2UwODE5MTk5NjRiY2JhNTZhYjZjYzY6ZmlsZV8wMDAwMDAwMGYwZDQ3MjA2YmNlNGRkZDBkOWU0YjNmMyIsInRzIjoiMjA2MDUiLCJwIjoicHlpIiwiY2lkIjoiMSIsInNpZyI6IjhmOTFlZWQ2MDQyNGUyZjZhOGY2ZDgyNGU4OTljZDJmNDAxOGFhMzUyZWIwNmUyZjhlNjYyY2JlYTk2NGU5NTciLCJ2IjoiMCIsImdpem1vX2lkIjpudWxsLCJjcyI6bnVsbCwiY2RuIjpudWxsLCJmbiI6bnVsbCwiY2QiOm51bGwsImNwIjpudWxsLCJtYSI6bnVsbH0=',
    route: '/vet',
  },
  {
    id: 'shelter',
    title: 'Shelters',
    subtitle: 'Safe drop-off points',
    description: 'Find nearby shelters and drop-off locations for animals in need.',
    icon: 'home' as const,
    iconBg: PALETTE.yellow,
    shadowBg: PALETTE.yellow,
    iconColor: PALETTE.ink,
    illustration: 'https://i.pinimg.com/1200x/0e/71/f8/0e71f873e124c145ff78875cc09a3ada.jpg',
    route: '/shelters',
  },
  {
    id: 'donate',
    title: 'Donate',
    subtitle: 'Support Paw Fund',
    description: 'Contribute to rescue missions, medical care, and animal welfare programs.',
    icon: 'heart' as const,
    iconBg: PALETTE.green,
    shadowBg: PALETTE.green,
    iconColor: PALETTE.ink,
    illustration: 'https://undraw.co/api/illustrations/undraw_generosity_re_mow0.svg',
    route: '/pawhelp',
  },
  {
    id: 'community',
    title: 'Community',
    subtitle: 'Join the forum',
    description: 'Connect with animal lovers, share stories, ask questions, and get support.',
    icon: 'chatbubbles' as const,
    iconBg: PALETTE.ink,
    shadowBg: PALETTE.ink,
    iconColor: '#FFFFFF',
    illustration: 'https://undraw.co/api/illustrations/undraw_social_thinking_re_y8cc.svg',
    route: '/community',
  },
  {
    id: 'guides',
    title: 'Guides',
    subtitle: 'Tips & articles',
    description: 'Read helpful guides and tips on pet care, adoption, and animal welfare.',
    icon: 'document-text' as const,
    iconBg: PALETTE.teal,
    shadowBg: PALETTE.teal,
    iconColor: PALETTE.ink,
    illustration: 'https://undraw.co/api/illustrations/undraw_reading_list_re_bk72.svg',
    route: '/articles',
  },
];

function resolveAvatarUri(
  user: { name?: string | null; avatar_url?: string | null } | null
): string {
  if (user?.avatar_url && user.avatar_url.trim() !== '') {
    return user.avatar_url;
  }
  const seed = encodeURIComponent(user?.name || 'Member');
  return `https://api.dicebear.com/7.x/avataaars/png?seed=${seed}&backgroundColor=FFD166`;
}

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
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose} statusBarTranslucent>
      <Pressable style={dropStyles.modalBackdrop} onPress={onClose} />
      <Animated.View
        style={[
          dropStyles.panel,
          {
            top: topOffset + 8,
            opacity: animValue,
            transform: [{ translateY: animValue.interpolate({ inputRange: [0, 1], outputRange: [-8, 0] }) }],
          },
        ]}
        pointerEvents="box-none"
      >
        <View style={dropStyles.panelHeader}>
          <View style={dropStyles.panelTitleRow}>
            <Text style={dropStyles.panelTitle}>Notifications</Text>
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

        <View style={dropStyles.divider} />

        <ScrollView showsVerticalScrollIndicator={false} style={dropStyles.notifScroll}>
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
              <View style={[dropStyles.notifIconWrap, { backgroundColor: notif.iconColor + '22' }]}>
                <Ionicons name={notif.icon} size={16} color={notif.iconColor} />
              </View>
              <View style={dropStyles.notifContent}>
                <View style={dropStyles.notifTopRow}>
                  <Text style={dropStyles.notifTitle} numberOfLines={1}>{notif.title}</Text>
                  <Text style={dropStyles.notifTime}>{notif.time}</Text>
                </View>
                <Text style={dropStyles.notifBody} numberOfLines={2}>{notif.body}</Text>
              </View>
              {notif.unread && <View style={dropStyles.unreadDot} />}
            </Pressable>
          ))}
        </ScrollView>

        <View style={dropStyles.panelFooter}>
          <Pressable onPress={onViewAll} hitSlop={12}>
            <Text style={dropStyles.footerLink}>View All →</Text>
          </Pressable>
        </View>
      </Animated.View>
    </Modal>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const authUser = useAuthStore((state) => state.user);
  const profileUser = useProfileStore((state) => state.currentUserProfile);
  const fetchCurrentUserProfile = useProfileStore((state) => state.fetchCurrentUserProfile);

  useEffect(() => {
    if (authUser?.id && !profileUser) fetchCurrentUserProfile();
  }, [authUser?.id]);

  const activeUser = profileUser ?? authUser;
  const avatarUri = resolveAvatarUri(activeUser);

  const [notifVisible, setNotifVisible] = useState(false);
  const notifAnim = useRef(new Animated.Value(0)).current;
  const [headerBottom, setHeaderBottom] = useState(100);

  const openNotif = () => {
    setNotifVisible(true);
    Animated.timing(notifAnim, { toValue: 1, duration: 160, useNativeDriver: true }).start();
  };

  const closeNotif = (cb?: () => void) => {
    Animated.timing(notifAnim, { toValue: 0, duration: 120, useNativeDriver: true }).start(({ finished }) => {
      if (finished) {
        setNotifVisible(false);
        if (typeof cb === 'function') cb();
      }
    });
  };

  const toggleNotif = () => { if (notifVisible) closeNotif(); else openNotif(); };
  const handleViewAll = () => { closeNotif(() => router.push('/notifications')); };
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
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.teal} radius={16} style={styles.iconCard}>
              <Image source={{ uri: avatarUri }} style={styles.avatar} />
            </BentoCard>
          </View>
          <View style={styles.headerText}>
            <Text style={styles.sysTag}>ANIMA UNITY · CONNECTED</Text>
            <Text style={styles.greeting}>{activeUser?.name?.toUpperCase() || 'WELCOME BACK'}</Text>
            <View style={styles.badgeContainer}>
              <View style={styles.levelBadge}>
                <Text style={styles.levelText}>LVL.1</Text>
              </View>
              <Text style={styles.roleText}>
                {activeUser?.role === 'admin' ? '[ ADMIN ]' : '[ MEMBER ]'}
              </Text>
            </View>
          </View>
        </View>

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

      <NotifDropdown
        visible={notifVisible}
        onClose={closeNotif}
        onViewAll={handleViewAll}
        animValue={notifAnim}
        topOffset={headerBottom}
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* ================= MY STATS ================= */}
        <View style={styles.sectionWrap}>
          <View style={styles.telemetryRow}>
            <View style={styles.colLarge}>
              <BentoCard bg={PALETTE.card} shadowBg={PALETTE.coral} radius={16} style={styles.telemetryBox}>
                <Text style={styles.telLabel}>TOTAL CONTRIBUTIONS</Text>
                <Text style={styles.telValue}>128</Text>
                <View style={styles.trendRow}>
                  <Ionicons name="trending-up" size={12} color={PALETTE.green} />
                  <Text style={styles.trendText}>+12% THIS WEEK</Text>
                </View>
              </BentoCard>
            </View>
            <View style={styles.colSmall}>
              <BentoCard bg={PALETTE.card} shadowBg={PALETTE.yellow} radius={16} style={styles.telemetryBox}>
                <Text style={styles.telLabel}>CITY RANK</Text>
                <Text style={styles.telValue}>#12</Text>
                <Text style={styles.telSub}>IN YOUR AREA</Text>
              </BentoCard>
            </View>
          </View>
        </View>

        {/* ================= NEARBY INCIDENT (HERO) ================= */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>NEARBY INCIDENT</Text>
            <Text style={styles.sectionLink}>[ Monitor ]</Text>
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
                <Text style={styles.liveText}>IN PROGRESS</Text>
              </View>
              <Text style={styles.timerText}>T-MINUS 00:12:45</Text>
            </View>

            <View style={styles.heroBody}>
              <View style={styles.heroImgContainer}>
                <Image
                  source={{ uri: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' }}
                  style={styles.heroImg}
                />
                <View style={styles.camLabel}>
                  <Text style={styles.camText}>CAM 04</Text>
                </View>
              </View>
              <View style={styles.heroInfo}>
                <Text style={styles.incidentId}>#INC-9902</Text>
                <Text style={styles.incidentTitle}>CAT TRAPPED</Text>
                <View style={styles.locRow}>
                  <Ionicons name="location-sharp" size={12} color={PALETTE.teal} />
                  <Text style={styles.locText}>BEKASI BARAT · 2.4KM</Text>
                </View>
                <View style={styles.progressSection}>
                  <View style={styles.progressHeader}>
                    <Text style={styles.progressLabel}>RESCUE PROGRESS</Text>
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
            <Text style={styles.sectionTitle}>QUICK ACCESS</Text>
          </View>
          <Text style={styles.sectionDesc}>
            Essential tools and resources to help animals and our community, anytime.
          </Text>

          <View style={styles.modGrid}>
            {QUICK_ACCESS_ITEMS.map((item) => (
              <BentoCard
                key={item.id}
                bg={PALETTE.card}
                shadowBg={item.shadowBg}
                radius={20}
                onPress={() => router.push(item.route as any)}
                style={styles.modCard}
              >
                {/* Ilustrasi sebagai background watermark */}
                <Image
                  source={{ uri: item.illustration }}
                  style={styles.modIllustration}
                  resizeMode="contain"
                />

                {/* Konten di atas ilustrasi */}
                <View style={styles.modContent}>
                  <View style={[styles.modIcon, { backgroundColor: item.iconBg }]}>
                    <Ionicons name={item.icon} size={20} color={item.iconColor} />
                  </View>
                  <View style={styles.modTextGroup}>
                    <Text style={styles.modTitle}>{item.title}</Text>
                    <Text style={[styles.modSubtitle, { color: item.iconBg }]}>{item.subtitle}</Text>
                    <Text style={styles.modDescription}>{item.description}</Text>
                  </View>
                </View>
              </BentoCard>
            ))}
          </View>
        </View>

        {/* ================= AREA SCANNER ================= */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>AREA SCANNER</Text>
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
                <Text style={styles.termText}>2 incidents detected nearby</Text>
                <Text style={styles.termSub}>Scanning within 5.0km radius...</Text>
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
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'transparent',
  },
  panel: {
    position: 'absolute', top: 0, left: 16, right: 16,
    backgroundColor: PALETTE.paper,
    borderRadius: 20,
    borderWidth: 1, borderColor: PALETTE.ink + '18',
    shadowColor: PALETTE.ink,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14, shadowRadius: 24,
    elevation: 12, maxHeight: 420, overflow: 'hidden',
  },
  panelHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingTop: 20, paddingBottom: 14,
  },
  panelTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  panelTitle: { fontFamily: THEME.font.bold, fontSize: 14, color: PALETTE.ink },
  unreadBadge: { backgroundColor: PALETTE.coral, borderRadius: 10, paddingHorizontal: 7, paddingVertical: 2 },
  unreadCount: { fontFamily: THEME.font.monoBold, fontSize: 9, color: '#FFFFFF' },
  divider: { height: 1, backgroundColor: PALETTE.ink + '10' },
  notifScroll: { maxHeight: 300 },
  notifItem: {
    flexDirection: 'row', alignItems: 'flex-start',
    paddingHorizontal: 20, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: PALETTE.ink + '08', gap: 12,
  },
  notifItemUnread: { backgroundColor: PALETTE.teal + '08' },
  notifIconWrap: {
    width: 36, height: 36, borderRadius: 10,
    justifyContent: 'center', alignItems: 'center', flexShrink: 0,
  },
  notifContent: { flex: 1 },
  notifTopRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4,
  },
  notifTitle: { fontFamily: THEME.font.bold, fontSize: 12, color: PALETTE.ink, flex: 1, marginRight: 8 },
  notifTime: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, flexShrink: 0 },
  notifBody: { fontFamily: THEME.font.mono ?? THEME.font.monoBold, fontSize: 11, color: PALETTE.gray, lineHeight: 16 },
  unreadDot: {
    width: 7, height: 7, borderRadius: 4,
    backgroundColor: PALETTE.coral, marginTop: 5, flexShrink: 0,
  },
  panelFooter: {
    paddingHorizontal: 20, paddingVertical: 14,
    alignItems: 'center', borderTopWidth: 1, borderTopColor: PALETTE.ink + '10',
  },
  footerLink: { fontFamily: THEME.font.bold, fontSize: 12, color: PALETTE.teal },
});

// ─────────────────────────────────────────────────────────────────────────────
// MAIN STYLES
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  scrollContent: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 160 },

  // --- HEADER ---
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingTop: 16, paddingBottom: 24,
  },
  headerProfile: { flexDirection: 'row', alignItems: 'center' },
  avatarWrap: { width: 48, height: 48 },
  notifBtnWrap: { width: 48, height: 48 },
  iconCard: {
    width: '100%', height: '100%',
    padding: 0, overflow: 'hidden',
    justifyContent: 'center', alignItems: 'center',
  },
  avatar: { width: '100%', height: '100%' },
  headerText: { marginLeft: 16 },
  sysTag: {
    fontFamily: THEME.font.monoBold, fontSize: 9,
    color: PALETTE.green, letterSpacing: 1, marginBottom: 2,
  },
  greeting: {
    fontFamily: THEME.font.bold, fontSize: 18,
    color: PALETTE.ink, textTransform: 'uppercase',
  },
  badgeContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  levelBadge: {
    backgroundColor: PALETTE.ink,
    paddingHorizontal: 8, paddingVertical: 4,
    borderRadius: 4, marginRight: 8,
  },
  levelText: { fontFamily: THEME.font.monoBold, color: PALETTE.yellow, fontSize: 8 },
  roleText: { fontFamily: THEME.font.monoBold, color: PALETTE.gray, fontSize: 9, letterSpacing: 1 },
  notifDot: {
    position: 'absolute', top: 12, right: 12,
    width: 8, height: 8, borderRadius: 4,
    backgroundColor: PALETTE.coral, borderWidth: 1.5, borderColor: PALETTE.ink,
  },

  // --- SECTIONS ---
  sectionWrap: { marginBottom: 32 },
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8,
  },
  sectionTitle: { fontFamily: THEME.font.monoBold, fontSize: 12, color: PALETTE.ink, letterSpacing: 1 },
  sectionLink: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.teal },
  sectionDesc: { fontFamily: THEME.font.mono, fontSize: 12, color: PALETTE.gray, lineHeight: 18, marginBottom: 16 },

  // --- TELEMETRY ---
  telemetryRow: { flexDirection: 'row', gap: 16 },
  colLarge: { flex: 1.3 },
  colSmall: { flex: 1 },
  telemetryBox: { padding: 16, minHeight: 90, justifyContent: 'center' },
  telLabel: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, letterSpacing: 1, marginBottom: 8 },
  telValue: { fontFamily: THEME.font.bold, fontSize: 28, color: PALETTE.ink, lineHeight: 32 },
  telSub: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, marginTop: 4 },
  trendRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  trendText: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.green, marginLeft: 6 },

  // --- HERO INCIDENT ---
  heroCard: { padding: 20 },
  heroHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    marginBottom: 20, borderBottomWidth: 1, borderBottomColor: '#FFFFFF33', paddingBottom: 12,
  },
  liveTag: { flexDirection: 'row', alignItems: 'center' },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: PALETTE.coral, marginRight: 8 },
  liveText: { fontFamily: THEME.font.monoBold, fontSize: 10, color: '#FFFFFF', letterSpacing: 1 },
  timerText: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.yellow },
  heroBody: { flexDirection: 'row' },
  heroImgContainer: {
    width: 96, height: 96, borderRadius: 12, overflow: 'hidden',
    borderWidth: 1, borderColor: '#FFFFFF44', marginRight: 16,
  },
  heroImg: { width: '100%', height: '100%' },
  camLabel: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: 'rgba(0,0,0,0.7)', paddingVertical: 4, alignItems: 'center',
  },
  camText: { fontFamily: THEME.font.monoBold, fontSize: 8, color: '#FFFFFF', letterSpacing: 1 },
  heroInfo: { flex: 1, justifyContent: 'space-between' },
  incidentId: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, marginBottom: 4 },
  incidentTitle: {
    fontFamily: THEME.font.bold, fontSize: 18,
    color: '#FFFFFF', textTransform: 'uppercase', lineHeight: 22,
  },
  locRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 8 },
  locText: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.teal, marginLeft: 6, letterSpacing: 0.5 },
  progressSection: { width: '100%', marginTop: 'auto' },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  progressLabel: { fontFamily: THEME.font.monoBold, fontSize: 8, color: '#FFFFFF88', letterSpacing: 0.5 },
  progressPct: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.coral },
  progressTrack: { height: 6, backgroundColor: '#FFFFFF22', borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: PALETTE.coral },

  // --- QUICK ACCESS GRID ---
  modGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  modCard: {
    width: MOD_CARD_WIDTH,
    minHeight: 210,
    padding: 0,
    overflow: 'hidden',
    position: 'relative',
  },
  // Ilustrasi absolut di pojok kanan bawah — jadi background watermark
  modIllustration: {
    position: 'absolute',
    right: -8,
    bottom: -8,
    width: MOD_CARD_WIDTH * 0.72,
    height: MOD_CARD_WIDTH * 0.72,
    opacity: 0.18,
  },
  // Konten (icon + teks) di atas ilustrasi
  modContent: {
    flex: 1,
    padding: 14,
    justifyContent: 'flex-start',
  },
  modIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modTextGroup: {
    marginTop: 14,
  },
  modTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 15,
    color: PALETTE.ink,
    marginBottom: 3,
  },
  modSubtitle: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
    marginBottom: 6,
  },
  modDescription: {
    fontFamily: THEME.font.mono,
    fontSize: 10,
    color: PALETTE.gray,
    lineHeight: 15,
  },

  // --- AREA SCANNER ---
  radarCard: { height: 160, padding: 0, overflow: 'hidden' },
  radarHUD: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24 },
  radarCircle: {
    width: 110, height: 110, borderRadius: 55,
    borderWidth: 1, borderColor: PALETTE.ink + '33',
    borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center',
  },
  radarCenter: { width: 8, height: 8, borderRadius: 4, backgroundColor: PALETTE.ink },
  ping: {
    position: 'absolute', width: 10, height: 10,
    borderRadius: 5, borderWidth: 1.5, borderColor: PALETTE.ink,
  },
  radarTerminal: { marginLeft: 24, flex: 1, justifyContent: 'center' },
  termText: { fontFamily: THEME.font.bold, fontSize: 13, color: PALETTE.ink, marginBottom: 6 },
  termSub: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, lineHeight: 14 },
});