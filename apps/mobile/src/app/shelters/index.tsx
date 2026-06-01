import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// IMPORT THEME ENGINE
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';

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
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      
      {/* ================= HEADER: LEFT HUD ALIGNED (Sesuai 1000140250.jpg) ================= */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} activeOpacity={0.7}>
          <Ionicons name="arrow-back" size={24} color={PALETTE.ink} />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.sysTag}>MOD_03 // LOGISTICS_UNIT</Text>
          <Text style={styles.headerTitle}>SHELTER_HUB</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* ================= SECTION: ACTIVE_STATIONS ================= */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>ACTIVE_STATIONS // NEARBY</Text>
            <Text style={styles.sectionLink}>[ MAP_VIEW ]</Text>
          </View>

          {SHELTER_LIST.map((shelter) => (
            <BentoCard key={shelter.id} bg={PALETTE.card} shadowBg={PALETTE.ink} radius={32} style={styles.shelterCard}>
              
              {/* Top HUD Area */}
              <View style={styles.cardTop}>
                <View style={styles.titleArea}>
                  <Text style={styles.shelterName}>{shelter.name}</Text>
                  <View style={styles.statusRow}>
                    <View style={[styles.statusDot, { backgroundColor: shelter.status === 'approved' ? PALETTE.green : PALETTE.yellow }]} />
                    <Text style={styles.statusText}>SYS_STATUS: {shelter.status.toUpperCase()}</Text>
                  </View>
                </View>
                <Ionicons name="business-outline" size={24} color={PALETTE.ink} style={styles.buildingIcon} />
              </View>

              <View style={styles.cardDivider} />

              {/* Info Grid Data */}
              <View style={styles.infoGrid}>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>LOC_DATA</Text>
                  <Text style={styles.infoValue}>{shelter.address.toUpperCase()}</Text>
                </View>
                <View style={styles.infoItem}>
                  <Text style={styles.infoLabel}>COM_LINK</Text>
                  <Text style={styles.infoValue}>{shelter.phone_number}</Text>
                </View>
              </View>

              {/* Action Area Brutalist Button */}
              <View style={styles.actionArea}>
                <TouchableOpacity style={styles.requestBtn} onPress={() => {}} activeOpacity={0.8}>
                  <Text style={styles.requestText}>REQUEST_EXTRACTION_POINT</Text>
                  <Ionicons name="chevron-forward" size={14} color={PALETTE.ink} />
                </TouchableOpacity>
              </View>

              {/* HUD Decoration Meta */}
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
  scrollContent: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 40 },

  // --- HEADER ARCHITECTURE (LEFT STACKED) ---
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 16 },
  backBtn: { padding: 8, marginRight: 8, marginLeft: -8, borderWidth: 2, borderColor: PALETTE.ink, borderRadius: 12, backgroundColor: PALETTE.card },
  headerTitleWrap: { flex: 1, marginLeft: 4 },
  sysTag: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.yellow, letterSpacing: 1, marginBottom: 2 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 22, color: PALETTE.ink, textTransform: 'uppercase' },

  // --- SECTION TITLE ---
  sectionWrap: { marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, letterSpacing: 1 },
  sectionLink: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.teal, letterSpacing: 0.5 },

  // --- MONOLITHIC SHELTER CARD ---
  shelterCard: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 32, position: 'relative' },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  titleArea: { flex: 1 },
  shelterName: { fontFamily: THEME.font.bold, fontSize: 18, color: PALETTE.ink, letterSpacing: 0.2 },
  statusRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  statusDot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
  statusText: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.gray, letterSpacing: 0.5 },
  buildingIcon: { marginTop: 2, opacity: 0.85 },
  
  cardDivider: { height: 1, backgroundColor: PALETTE.ink + '15', marginVertical: 20 },

  infoGrid: { gap: 16, marginBottom: 20 },
  infoItem: { width: '100%' },
  infoLabel: { fontFamily: THEME.font.monoBold, fontSize: 8, color: '#A0A0A0', marginBottom: 6, letterSpacing: 0.5 },
  infoValue: { fontFamily: THEME.font.bold, fontSize: 13, color: PALETTE.ink, letterSpacing: 0.3 },

  // --- BRUTALIST BUTTON PATTERN ---
  actionArea: { marginTop: 8 },
  requestBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    height: 48,
    borderWidth: 2,
    borderColor: PALETTE.ink,
    borderRadius: 14,
    backgroundColor: PALETTE.card,
    gap: 4
  },
  requestText: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, letterSpacing: 1 },

  // --- ABSOLUTE METADATA ---
  hudOverlay: { position: 'absolute', bottom: 10, right: 16 },
  hudText: { fontFamily: THEME.font.monoBold, fontSize: 7, color: PALETTE.gray, letterSpacing: 0.5 }
});
