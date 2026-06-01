import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

// IMPORT THEME ENGINE
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, BrutalistModal } from '@/components/ui';

const { width } = Dimensions.get('window');

export default function ReportsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      
      {/* ================= HEADER: INCIDENT_CMD ================= */}
      <View style={styles.header}>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.sysTag}>DISPATCH_UNIT // ONLINE</Text>
          <Text style={styles.headerTitle}>INCIDENT_CMD</Text>
        </View>
        <BentoCard bg={PALETTE.card} shadowBg={PALETTE.yellow} radius={12} onPress={() => console.log('Archive')} style={styles.archiveBtn}>
          <Ionicons name="archive" size={16} color={PALETTE.ink} />
          <Text style={styles.archiveText}>LOGS</Text>
        </BentoCard>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* ================= EMERGENCY OVERRIDE (CREATE REPORT) ================= */}
        <View style={styles.emergencyWrap}>
          <BentoCard bg={PALETTE.coral} shadowBg={PALETTE.ink} radius={24} onPress={() => console.log('Create Report')} style={styles.emergencyCard}>
            <View style={styles.emergencyContent}>
              <View style={styles.emergencyIconBox}>
                <Ionicons name="warning" size={32} color={PALETTE.coral} />
              </View>
              <View style={styles.emergencyTextWrap}>
                <Text style={styles.emergencyTitle}>EMERGENCY_REPORT</Text>
                <Text style={styles.emergencySub}>INITIATE RESCUE PROTOCOL</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
            </View>
            {/* Cyberpunk accent lines */}
            <View style={styles.accentLine} />
          </BentoCard>
        </View>

        {/* ================= STATUS OVERVIEW ================= */}
        <View style={styles.statsGrid}>
          <View style={styles.statCol}>
            <BentoCard bg={PALETTE.ink} shadowBg={PALETTE.teal} radius={16} style={styles.statBoxDark}>
              <Text style={styles.statLabelLight}>ACTIVE_CASES</Text>
              <Text style={styles.statValueLight}>03</Text>
            </BentoCard>
          </View>
          <View style={styles.statCol}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={16} style={styles.statBoxLight}>
              <Text style={styles.statLabelDark}>PENDING</Text>
              <Text style={styles.statValueDark}>12</Text>
            </BentoCard>
          </View>
          <View style={styles.statCol}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.green} radius={16} style={styles.statBoxLight}>
              <Text style={styles.statLabelDark}>RESOLVED</Text>
              <Text style={styles.statValueDark}>84</Text>
            </BentoCard>
          </View>
        </View>

        {/* ================= ACTIVE DISPATCHES ================= */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>ACTIVE_DISPATCHES</Text>
          <View style={styles.liveIndicator}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>SYNCED</Text>
          </View>
        </View>

        {/* Dispatch Card 1: En Route */}
        <View style={styles.dispatchWrap}>
          <BentoCard bg={PALETTE.paper} shadowBg={PALETTE.ink} radius={20} style={styles.dispatchCard}>
            <View style={styles.dispatchTop}>
              <View style={[styles.statusBadge, { backgroundColor: PALETTE.teal }]}>
                <Text style={styles.statusText}>EN_ROUTE</Text>
              </View>
              <Text style={styles.dispatchId}>REP-202605-089</Text>
            </View>
            
            <View style={styles.dispatchBody}>
              <View style={styles.dispatchImgWrap}>
                <Image source={{ uri: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' }} style={styles.dispatchImg} />
              </View>
              <View style={styles.dispatchInfo}>
                <Text style={styles.targetTitle}>KUCING TERJEBAK DI GORONG-GORONG</Text>
                <View style={styles.detailRow}>
                  <Ionicons name="location" size={12} color={PALETTE.ink} />
                  <Text style={styles.detailText}>BEKASI TIMUR • 4.2 KM</Text>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons name="person" size={12} color={PALETTE.ink} />
                  <Text style={styles.detailText}>REPORTER: USR_102</Text>
                </View>
              </View>
            </View>

            <View style={styles.dispatchAction}>
              <TouchableOpacity style={styles.actionBtnDark}>
                <Text style={styles.actionBtnTextLight}>UPDATE_STATUS</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtnLight}>
                <Ionicons name="map" size={16} color={PALETTE.ink} />
              </TouchableOpacity>
            </View>
          </BentoCard>
        </View>

        {/* Dispatch Card 2: Waiting Medic */}
        <View style={styles.dispatchWrap}>
          <BentoCard bg={PALETTE.paper} shadowBg={PALETTE.ink} radius={20} style={styles.dispatchCard}>
            <View style={styles.dispatchTop}>
              <View style={[styles.statusBadge, { backgroundColor: PALETTE.yellow }]}>
                <Text style={styles.statusText}>WAITING_MEDIC</Text>
              </View>
              <Text style={styles.dispatchId}>REP-202605-088</Text>
            </View>
            
            <View style={styles.dispatchBody}>
              <View style={styles.dispatchImgWrap}>
                <Image source={{ uri: 'https://images.unsplash.com/photo-1537151608804-ea2f1ea14a15?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' }} style={styles.dispatchImg} />
              </View>
              <View style={styles.dispatchInfo}>
                <Text style={styles.targetTitle}>ANJING LIAR LUKA TABRAK LARI</Text>
                <View style={styles.detailRow}>
                  <Ionicons name="location" size={12} color={PALETTE.ink} />
                  <Text style={styles.detailText}>TAMBUN SELATAN • 7.1 KM</Text>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons name="person" size={12} color={PALETTE.ink} />
                  <Text style={styles.detailText}>REPORTER: ANON_X</Text>
                </View>
              </View>
            </View>

            <View style={styles.dispatchAction}>
              <TouchableOpacity style={[styles.actionBtnDark, { backgroundColor: PALETTE.coral }]}>
                <Text style={styles.actionBtnTextLight}>REQUEST_VET</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtnLight}>
                <Ionicons name="map" size={16} color={PALETTE.ink} />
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
  scrollContent: { padding: 16, paddingBottom: 140 },

  // --- HEADER ---
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 16 },
  headerTitleWrap: { flex: 1 },
  sysTag: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.teal, letterSpacing: 1, marginBottom: 2 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 24, color: PALETTE.ink, letterSpacing: -0.5 },
  archiveBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8 },
  archiveText: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, marginLeft: 6, letterSpacing: 1 },

  // --- EMERGENCY OVERRIDE ---
  emergencyWrap: { marginBottom: 24 },
  emergencyCard: { padding: 20, overflow: 'hidden' },
  emergencyContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', zIndex: 2 },
  emergencyIconBox: { width: 48, height: 48, borderRadius: 12, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center' },
  emergencyTextWrap: { flex: 1, marginLeft: 16 },
  emergencyTitle: { fontFamily: THEME.font.bold, fontSize: 18, color: '#FFFFFF', letterSpacing: 0.5, marginBottom: 4 },
  emergencySub: { fontFamily: THEME.font.monoBold, fontSize: 9, color: '#FFFFFF', opacity: 0.9, letterSpacing: 1 },
  accentLine: { position: 'absolute', bottom: -10, right: -20, width: 120, height: 120, borderRadius: 60, borderWidth: 4, borderColor: '#FFFFFF', opacity: 0.1, zIndex: 1 },

  // --- STATS GRID ---
  statsGrid: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  statCol: { flex: 1 },
  statBoxDark: { padding: 12, alignItems: 'center', justifyContent: 'center' },
  statLabelLight: { fontFamily: THEME.font.monoBold, fontSize: 8, color: '#FFFFFF', opacity: 0.8, letterSpacing: 0.5, marginBottom: 4 },
  statValueLight: { fontFamily: THEME.font.bold, fontSize: 24, color: '#FFFFFF' },
  statBoxLight: { padding: 12, alignItems: 'center', justifyContent: 'center' },
  statLabelDark: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.gray, letterSpacing: 0.5, marginBottom: 4 },
  statValueDark: { fontFamily: THEME.font.bold, fontSize: 24, color: PALETTE.ink },

  // --- SECTION HEADER ---
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontFamily: THEME.font.monoBold, color: PALETTE.ink, fontSize: 12, letterSpacing: 1 },
  liveIndicator: { flexDirection: 'row', alignItems: 'center', backgroundColor: PALETTE.ink, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: PALETTE.green, marginRight: 6 },
  liveText: { fontFamily: THEME.font.monoBold, fontSize: 8, color: '#FFFFFF', letterSpacing: 1 },

  // --- DISPATCH CARDS ---
  dispatchWrap: { marginBottom: 16 },
  dispatchCard: { padding: 16 },
  dispatchTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, borderBottomWidth: 1, borderColor: PALETTE.ink, paddingBottom: 12 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, borderWidth: 1, borderColor: PALETTE.ink },
  statusText: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.ink, letterSpacing: 1 },
  dispatchId: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.gray, letterSpacing: 0.5 },
  
  dispatchBody: { flexDirection: 'row', marginBottom: 16 },
  dispatchImgWrap: { width: 70, height: 70, borderRadius: 8, borderWidth: 1, borderColor: PALETTE.ink, overflow: 'hidden', marginRight: 12 },
  dispatchImg: { width: '100%', height: '100%' },
  dispatchInfo: { flex: 1, justifyContent: 'center' },
  targetTitle: { fontFamily: THEME.font.bold, fontSize: 13, color: PALETTE.ink, marginBottom: 8, lineHeight: 18, textTransform: 'uppercase' },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  detailText: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.ink, marginLeft: 6, letterSpacing: 0.5 },

  dispatchAction: { flexDirection: 'row', gap: 12 },
  actionBtnDark: { flex: 1, backgroundColor: PALETTE.ink, paddingVertical: 12, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  actionBtnTextLight: { fontFamily: THEME.font.monoBold, fontSize: 10, color: '#FFFFFF', letterSpacing: 1 },
  actionBtnLight: { width: 44, height: 44, backgroundColor: PALETTE.card, borderWidth: 1, borderColor: PALETTE.ink, borderRadius: 8, alignItems: 'center', justifyContent: 'center' }
});
