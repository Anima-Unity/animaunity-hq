import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// IMPORT THEME ENGINE
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, BrutalistModal } from '@/components/ui';

// 1. TypeScript Interface sesuai skema public.shelters
interface ShelterEntity {
  id: string;
  name: string;
  description: string;
  address: string;
  phone_number: string;
  email: string;
  status: 'pending' | 'approved' | string;
  website?: string;
}

export default function ShelterHub() {
  const router = useRouter();

  // Mock Data ditarik dari skema shelters
  const SHELTER_LIST: ShelterEntity[] = [
    {
      id: 'uuid-shelter-1',
      name: 'BEKASI_CENTRAL_SHELTER',
      description: 'Pusat evakuasi utama area Bekasi Timur.',
      address: 'Jl. Ahmad Yani No. 12, Bekasi',
      phone_number: '0812-9902-XXXX',
      email: 'hq@bekasishelter.id',
      status: 'approved'
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      
      {/* ================= HEADER: LOGISTICS_UNIT ================= */}
      <View style={styles.header}>
        <View style={styles.backBtnWrap}>
          <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={12} onPress={() => router.back()} style={styles.iconCard}>
            <Ionicons name="arrow-back" size={20} color={PALETTE.ink} />
          </BentoCard>
        </View>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.sysTag}>MOD_03 // LOGISTICS_UNIT</Text>
          <Text style={styles.headerTitle}>SHELTER_HUB</Text>
        </View>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* ================= SECTION: ACTIVE_STATIONS ================= */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>ACTIVE_STATIONS // NEARBY</Text>
            <Text style={styles.sectionLink}>[ MAP_VIEW ]</Text>
          </View>

          {SHELTER_LIST.map((shelter) => (
            <BentoCard key={shelter.id} bg={PALETTE.card} shadowBg={PALETTE.yellow} radius={24} style={styles.shelterCard}>
              
              {/* Top HUD Area */}
              <View style={styles.cardTop}>
                <View style={styles.titleArea}>
                  <Text style={styles.shelterName}>{shelter.name}</Text>
                  <View style={styles.statusRow}>
                    <View style={[styles.statusDot, { backgroundColor: shelter.status === 'approved' ? PALETTE.green : PALETTE.yellow }]} />
                    <Text style={styles.statusText}>SYS_STATUS: {shelter.status.toUpperCase()}</Text>
                  </View>
                </View>
                <Ionicons name="business" size={24} color={PALETTE.ink} />
              </View>

              <View style={styles.cardDivider} />

              {/* Info Grid */}
              <View style={styles.infoGrid}>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>LOC_DATA</Text>
                  <Text style={styles.infoValue} numberOfLines={1}>{shelter.address.toUpperCase()}</Text>
                </View>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>COM_LINK</Text>
                  <Text style={styles.infoValue}>{shelter.phone_number}</Text>
                </View>
              </View>

              {/* Action Area */}
              <View style={styles.actionArea}>
                <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={12} onPress={() => {}} style={styles.requestBtn}>
                  <Text style={styles.requestText}>REQUEST_EXTRACTION_POINT</Text>
                  <Ionicons name="chevron-forward" size={14} color={PALETTE.ink} />
                </BentoCard>
              </View>

              {/* HUD Decoration */}
              <View style={styles.hudOverlay}>
                <Text style={styles.hudText}>ID: {shelter.id.substring(0, 8).toUpperCase()}</Text>
              </View>
            </BentoCard>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  scrollContent: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 60 },

  // --- HEADER ---
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16 },
  backBtnWrap: { width: 44, height: 44 },
  iconCard: { width: '100%', height: '100%', padding: 0, justifyContent: 'center', alignItems: 'center' },
  headerTitleWrap: { flex: 1, alignItems: 'center' },
  sysTag: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.yellow, letterSpacing: 1.5, marginBottom: 2 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 16, color: PALETTE.ink, textTransform: 'uppercase' },

  // --- SECTION ---
  sectionWrap: { marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, letterSpacing: 1 },
  sectionLink: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.teal },

  // --- SHELTER CARD ---
  shelterCard: { padding: 20, overflow: 'hidden' },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  titleArea: { flex: 1 },
  shelterName: { fontFamily: THEME.font.bold, fontSize: 18, color: PALETTE.ink, letterSpacing: 0.5 },
  statusRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  statusDot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
  statusText: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.gray, letterSpacing: 0.5 },
  
  cardDivider: { height: 1, backgroundColor: PALETTE.ink, opacity: 0.1, marginVertical: 16 },

  infoGrid: { gap: 12 },
  infoItem: { width: '100%' },
  infoLabel: { fontFamily: THEME.font.monoBold, fontSize: 7, color: PALETTE.gray, marginBottom: 4, letterSpacing: 1 },
  infoValue: { fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.ink },

  actionArea: { marginTop: 20 },
  requestBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12 },
  requestText: { fontFamily: THEME.font.bold, fontSize: 10, color: PALETTE.ink, marginRight: 8, letterSpacing: 0.5 },

  hudOverlay: { position: 'absolute', bottom: 8, right: 12, opacity: 0.2 },
  hudText: { fontFamily: THEME.font.monoBold, fontSize: 6, color: PALETTE.ink }
});
