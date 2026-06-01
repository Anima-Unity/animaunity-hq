import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

// IMPORT THEME ENGINE
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, BrutalistModal } from '@/components/ui';

export default function CommunityScreen() {
  return (
    <SafeAreaView style={styles.container}>
      
      {/* ================= HEADER: COMM_LINK ================= */}
      <View style={styles.header}>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.sysTag}>ANIMA_NETWORK // ONLINE</Text>
          <Text style={styles.headerTitle}>COMM_LINK</Text>
        </View>
        <BentoCard bg={PALETTE.card} shadowBg={PALETTE.teal} radius={12} onPress={() => console.log('Guidelines')} style={styles.rulesBtn}>
          <Ionicons name="shield-checkmark" size={16} color={PALETTE.ink} />
          <Text style={styles.rulesText}>GUIDELINES</Text>
        </BentoCard>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* ================= QUICK FILTERS ================= */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          <View style={styles.filterWrap}>
            <BentoCard bg={PALETTE.ink} shadowBg={PALETTE.coral} radius={20} style={styles.filterPill}>
              <Text style={[styles.filterText, { color: '#FFFFFF' }]}>[ ALL_TOPICS ]</Text>
            </BentoCard>
          </View>
          <View style={styles.filterWrap}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.teal} radius={20} style={styles.filterPill}>
              <Text style={styles.filterText}>#RESCUE_LOGS</Text>
            </BentoCard>
          </View>
          <View style={styles.filterWrap}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.yellow} radius={20} style={styles.filterPill}>
              <Text style={styles.filterText}>#VET_ADVICE</Text>
            </BentoCard>
          </View>
          <View style={styles.filterWrap}>
             <BentoCard bg={PALETTE.card} shadowBg={PALETTE.purple} radius={20} style={styles.filterPill}>
              <Text style={styles.filterText}>#URGENT_SOS</Text>
            </BentoCard>
          </View>
        </ScrollView>

        {/* ================= PINNED THREAD ================= */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>PINNED_UPDATES</Text>
        </View>
        
        <View style={styles.threadWrap}>
          <BentoCard bg={PALETTE.card} shadowBg={PALETTE.coral} radius={16} style={styles.pinnedCard}>
             <View style={styles.threadTop}>
               <View style={styles.tagWrap}><Text style={styles.tagText}>ANNOUNCEMENT</Text></View>
               <Text style={styles.timestamp}>ANIMA_HQ • 2H AGO</Text>
             </View>
             <Text style={styles.threadTitle}>SOP: Urban Stray Animal Evacuation (Rev 2.4)</Text>
             <Text style={styles.threadSnippet} numberOfLines={2}>
               Always maintain a calm approach to minimize animal stress during rescue. Use a standard secure carrier and immediately contact the nearest shelter if contagious symptoms are observed.
             </Text>
             
             <View style={styles.threadStats}>
               <View style={styles.statItem}>
                 <Ionicons name="chatbox" size={14} color={PALETTE.ink} />
                 <Text style={styles.statText}>128 REPLIES</Text>
               </View>
               <View style={styles.statItem}>
                 <Ionicons name="eye" size={14} color={PALETTE.ink} />
                 <Text style={styles.statText}>4.2K VIEWS</Text>
               </View>
             </View>
          </BentoCard>
        </View>

        {/* ================= RECENT THREADS ================= */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>LIVE_FEED</Text>
        </View>

        <View style={styles.threadWrap}>
          <BentoCard bg={PALETTE.paper} shadowBg={PALETTE.ink} radius={16} style={styles.threadCard}>
             <View style={styles.threadTop}>
               <View style={[styles.tagWrap, {backgroundColor: PALETTE.yellow}]}><Text style={[styles.tagText, {color: PALETTE.ink}]}>VET_ADVICE</Text></View>
               <Text style={styles.timestamp}>USR_889 • 15M AGO</Text>
             </View>
             <Text style={styles.threadTitle}>Daily nutritional recommendations for post-sterilization kittens?</Text>
             
             <View style={styles.threadStats}>
               <View style={styles.statItem}>
                 <Ionicons name="chatbox" size={14} color={PALETTE.ink} />
                 <Text style={styles.statText}>12 REPLIES</Text>
               </View>
               <View style={styles.statItem}>
                 <Ionicons name="arrow-up-circle" size={14} color={PALETTE.green} />
                 <Text style={styles.statText}>+45 UPVOTES</Text>
               </View>
             </View>
          </BentoCard>
        </View>

        <View style={styles.threadWrap}>
          <BentoCard bg={PALETTE.paper} shadowBg={PALETTE.ink} radius={16} style={styles.threadCard}>
             <View style={styles.threadTop}>
               <View style={[styles.tagWrap, {backgroundColor: PALETTE.teal}]}><Text style={[styles.tagText, {color: PALETTE.ink}]}>RESCUE_LOGS</Text></View>
               <Text style={styles.timestamp}>VET_SARAH • 1H AGO</Text>
             </View>
             <Text style={styles.threadTitle}>Emergency first aid for open wounds using basic medical supplies</Text>
             
             <View style={styles.threadStats}>
               <View style={styles.statItem}>
                 <Ionicons name="chatbox" size={14} color={PALETTE.ink} />
                 <Text style={styles.statText}>84 REPLIES</Text>
               </View>
               <View style={styles.statItem}>
                 <Ionicons name="arrow-up-circle" size={14} color={PALETTE.green} />
                 <Text style={styles.statText}>+210 UPVOTES</Text>
               </View>
             </View>
          </BentoCard>
        </View>

      </ScrollView>

      {/* ================= FAB CREATE POST ================= */}
      <View style={styles.fabWrap}>
         <BentoCard bg={PALETTE.ink} shadowBg={PALETTE.teal} radius={24} onPress={() => console.log('New Post')} style={styles.fab}>
           <Ionicons name="create-outline" size={28} color="#FFFFFF" />
         </BentoCard>
      </View>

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
  sysTag: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.coral, letterSpacing: 1, marginBottom: 2 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 24, color: PALETTE.ink, letterSpacing: -0.5 },
  rulesBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 8 },
  rulesText: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, marginLeft: 4, letterSpacing: 1 },

  // --- FILTERS ---
  filterScroll: { marginBottom: 24, paddingLeft: 16 },
  filterWrap: { marginRight: 12, paddingBottom: 8 },
  filterPill: { paddingHorizontal: 14, paddingVertical: 8 },
  filterText: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, letterSpacing: 0.5 },

  // --- SECTION HEADER ---
  sectionHeader: { marginBottom: 12 },
  sectionTitle: { fontFamily: THEME.font.monoBold, color: PALETTE.ink, fontSize: 12, letterSpacing: 1 },

  // --- THREAD CARDS ---
  threadWrap: { marginBottom: 16 },
  pinnedCard: { padding: 16, borderWidth: 2, borderColor: PALETTE.coral },
  threadCard: { padding: 16 },
  
  threadTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  tagWrap: { backgroundColor: PALETTE.ink, paddingHorizontal: 6, paddingVertical: 3, borderRadius: 4 },
  tagText: { fontFamily: THEME.font.monoBold, fontSize: 8, color: '#FFFFFF', letterSpacing: 1 },
  timestamp: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray },
  
  threadTitle: { fontFamily: THEME.font.bold, fontSize: 16, color: PALETTE.ink, marginBottom: 8, lineHeight: 22 },
  threadSnippet: { fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.gray, lineHeight: 16, marginBottom: 16 },
  
  threadStats: { flexDirection: 'row', borderTopWidth: 1, borderColor: PALETTE.ink, paddingTop: 12, gap: 16 },
  statItem: { flexDirection: 'row', alignItems: 'center' },
  statText: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, marginLeft: 6, letterSpacing: 0.5 },

  // --- FAB ---
  fabWrap: { position: 'absolute', bottom: 20, right: 20, width: 60, height: 60 },
  fab: { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center', borderRadius: 20 }
});
