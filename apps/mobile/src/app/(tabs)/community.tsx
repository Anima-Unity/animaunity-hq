import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';

// Import Custom Hooks & Sub-Components
import { useCommunity, TopicFilter } from '@/features/community/hooks/useCommunity';
import { TopicFilterPill } from '@/features/community/components/TopicFilterPill';
import { ThreadCard } from '@/features/community/components/ThreadCard';

export default function CommunityScreen() {
  const {
    activeFilter,
    pinnedThread,
    filteredFeeds,
    handleFilterPress,
    handleGuidelinesPress,
    handleCreatePostPress
  } = useCommunity();

  const filterOptions: { type: TopicFilter; label: string; shadow: string }[] = [
    { type: 'ALL', label: '[ ALL_TOPICS ]', shadow: PALETTE.coral },
    { type: 'RESCUE_LOGS', label: '#RESCUE_LOGS', shadow: PALETTE.teal },
    { type: 'VET_ADVICE', label: '#VET_ADVICE', shadow: PALETTE.yellow },
    { type: 'URGENT_SOS', label: '#URGENT_SOS', shadow: PALETTE.purple },
  ];

  return (
    <SafeAreaView style={styles.container}>
      
      {/* ================= HEADER ================= */}
      <View style={styles.header}>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.sysTag}>ANIMA_NETWORK // ONLINE</Text>
          <Text style={styles.headerTitle}>COMM_LINK</Text>
        </View>
        <BentoCard bg={PALETTE.card} shadowBg={PALETTE.teal} radius={12} onPress={handleGuidelinesPress} style={styles.rulesBtn}>
          <Ionicons name="shield-checkmark" size={16} color={PALETTE.ink} />
          <Text style={styles.rulesText}>GUIDELINES</Text>
        </BentoCard>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* ================= QUICK FILTERS ================= */}
        <View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
            {filterOptions.map((opt) => (
              <TopicFilterPill
                key={opt.type}
                type={opt.type}
                label={opt.label}
                shadowColor={opt.shadow}
                isSelected={activeFilter === opt.type}
                onPress={() => handleFilterPress(opt.type)}
              />
            ))}
          </ScrollView>
        </View>

        {/* ================= PINNED THREAD ================= */}
        {activeFilter === 'ALL' && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>PINNED_UPDATES</Text>
            </View>
            <ThreadCard data={pinnedThread} />
          </>
        )}

        {/* ================= LIVE FEED ================= */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>LIVE_FEED</Text>
        </View>

        {filteredFeeds.map((feed) => (
          <ThreadCard key={feed.id} data={feed} />
        ))}

      </ScrollView>

      {/* ================= FAB CREATE POST ================= */}
      <View style={styles.fabWrap}>
         <BentoCard bg={PALETTE.ink} shadowBg={PALETTE.teal} radius={24} onPress={handleCreatePostPress} style={styles.fab}>
           <Ionicons name="create-outline" size={28} color="#FFFFFF" />
         </BentoCard>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  scrollContent: { padding: 16, paddingBottom: 140 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 16 },
  headerTitleWrap: { flex: 1 },
  sysTag: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.coral, letterSpacing: 1, marginBottom: 2 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 24, color: PALETTE.ink, letterSpacing: -0.5 },
  rulesBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 8 },
  rulesText: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, marginLeft: 4, letterSpacing: 1 },
  filterScroll: { marginBottom: 24, paddingLeft: 16 },
  fabWrap: { position: 'absolute', bottom: 20, right: 20, width: 60, height: 60 },
  fab: { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center', borderRadius: 20 },
  sectionHeader: { marginBottom: 12 },
  sectionTitle: { fontFamily: THEME.font.monoBold, color: PALETTE.ink, fontSize: 12, letterSpacing: 1 },
});
