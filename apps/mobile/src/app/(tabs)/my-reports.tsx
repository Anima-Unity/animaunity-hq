import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// IMPORT THEME ENGINE
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';

export default function ReportsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      
      {/* ================= HEADER: LEFT HUD ALIGNED ================= */}
      <View style={styles.header}>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.sysTag}>DISPATCH_UNIT // ONLINE</Text>
          <Text style={styles.headerTitle}>INCIDENT_CMD</Text>
        </View>
        
        {/* Tombol arsip diubah menjadi brutalist kotak serasi */}
        <TouchableOpacity 
          style={styles.logsBtn} 
          onPress={() => console.log('Archive logs')}
          activeOpacity={0.7}
        >
          <Ionicons name="archive-outline" size={18} color={PALETTE.ink} />
          <Text style={styles.logsBtnText}>LOGS</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* ================= EMERGENCY OVERRIDE (CREATE REPORT) ================= */}
        <View style={styles.cardWrapper}>
          <BentoCard bg={PALETTE.coral} shadowBg={PALETTE.ink} radius={24} style={styles.emergencyCard}>
            <TouchableOpacity 
              style={styles.emergencyContent} 
              onPress={() => console.log('Create Report')}
              activeOpacity={0.9}
            >
              <View style={styles.emergencyIconBox}>
                <Ionicons name="warning" size={26} color={PALETTE.coral} />
              </View>
              <View style={styles.emergencyTextWrap}>
                <Text style={styles.emergencyTitle}>EMERGENCY_REPORT</Text>
                <Text style={styles.emergencySub}>INITIATE RESCUE PROTOCOL</Text>
              </View>
              <Ionicons name="chevron-forward" size={22} color={PALETTE.ink} />
            </TouchableOpacity>
          </BentoCard>
        </View>

        {/* ================= STATUS OVERVIEW (FIXED: NO DARK THEME) ================= */}
        <View style={styles.statsGrid}>
          {/* Active Cases - Diubah dari Hitam Solid menjadi Light Mode Coral */}
          <View style={styles.statCol}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.coral} radius={16} style={styles.statBoxLight}>
              <Text style={styles.statLabelDark}>ACTIVE_CASES</Text>
              <Text style={styles.statValueDark}>03</Text>
            </BentoCard>
          </View>
          
          {/* Pending Cases */}
          <View style={styles.statCol}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.yellow} radius={16} style={styles.statBoxLight}>
              <Text style={styles.statLabelDark}>PENDING</Text>
              <Text style={styles.statValueDark}>12</Text>
            </BentoCard>
          </View>
          
          {/* Resolved Cases */}
          <View style={styles.statCol}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.green} radius={16} style={styles.statBoxLight}>
              <Text style={styles.statLabelDark}>RESOLVED</Text>
              <Text style={styles.statValueDark}>84</Text>
            </BentoCard>
          </View>
        </View>

        {/* ================= ACTIVE DISPATCHES SECTION ================= */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>ACTIVE_DISPATCHES</Text>
          <View style={styles.liveIndicator}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>SYNCED</Text>
          </View>
        </View>

        {/* Dispatch Card 1: En Route */}
        <View style={styles.cardWrapper}>
          <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={24} style={styles.dispatchCard}>
            <View style={styles.dispatchTop}>
              <View style={[styles.statusBadge, { backgroundColor: PALETTE.teal + '15', borderColor: PALETTE.teal }]}>
                <Text style={[styles.statusText, { color: PALETTE.teal }]}>EN_ROUTE</Text>
              </View>
              <Text style={styles.dispatchId}>REP-202605-089</Text>
            </View>
            
            <View style={styles.dispatchBody}>
              <View style={styles.dispatchImgWrap}>
                <Image 
                  source={{ uri: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' }} 
                  style={styles.dispatchImg} 
                />
              </View>
              <View style={styles.dispatchInfo}>
                <Text style={styles.targetTitle}>KUCING TERJEBAK DI GORONG-GORONG</Text>
                <View style={styles.detailRow}>
                  <Ionicons name="location-outline" size={13} color={PALETTE.gray} />
                  <Text style={styles.detailText}>BEKASI TIMUR • 4.2 KM</Text>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons name="person-outline" size={13} color={PALETTE.gray} />
                  <Text style={styles.detailText}>REPORTER: USR_102</Text>
                </View>
              </View>
            </View>

            <View style={styles.dispatchAction}>
              <TouchableOpacity style={styles.actionBtnMain} activeOpacity={0.8}>
                <Text style={styles.actionBtnText}>UPDATE_STATUS</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtnMap} activeOpacity={0.8}>
                <Ionicons name="map-outline" size={18} color={PALETTE.ink} />
              </TouchableOpacity>
            </View>
          </BentoCard>
        </View>

        {/* Dispatch Card 2: Waiting Medic */}
        <View style={styles.cardWrapper}>
          <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={24} style={styles.dispatchCard}>
            <View style={styles.dispatchTop}>
              <View style={[styles.statusBadge, { backgroundColor: PALETTE.yellow + '20', borderColor: PALETTE.yellow }]}>
                <Text style={[styles.statusText, { color: PALETTE.yellow }]}>WAITING_MEDIC</Text>
              </View>
              <Text style={styles.dispatchId}>REP-202605-088</Text>
            </View>
            
            <View style={styles.dispatchBody}>
              <View style={styles.dispatchImgWrap}>
                <Image 
                  source={{ uri: 'https://images.unsplash.com/photo-1537151608804-ea2f1ea14a15?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' }} 
                  style={styles.dispatchImg} 
                />
              </View>
              <View style={styles.dispatchInfo}>
                <Text style={styles.targetTitle}>ANJING LIAR LUKA TABRAK LARI</Text>
                <View style={styles.detailRow}>
                  <Ionicons name="location-outline" size={13} color={PALETTE.gray} />
                  <Text style={styles.detailText}>TAMBUN SELATAN • 7.1 KM</Text>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons name="person-outline" size={13} color={PALETTE.gray} />
                  <Text style={styles.detailText}>REPORTER: ANON_X</Text>
                </View>
              </View>
            </View>

            <View style={styles.dispatchAction}>
              <TouchableOpacity style={[styles.actionBtnMain, { backgroundColor: PALETTE.card }]} activeOpacity={0.8}>
                <Text style={styles.actionBtnText}>REQUEST_VET</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtnMap} activeOpacity={0.8}>
                <Ionicons name="map-outline" size={18} color={PALETTE.ink} />
              </TouchableOpacity>
            </View>
          </BentoCard>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  scrollContent: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 60 },

  // --- HEADER (LEFT HUD DESIGN MATCH) ---
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 20 },
  headerTitleWrap: { flex: 1 },
  sysTag: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.coral, letterSpacing: 1, marginBottom: 2 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 24, color: PALETTE.ink, textTransform: 'uppercase' },
  logsBtn: { flexDirection: 'row', alignItems: 'center', height: 42, paddingHorizontal: 14, borderWidth: 2, borderColor: PALETTE.ink, borderRadius: 12, backgroundColor: PALETTE.card },
  logsBtnText: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, marginLeft: 6, letterSpacing: 0.5 },

  // --- BUFFER WRAPPER FOR SHADOW LIMITS ---
  cardWrapper: { marginBottom: 36, overflow: 'visible' },

  // --- EMERGENCY BANNER ---
  emergencyCard: { paddingHorizontal: 18, paddingVertical: 16 },
  emergencyContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  emergencyIconBox: { width: 44, height: 44, borderRadius: 12, borderWidth: 2, borderColor: PALETTE.ink, backgroundColor: PALETTE.card, justifyContent: 'center', alignItems: 'center' },
  emergencyTextWrap: { flex: 1, marginLeft: 14 },
  emergencyTitle: { fontFamily: THEME.font.bold, fontSize: 16, color: PALETTE.ink, marginBottom: 2 },
  emergencySub: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.ink, opacity: 0.7, letterSpacing: 0.5 },

  // --- STATS COMPONENT GRID (PURE LIGHT MODE) ---
  statsGrid: { flexDirection: 'row', gap: 12, marginBottom: 32 },
  statCol: { flex: 1 },
  statBoxLight: { paddingVertical: 14, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  statLabelDark: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.gray, letterSpacing: 0.2, marginBottom: 6 },
  statValueDark: { fontFamily: THEME.font.bold, fontSize: 22, color: PALETTE.ink },

  // --- SECTION TITLE ---
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, paddingLeft: 2 },
  sectionTitle: { fontFamily: THEME.font.monoBold, color: PALETTE.ink, fontSize: 11, letterSpacing: 1 },
  liveIndicator: { flexDirection: 'row', alignItems: 'center', borderHeight: 1, borderWidth: 1, borderColor: PALETTE.ink, backgroundColor: PALETTE.card, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: PALETTE.green, marginRight: 6 },
  liveText: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.ink, letterSpacing: 0.5 },

  // --- DISPATCH CARDS COMPONENT ---
  dispatchCard: { paddingHorizontal: 16, paddingVertical: 18 },
  dispatchTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, borderBottomWidth: 1, borderColor: PALETTE.ink + '15', paddingBottom: 12 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, borderWidth: 1 },
  statusText: { fontFamily: THEME.font.monoBold, fontSize: 8, letterSpacing: 0.5 },
  dispatchId: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, letterSpacing: 0.5 },
  
  dispatchBody: { flexDirection: 'row', marginBottom: 20 },
  dispatchImgWrap: { width: 72, height: 72, borderRadius: 14, borderWidth: 2, borderColor: PALETTE.ink, overflow: 'hidden', marginRight: 14 },
  dispatchImg: { width: '100%', height: '100%' },
  dispatchInfo: { flex: 1, justifyContent: 'center' },
  targetTitle: { fontFamily: THEME.font.bold, fontSize: 13, color: PALETTE.ink, marginBottom: 8, lineHeight: 18 },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4, gap: 6 },
  detailText: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, letterSpacing: 0.2 },

  // --- ACTIONS SYSTEM ---
  dispatchAction: { flexDirection: 'row', gap: 12 },
  actionBtnMain: { flex: 1, height: 44, backgroundColor: PALETTE.card, borderWidth: 2, borderColor: PALETTE.ink, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  actionBtnText: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, letterSpacing: 0.5 },
  actionBtnMap: { width: 44, height: 44, backgroundColor: PALETTE.card, borderWidth: 2, borderColor: PALETTE.ink, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }
});
