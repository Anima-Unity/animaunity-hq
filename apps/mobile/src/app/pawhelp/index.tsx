import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, BrutalistModal } from '@/components/ui';

// TS Interface sesuai public.campaigns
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
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={12} onPress={() => router.back()} style={styles.iconCard}>
          <Ionicons name="arrow-back" size={20} color={PALETTE.ink} />
        </BentoCard>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.sysTag}>MOD_04 // RESOURCE_MGMT</Text>
          <Text style={styles.headerTitle}>PAW_FUND</Text>
        </View>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {CAMPAIGNS.map((item) => {
          const progress = (item.current_amount / item.target_amount) * 100;
          return (
            <BentoCard key={item.id} bg={PALETTE.card} shadowBg={PALETTE.green} radius={24} style={styles.campCard}>
              <View style={styles.campHeader}>
                <Text style={styles.campId}>ID: {item.id.substring(0, 8).toUpperCase()}</Text>
                <View style={styles.activePill}><Text style={styles.activeText}>ACTIVE</Text></View>
              </View>
              
              <Text style={styles.campTitle}>{item.title}</Text>
              
              <View style={styles.progressContainer}>
                <View style={styles.progressLabelRow}>
                  <Text style={styles.progLabel}>FUND_COLLECTED</Text>
                  <Text style={styles.progVal}>{progress.toFixed(1)}%</Text>
                </View>
                <View style={styles.track}><View style={[styles.fill, { width: `${progress}%` }]} /></View>
              </View>

              <View style={styles.statsRow}>
                <View>
                  <Text style={styles.statLabel}>TARGET</Text>
                  <Text style={styles.statVal}>Rp {item.target_amount.toLocaleString()}</Text>
                </View>
                <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={12} style={styles.donateBtn}>
                  <Text style={styles.donateText}>DONATE</Text>
                </BentoCard>
              </View>
            </BentoCard>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  scrollContent: { padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  iconCard: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center' },
  headerTitleWrap: { flex: 1, alignItems: 'center' },
  sysTag: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.green, letterSpacing: 1 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 18, color: PALETTE.ink },
  campCard: { padding: 20, marginBottom: 20 },
  campHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  campId: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.gray },
  activePill: { backgroundColor: PALETTE.paper, borderWidth: 1, borderColor: PALETTE.green, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  activeText: { fontFamily: THEME.font.monoBold, fontSize: 7, color: PALETTE.green },
  campTitle: { fontFamily: THEME.font.bold, fontSize: 16, color: PALETTE.ink, marginBottom: 20 },
  progressContainer: { marginBottom: 20 },
  progressLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  progLabel: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.gray },
  progVal: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.ink },
  track: { height: 8, backgroundColor: PALETTE.paper, borderRadius: 4, borderWidth: 1, borderColor: PALETTE.ink, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: PALETTE.green },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statLabel: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.gray },
  statVal: { fontFamily: THEME.font.bold, fontSize: 18, color: PALETTE.ink },
  donateBtn: { paddingHorizontal: 16, paddingVertical: 10 },
  donateText: { fontFamily: THEME.font.bold, fontSize: 10, color: PALETTE.ink }
});
