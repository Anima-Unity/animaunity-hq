import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// IMPORT THEME ENGINE
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';

interface Campaign {
  id: string;
  title: string;
  target_amount: number;
  current_amount: number;
  is_active: boolean;
  featured_image_path?: string;
}

export default function PawFundScreen() {
  const router = useRouter();

  const CAMPAIGNS: Campaign[] = [
    {
      id: 'uuid-camp-1',
      title: 'EMERGENCY_SURGERY_UNIT_01',
      target_amount: 5000000,
      current_amount: 3250000,
      is_active: true
    }
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      
      {/* ================= HEADER: LEFT HUD ALIGNED (Sesuai Komponen Global) ================= */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} activeOpacity={0.7}>
          <Ionicons name="arrow-back" size={24} color={PALETTE.ink} />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.sysTag}>MOD_04 // RESOURCE_MGMT</Text>
          <Text style={styles.headerTitle}>PAW_FUND</Text>
        </View>
      </View>

      {/* ================= SCROLLABLE CAMPAIGNS ================= */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {CAMPAIGNS.map((item) => {
          const progress = (item.current_amount / item.target_amount) * 100;
          return (
            /* Pembungkus luar statis untuk memberikan ruang bagi bayangan Bento tanpa tabrakan vertikal */
            <View key={item.id} style={styles.cardWrapper}>
              <BentoCard bg={PALETTE.card} shadowBg={PALETTE.green} radius={32} style={styles.campCard}>
                
                {/* Meta HUD Top */}
                <View style={styles.campHeader}>
                  <Text style={styles.campId}>ID: {item.id.substring(0, 8).toUpperCase()}</Text>
                  <View style={styles.activePill}>
                    <Text style={styles.activeText}>ACTIVE</Text>
                  </View>
                </View>
                
                {/* Judul Kampanye */}
                <Text style={styles.campTitle}>{item.title}</Text>
                
                {/* Progress Bar Container */}
                <View style={styles.progressContainer}>
                  <View style={styles.progressLabelRow}>
                    <Text style={styles.progLabel}>FUND_COLLECTED</Text>
                    <Text style={styles.progVal}>{progress.toFixed(1)}%</Text>
                  </View>
                  <View style={styles.track}>
                    <View style={[styles.fill, { width: `${progress}%` }]} />
                  </View>
                </View>

                {/* Grid Statistik Target & Tombol Aksi Bersama */}
                <View style={styles.actionRow}>
                  <View style={styles.targetBlock}>
                    <Text style={styles.statLabel}>TARGET</Text>
                    <Text style={styles.statVal}>Rp {item.target_amount.toLocaleString()}</Text>
                  </View>
                  
                  {/* Mengganti BentoCard dengan TouchableOpacity Brutalist Murni ber-lebar tetap */}
                  <TouchableOpacity 
                    style={styles.donateBtn} 
                    onPress={() => console.log('Donate to:', item.id)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.donateText}>DONATE</Text>
                  </TouchableOpacity>
                </View>

              </BentoCard>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  scrollContent: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 40 },
  
  // --- HEADER ARCHITECTURE (LEFT HUD) ---
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 16 },
  backBtn: { padding: 8, marginRight: 8, marginLeft: -8, borderWidth: 2, borderColor: PALETTE.ink, borderRadius: 12, backgroundColor: PALETTE.card },
  headerTitleWrap: { flex: 1, marginLeft: 4 },
  sysTag: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.green, letterSpacing: 1, marginBottom: 2 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 22, color: PALETTE.ink, textTransform: 'uppercase' },

  // --- CARD CONTAINER COMPONENT ---
  cardWrapper: { marginBottom: 36, overflow: 'visible' },
  campCard: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 24 },
  campHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  campId: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, letterSpacing: 0.5 },
  
  activePill: { backgroundColor: PALETTE.green + '10', borderWidth: 1, borderColor: PALETTE.green, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  activeText: { fontFamily: THEME.font.monoBold, fontSize: 7, color: PALETTE.green, letterSpacing: 0.5 },
  
  campTitle: { fontFamily: THEME.font.bold, fontSize: 18, color: PALETTE.ink, marginBottom: 24, letterSpacing: 0.2 },
  
  // --- PROGRESS HUD BAR ---
  progressContainer: { marginBottom: 24 },
  progressLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  progLabel: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, letterSpacing: 0.2 },
  progVal: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink },
  track: { height: 12, backgroundColor: PALETTE.paper, borderRadius: 6, borderWidth: 2, borderColor: PALETTE.ink, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: PALETTE.green },
  
  // --- LOWER GRID: ACTION & PARAMETERS ---
  // Menggunakan space-between dan memastikan kontainer anak membagi porsi flex dengan adil
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', width: '100%' },
  targetBlock: { flex: 1, marginRight: 12 },
  statLabel: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, marginBottom: 4, letterSpacing: 0.2 },
  statVal: { fontFamily: THEME.font.bold, fontSize: 20, color: PALETTE.ink },
  
  // Membatasi lebar tombol DONATE menggunakan minWidth dan height solid agar pas di dalam kartu
  donateBtn: { 
    minWidth: 110,
    height: 44,
    flexDirection: 'row',
    alignItems: 'center', 
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: PALETTE.ink,
    borderRadius: 12,
    backgroundColor: PALETTE.card
  },
  donateText: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, letterSpacing: 1 }
});
