import React, { useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';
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

  // Extract automated, dynamic design tokens for light/dark mode harmony
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const secondaryColor = useThemeColor({}, 'secondary'); // Teal
  const accentColor = useThemeColor({}, 'accent');       // Coral
  const infoColor = useThemeColor({}, 'info');           // Purple

  // Mechanical Pop Press Animations for Master Controls
  const rulesBtnAnim = useRef(new Animated.Value(0)).current;
  const fabAnim = useRef(new Animated.Value(0)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: THEME.animation.spring.tension,
      friction: THEME.animation.spring.friction,
    });
  };

  // Modern Clean Copywriting Matrix for Filter Pills
  const filterOptions: { type: TopicFilter; label: string }[] = [
    { type: 'ALL',         label: 'All Topics' },
    { type: 'RESCUE_LOGS', label: 'Rescue Logs' },
    { type: 'VET_ADVICE',  label: 'Vet Advice' },
    { type: 'URGENT_SOS',  label: 'Urgent SOS' },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      
      {/* ================= HEADER SECTION ================= */}
      <View style={styles.header}>
        <View style={styles.headerTitleWrap}>
          <Text style={[styles.sysTag, { color: accentColor }]}>ANIMA COMMUNITY NETWORK</Text>
          <Text style={[styles.headerTitle, { color: textColor }]}>Community Forum</Text>
        </View>
        
        <Animated.View style={{ transform: [{ translateX: rulesBtnAnim }, { translateY: rulesBtnAnim }] }}>
          <Pressable 
            style={({ pressed }) => [styles.rulesBtn, { borderColor: borderColor, borderWidth: THEME.border.width, backgroundColor: cardBg }, pressed && styles.controlPressed]}
            onPressIn={() => createPressAnimation(rulesBtnAnim, THEME.shadow.offset / 2).start()}
            onPressOut={() => createPressAnimation(rulesBtnAnim, 0).start()}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              handleGuidelinesPress();
            }}
          >
            <Ionicons name="shield-checkmark" size={14} color={textColor} />
            <Text style={[styles.rulesText, { color: textColor }]}>GUIDELINES</Text>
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
                shadowColor={borderColor} // Fixed: Synced to support unified modern shadow color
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
              <Text style={[styles.sectionTitle, { color: textColor }]}>PINNED UPDATES</Text>
            </View>
            <ThreadCard data={pinnedThread} />
          </View>
        )}

        {/* ================= LIVE FEED SECTION ================= */}
        <View style={styles.threadBlockWrap}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: textColor }]}>LIVE FEED</Text>
          </View>

          {filteredFeeds.map((feed) => (
            <View key={feed.id} style={styles.feedCardSpacing}>
              <ThreadCard data={feed} />
            </View>
          ))}
        </View>

      </ScrollView>

      {/* ================= FLOATING ACTION BUTTON (CREATE POST) ================= */}
      <Animated.View style={[styles.fabWrap, { transform: [{ translateX: fabAnim }, { translateY: fabAnim }] }]}>
         <BentoCard 
           bg={borderColor} // Solid theme inverted contrast for the primary trigger button
           shadowBg={secondaryColor} 
           radius={18} 
           onPressIn={() => createPressAnimation(fabAnim, THEME.shadow.offset / 2).start()}
           onPressOut={() => createPressAnimation(fabAnim, 0).start()}
           onPress={() => {
             Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
             handleCreatePostPress();
           }} 
           style={{ width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}
         >
           <Ionicons name="create" size={26} color={cardBg} />
         </BentoCard>
      </Animated.View>

    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  scrollContent: { 
    paddingLeft: THEME.spacing.md, 
    // FIX: Mengunci keselarasan grid pembatas sisi kanan agar sejajar lurus ke bawah
    paddingRight: THEME.spacing.md + THEME.shadow.offset, 
    paddingTop: THEME.spacing.sm, 
    paddingBottom: 120 
  },

  // --- HEADER SECTION ---
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingLeft: THEME.spacing.md, 
    paddingRight: THEME.spacing.md + THEME.shadow.offset, 
    paddingTop: THEME.spacing.sm, 
    paddingBottom: THEME.spacing.md 
  },
  headerTitleWrap: { flex: 1 },
  sysTag: { fontFamily: THEME.font.monoBold, fontSize: 9, letterSpacing: 0.8, marginBottom: 2 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 24, letterSpacing: -0.5 },
  rulesBtn: { flexDirection: 'row', alignItems: 'center', height: 38, paddingHorizontal: 12, borderRadius: THEME.border.smallRadius },
  rulesText: { fontFamily: THEME.font.bold, fontSize: 10, marginLeft: 6, letterSpacing: 0.5 },

  // --- HORIZONTAL QUICK FILTERS ---
  filterScrollWrap: { marginRight: -THEME.shadow.offset, marginBottom: THEME.spacing.md },
  filterScroll: { overflow: 'visible' },
  filterScrollContent: { gap: THEME.spacing.xs, paddingBottom: 6 },

  // --- SECTION SUB-TITLES ---
  sectionHeader: { marginBottom: THEME.spacing.sm, paddingLeft: 2 },
  sectionTitle: { fontFamily: THEME.font.bold, fontSize: 12, letterSpacing: 0.5, opacity: 0.6 },
  
  // --- CARDS LAYOUT GAP MANAGEMENT ---
  threadBlockWrap: { marginBottom: THEME.spacing.md, width: '100%' },
  feedCardSpacing: { marginBottom: THEME.spacing.sm },

  // --- INTERACTIVE ACTIONS & FAB ---
  fabWrap: { position: 'absolute', bottom: 20, right: 20 + THEME.shadow.offset, width: 54, height: 54 },
  controlPressed: { opacity: 0.72, backgroundColor: 'rgba(156, 163, 175, 0.05)' }
});
