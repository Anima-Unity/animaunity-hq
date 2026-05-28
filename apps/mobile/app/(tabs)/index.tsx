import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// IMPORT THEME ENGINE
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/BentoCard';

// IMPORT AUTH STORE
import { useAuthStore } from '@/store/useAuthStore';

const { width } = Dimensions.get('window');
// Kalkulasi lebar kartu modul: (Lebar Layar - Padding Kiri Kanan(32) - Gap(16)) / 2
const MOD_CARD_WIDTH = (width - 32 - 16) / 2; 

// ─────────────────────────────────────────────
// Helper: resolve avatar URI
// Priority: user.avatar_url → DiceBear fallback
// ─────────────────────────────────────────────
function resolveAvatarUri(user: { name?: string | null; avatar_url?: string | null } | null): string {
  if (user?.avatar_url && user.avatar_url.trim() !== '') {
    return user.avatar_url;
  }
  const seed = encodeURIComponent(user?.name || 'Recruit');
  return `https://api.dicebear.com/7.x/avataaars/png?seed=${seed}&backgroundColor=FFD166`;
}

export default function HomeScreen() {
  const router = useRouter();
  
  // 1. Panggil state user dari global store
  const user = useAuthStore((state) => state.user);

  // 2. Resolve avatar URI (real photo atau DiceBear fallback)
  const avatarUri = resolveAvatarUri(user);

  return (
    <SafeAreaView style={styles.container}>
      
      {/* ================= HEADER: SYSTEM_STATUS ================= */}
      <View style={styles.header}>
        <View style={styles.headerProfile}>
          <View style={styles.avatarWrap}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.teal} radius={16} style={styles.iconCard}>
              <Image 
                source={{ uri: avatarUri }} 
                style={styles.avatar} 
              />
            </BentoCard>
          </View>
          <View style={styles.headerText}>
            <Text style={styles.sysTag}>CORE_ENGINE // STABLE</Text>
            {/* 3. Tampilkan nama user secara dinamis */}
            <Text style={styles.greeting}>{user?.name?.toUpperCase() || 'UNKNOWN RECRUIT'}</Text>
            <View style={styles.badgeContainer}>
              <View style={styles.levelBadge}>
                <Text style={styles.levelText}>LVL.1</Text>
              </View>
              {/* 4. Sesuaikan title role berdasarkan status admin/user */}
              <Text style={styles.roleText}>
                [ {user?.role === 'admin' ? 'SYSTEM_ADMIN' : 'ELITE_RESCUER'} ]
              </Text>
            </View>
          </View>
        </View>
        
        <View style={styles.notifBtnWrap}>
          <BentoCard bg={PALETTE.ink} shadowBg={PALETTE.coral} radius={16} onPress={() => console.log('Notif')} style={styles.iconCard}>
             <Ionicons name="notifications-outline" size={20} color="#FFFFFF" />
             <View style={styles.notifDot} />
          </BentoCard>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* ================= TELEMETRY ROW ================= */}
        <View style={styles.sectionWrap}>
          <View style={styles.telemetryRow}>
            <View style={styles.colLarge}>
              <BentoCard bg={PALETTE.card} shadowBg={PALETTE.coral} radius={16} style={styles.telemetryBox}>
                <Text style={styles.telLabel}>TOTAL_RESCUES</Text>
                <Text style={styles.telValue}>128</Text>
                <View style={styles.trendRow}>
                  <Ionicons name="trending-up" size={12} color={PALETTE.green} />
                  <Text style={styles.trendText}>+12% THIS_WEEK</Text>
                </View>
              </BentoCard>
            </View>
            <View style={styles.colSmall}>
              <BentoCard bg={PALETTE.card} shadowBg={PALETTE.yellow} radius={16} style={styles.telemetryBox}>
                <Text style={styles.telLabel}>RANKING</Text>
                <Text style={styles.telValue}>#12</Text>
                <Text style={styles.telSub}>CITY_WIDE</Text>
              </BentoCard>
            </View>
          </View>
        </View>

        {/* ================= ACTIVE_INCIDENT (HERO) ================= */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>ACTIVE_INCIDENT</Text>
            <Text style={styles.sectionLink}>[ MONITOR ]</Text>
          </View>

          <BentoCard bg={PALETTE.ink} shadowBg={PALETTE.teal} radius={24} onPress={() => console.log('Monitor Active Incident')} style={styles.heroCard}>
            <View style={styles.heroHeader}>
              <View style={styles.liveTag}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>LIVE_FEED</Text>
              </View>
              <Text style={styles.timerText}>T-MINUS 00:12:45</Text>
            </View>

            <View style={styles.heroBody}>
              <View style={styles.heroImgContainer}>
                <Image 
                  source={{ uri: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' }} 
                  style={styles.heroImg} 
                />
                <View style={styles.camLabel}><Text style={styles.camText}>CAM_04</Text></View>
              </View>
              <View style={styles.heroInfo}>
                <Text style={styles.incidentId}>#INC-9902</Text>
                <Text style={styles.incidentTitle}>FELINE_TRAPPED</Text>
                <View style={styles.locRow}>
                  <Ionicons name="location-sharp" size={12} color={PALETTE.teal} />
                  <Text style={styles.locText}>BEKASI_BARAT // 2.4KM</Text>
                </View>
                
                <View style={styles.progressSection}>
                  <View style={styles.progressHeader}>
                    <Text style={styles.progressLabel}>RECOVERY_STATUS</Text>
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

        {/* ================= OPERATIONAL MODS GRID ================= */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>OPERATIONAL_MODS</Text>
          </View>

          <View style={styles.modGrid}>
            
            {/* MOD 1: REPORT */}
            <View style={[styles.gridCol, { width: MOD_CARD_WIDTH }]}>
              <BentoCard bg={PALETTE.card} shadowBg={PALETTE.coral} radius={16} onPress={() => router.push('/report/create')} style={styles.modCard}>
                <View style={[styles.modIcon, { backgroundColor: PALETTE.coral }]}><Ionicons name="megaphone" size={18} color="#FFFFFF" /></View>
                <Text style={styles.modTitle}>CREATE_REPORT</Text>
                <Text style={styles.modSub}>INCIDENT_ENTRY</Text>
              </BentoCard>
            </View>

            {/* MOD 2: VET */}
            <View style={[styles.gridCol, { width: MOD_CARD_WIDTH }]}>
              <BentoCard bg={PALETTE.card} shadowBg={PALETTE.purple} radius={16} onPress={() => router.push('/vet')} style={styles.modCard}>
                <View style={[styles.modIcon, { backgroundColor: PALETTE.purple }]}><Ionicons name="medical" size={18} color="#FFFFFF" /></View>
                <Text style={styles.modTitle}>VET_DIRECTORY</Text>
                <Text style={styles.modSub}>MEDICAL_SUPPORT</Text>
              </BentoCard>
            </View>

            {/* MOD 3: SHELTER */}
            <View style={[styles.gridCol, { width: MOD_CARD_WIDTH }]}>
              <BentoCard bg={PALETTE.card} shadowBg={PALETTE.yellow} radius={16} onPress={() => router.push('/shelters')} style={styles.modCard}>
                <View style={[styles.modIcon, { backgroundColor: PALETTE.yellow }]}><Ionicons name="home" size={18} color={PALETTE.ink} /></View>
                <Text style={styles.modTitle}>SHELTER_HUB</Text>
                <Text style={styles.modSub}>SAFE_HOUSES</Text>
              </BentoCard>
            </View>

            {/* MOD 4: DONATE / PAWHELP */}
            <View style={[styles.gridCol, { width: MOD_CARD_WIDTH }]}>
              <BentoCard bg={PALETTE.card} shadowBg={PALETTE.green} radius={16} onPress={() => router.push('/pawhelp')} style={styles.modCard}>
                <View style={[styles.modIcon, { backgroundColor: PALETTE.green }]}><Ionicons name="heart" size={18} color={PALETTE.ink} /></View>
                <Text style={styles.modTitle}>PAW_FUND</Text>
                <Text style={styles.modSub}>DONATION_PORTAL</Text>
              </BentoCard>
            </View>

            {/* MOD 5: COMMUNITY */}
            <View style={[styles.gridCol, { width: MOD_CARD_WIDTH }]}>
              <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={16} onPress={() => router.push('/community')} style={styles.modCard}>
                <View style={[styles.modIcon, { backgroundColor: PALETTE.ink }]}><Ionicons name="chatbubbles" size={18} color="#FFFFFF" /></View>
                <Text style={styles.modTitle}>COMM_FORUM</Text>
                <Text style={styles.modSub}>PUBLIC_NETWORK</Text>
              </BentoCard>
            </View>

            {/* MOD 6: ARTICLES */}
            <View style={[styles.gridCol, { width: MOD_CARD_WIDTH }]}>
              <BentoCard bg={PALETTE.card} shadowBg={PALETTE.teal} radius={16} onPress={() => router.push('/articles')} style={styles.modCard}>
                <View style={[styles.modIcon, { backgroundColor: PALETTE.teal }]}><Ionicons name="document-text" size={18} color={PALETTE.ink} /></View>
                <Text style={styles.modTitle}>INTEL_DOCS</Text>
                <Text style={styles.modSub}>ARTICLES & GUIDES</Text>
              </BentoCard>
            </View>

          </View>
        </View>

        {/* ================= RADAR_SCANNER ================= */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>LOCAL_RADAR</Text>
          </View>

          <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={24} onPress={() => console.log('Open Full Radar')} style={styles.radarCard}>
            <View style={styles.radarHUD}>
              <View style={styles.radarCircle}>
                <View style={[styles.radarCircle, { width: '60%', height: '60%' }]}>
                   <View style={styles.radarCenter} />
                   <View style={[styles.ping, { top: 4, left: 16, backgroundColor: PALETTE.coral }]} />
                   <View style={[styles.ping, { bottom: 12, right: 4, backgroundColor: PALETTE.yellow }]} />
                </View>
              </View>
              <View style={styles.radarTerminal}>
                <Text style={styles.termText}>DETECTED: 02_ENTITIES</Text>
                <Text style={styles.termSub}>RANGE: 5.0KM // SCANNING...</Text>
              </View>
            </View>
          </BentoCard>
        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES: STRICT SPACING & ALIGNMENT
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: PALETTE.paper 
  },
  scrollContent: { 
    paddingHorizontal: 16, 
    paddingTop: 8, 
    paddingBottom: 160 // Ruang aman custom bottom nav
  },

  // --- HEADER ---
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 16, 
    paddingTop: 16, 
    paddingBottom: 24 
  },
  headerProfile: { flexDirection: 'row', alignItems: 'center' },
  avatarWrap: { width: 48, height: 48 },
  notifBtnWrap: { width: 48, height: 48 },
  iconCard: { width: '100%', height: '100%', padding: 0, overflow: 'hidden', justifyContent: 'center', alignItems: 'center' },
  avatar: { width: '100%', height: '100%' },
  headerText: { marginLeft: 16 },
  sysTag: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.green, letterSpacing: 1, marginBottom: 2 },
  greeting: { fontFamily: THEME.font.bold, fontSize: 18, color: PALETTE.ink, textTransform: 'uppercase' },
  badgeContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  levelBadge: { backgroundColor: PALETTE.ink, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, marginRight: 8 },
  levelText: { fontFamily: THEME.font.monoBold, color: PALETTE.yellow, fontSize: 8 },
  roleText: { fontFamily: THEME.font.monoBold, color: PALETTE.gray, fontSize: 9, letterSpacing: 1 },
  notifDot: { position: 'absolute', top: 12, right: 12, width: 8, height: 8, borderRadius: 4, backgroundColor: PALETTE.coral, borderWidth: 1.5, borderColor: PALETTE.ink },

  // --- SPACING SYSTEM ---
  sectionWrap: {
    marginBottom: 32, 
  },
  sectionHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 16 
  },
  sectionTitle: { fontFamily: THEME.font.monoBold, fontSize: 12, color: PALETTE.ink, letterSpacing: 1 },
  sectionLink: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.teal },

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

  // --- HERO / INCIDENT ---
  heroCard: { padding: 20 },
  heroHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, borderBottomWidth: 1, borderBottomColor: '#FFFFFF33', paddingBottom: 12 },
  liveTag: { flexDirection: 'row', alignItems: 'center' },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: PALETTE.coral, marginRight: 8 },
  liveText: { fontFamily: THEME.font.monoBold, fontSize: 10, color: '#FFFFFF', letterSpacing: 1 },
  timerText: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.yellow },
  
  heroBody: { flexDirection: 'row' },
  heroImgContainer: { width: 96, height: 96, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#FFFFFF44', marginRight: 16 },
  heroImg: { width: '100%', height: '100%' },
  camLabel: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.7)', paddingVertical: 4, alignItems: 'center' },
  camText: { fontFamily: THEME.font.monoBold, fontSize: 8, color: '#FFFFFF', letterSpacing: 1 },
  
  heroInfo: { flex: 1, justifyContent: 'space-between' },
  incidentId: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, marginBottom: 4 },
  incidentTitle: { fontFamily: THEME.font.bold, fontSize: 18, color: '#FFFFFF', textTransform: 'uppercase', lineHeight: 22 },
  locRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 8 },
  locText: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.teal, marginLeft: 6, letterSpacing: 0.5 },
  
  progressSection: { width: '100%', marginTop: 'auto' },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  progressLabel: { fontFamily: THEME.font.monoBold, fontSize: 8, color: '#FFFFFF88', letterSpacing: 0.5 },
  progressPct: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.coral },
  progressTrack: { height: 6, backgroundColor: '#FFFFFF22', borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: PALETTE.coral },

  // --- MODULAR GRID ---
  modGrid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: 16 
  },
  gridCol: { 
    // Di-handle inline style width: MOD_CARD_WIDTH
  },
  modCard: { 
    padding: 16, 
    flex: 1 
  },
  modIcon: { 
    width: 36, height: 36, 
    borderRadius: 10, 
    justifyContent: 'center', alignItems: 'center', 
    marginBottom: 16 
  },
  modTitle: { fontFamily: THEME.font.bold, fontSize: 12, color: PALETTE.ink, letterSpacing: 0.5, marginBottom: 4 },
  modSub: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.gray },

  // --- RADAR ---
  radarCard: { height: 160, padding: 0, overflow: 'hidden' },
  radarHUD: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24 },
  radarCircle: { width: 110, height: 110, borderRadius: 55, borderWidth: 1, borderColor: PALETTE.ink + '33', borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center' },
  radarCenter: { width: 8, height: 8, borderRadius: 4, backgroundColor: PALETTE.ink },
  ping: { position: 'absolute', width: 10, height: 10, borderRadius: 5, borderWidth: 1.5, borderColor: PALETTE.ink },
  radarTerminal: { marginLeft: 24, flex: 1, justifyContent: 'center' },
  termText: { fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.ink, letterSpacing: 0.5, marginBottom: 6 },
  termSub: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, lineHeight: 14 }
});
