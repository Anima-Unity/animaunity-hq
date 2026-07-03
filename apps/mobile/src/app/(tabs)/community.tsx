// apps/mobile/src/app/(tabs)/community.tsx atau lokasi berkas CommunityScreen Anda
import React, { useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui'; // Menggunakan Clean Card adaptif kita
import { useThemeColor } from '@/hooks/useThemeColor';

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

  // Master Adaptive Design Tokens (Light/Dark Mode Aware)
  const appBackground = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const cardBg = useThemeColor({}, 'card');
  const borderDefault = useThemeColor({}, 'border');
  
  const primaryTint = useThemeColor({}, 'tint');       // Forest Green (#1A4D33)
  const accentColor = useThemeColor({}, 'accent');       // Soft Red State

  // MODIFIKASI ANIMASI: Migrasi penuh ke Skala (Scale) premium anti-crash
  const rulesBtnScale = useRef(new Animated.Value(1)).current;
  const fabScale = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  // Modern Clean Copywriting Matrix untuk Filter Pills
  const filterOptions: { type: TopicFilter; label: string }[] = [
    { type: 'ALL',         label: 'All Topics' },
    { type: 'RESCUE_LOGS', label: 'Rescue Logs' },
    { type: 'VET_ADVICE',  label: 'Vet Advice' },
    { type: 'URGENT_SOS',  label: 'Urgent SOS' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
      
      {/* ================= HEADER SECTION ================= */}
      <View style={[styles.header, { borderBottomColor: borderDefault }]}>
        <View style={styles.headerTitleWrap}>
          <Text style={[styles.sysTag, { color: primaryTint }]}>Unity Hub</Text>
          <Text style={[styles.headerTitle, { color: textColor }]}>Community Forum</Text>
        </View>
        
        <Animated.View style={{ transform: [{ scale: rulesBtnScale }] }}>
          <Pressable 
            style={({ pressed }) => [
              styles.rulesBtn, 
              { borderColor: borderDefault, borderWidth: THEME.border.width, backgroundColor: cardBg }, 
              pressed && styles.controlPressed
            ]}
            onPressIn={() => createPressAnimation(rulesBtnScale, 0.95).start()}
            onPressOut={() => createPressAnimation(rulesBtnScale, 1).start()}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              handleGuidelinesPress();
            }}
          >
            <Ionicons name="shield-checkmark-outline" size={15} color={primaryTint} />
            <Text style={[styles.rulesText, { color: primaryTint }]}>Guidelines</Text>
          </Pressable>
        </Animated.View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* ================= QUICK FILTERS SECTION ================= */}
        <View style={styles.filterScrollWrap}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll} contentContainerStyle={styles.filterScrollContent}>
            {filterOptions.map((opt) => (
              <TopicFilterPill
                key={opt.type}
                type={opt.type}
                label={opt.label}
                shadowColor={borderDefault} 
                isSelected={activeFilter === opt.type}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  handleFilterPress(opt.type);
                }}
              />
            ))}
          </ScrollView>
        </View>

        {/* ================= PINNED THREAD SECTION ================= */}
        {activeFilter === 'ALL' && pinnedThread && (
          <View style={styles.threadBlockWrap}>
            <View style={styles.sectionHeader}>
              <View style={styles.titleRow}>
                <Ionicons name="pin" size={14} color={accentColor} style={{ marginRight: 6 }} />
                <Text style={[styles.sectionTitle, { color: textColor }]}>Pinned Announcements</Text>
              </View>
            </View>
            <ThreadCard data={pinnedThread} />
          </View>
        )}

        {/* ================= LIVE FEED SECTION ================= */}
        <View style={styles.threadBlockWrap}>
          <View style={styles.sectionHeader}>
            <View style={styles.titleRow}>
              <Ionicons name="chatbubbles" size={14} color={primaryTint} style={{ marginRight: 6 }} />
              <Text style={[styles.sectionTitle, { color: textColor }]}>Recent Discussions</Text>
            </View>
          </View>

          {filteredFeeds.map((feed) => (
            <View key={feed.id} style={styles.feedCardSpacing}>
              <ThreadCard data={feed} />
            </View>
          ))}
        </View>

      </ScrollView>

      {/* ================= FLOATING ACTION BUTTON (CREATE POST) ================= */}
      <Animated.View style={[styles.fabWrap, { transform: [{ scale: fabScale }] }]}>
         <Pressable
           onPressIn={() => createPressAnimation(fabScale, 0.92).start()}
           onPressOut={() => createPressAnimation(fabScale, 1).start()}
           onPress={() => {
             Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
             handleCreatePostPress();
           }}
           style={styles.pressableFAB}
         >
           <BentoCard bg={primaryTint} borderColor="transparent" radius={28} noShadow={true} style={styles.fabInner}>
             <Ionicons name="create-outline" size={26} color="#FFFFFF" />
           </BentoCard>
         </Pressable>
      </Animated.View>

    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - RE-DESIGNED FOR PREMIUM SOFT MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { 
    paddingHorizontal: 24,
    paddingTop: 12, 
    paddingBottom: 120 
  },

  // --- HEADER SECTION ---
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 24, 
    paddingTop: 8, 
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  headerTitleWrap: { flex: 1 },
  sysTag: { fontFamily: THEME.font.bold, fontSize: 11, letterSpacing: 0.1, marginBottom: 2, textTransform: 'uppercase' },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 22, letterSpacing: -0.4 },
  rulesBtn: { flexDirection: 'row', alignItems: 'center', height: 36, paddingHorizontal: 12, borderRadius: 99, gap: 4 },
  rulesText: { fontFamily: THEME.font.bold, fontSize: 12 },

  // --- HORIZONTAL QUICK FILTERS ---
  filterScrollWrap: { marginBottom: 16, marginTop: 4 },
  filterScroll: { overflow: 'visible' },
  filterScrollContent: { gap: 8, paddingBottom: 2 },

  // --- SECTION SUB-TITLES ---
  sectionHeader: { marginBottom: 12, paddingHorizontal: 2 },
  titleRow: { flexDirection: 'row', alignItems: 'center' },
  sectionTitle: { fontFamily: THEME.font.bold, fontSize: 16, letterSpacing: -0.2 },
  
  // --- CARDS LAYOUT GAP MANAGEMENT ---
  threadBlockWrap: { marginBottom: 20, width: '100%' },
  feedCardSpacing: { marginBottom: 12 },

  // --- INTERACTIVE ACTIONS & FAB ---
  fabWrap: { position: 'absolute', bottom: 24, right: 24, width: 56, height: 56 },
  pressableFAB: { width: '100%', height: '100%' },
  fabInner: { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  controlPressed: { opacity: 0.6 }
});
