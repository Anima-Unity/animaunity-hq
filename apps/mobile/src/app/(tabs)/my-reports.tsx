import React, { useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Animated, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

// IMPORT THEME ENGINE
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';

export default function ReportsScreen() {
  // Extract automated, dynamic design tokens for flawless light/dark sync
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const secondaryColor = useThemeColor({}, 'secondary'); // Teal
  const accentColor = useThemeColor({}, 'accent');       // Coral
  const successColor = useThemeColor({}, 'success');     // Green

  // Fetch adaptive micro-tint states from token matrix
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgSecondary = useThemeColor({}, 'subtleBgSecondary');

  const subtleTextPrimary = useThemeColor({}, 'subtleTextPrimary');
  const subtleTextSecondary = useThemeColor({}, 'subtleTextSecondary');

  // Mechanical Pop Press Animations for Master Controls
  const emergencyAnim = useRef(new Animated.Value(0)).current;
  const logBtnAnim = useRef(new Animated.Value(0)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: THEME.animation.spring.tension,
      friction: THEME.animation.spring.friction,
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      
      {/* ================= HEADER SECTION ================= */}
      <View style={styles.header}>
        <View style={styles.headerTitleWrap}>
          <Text style={[styles.sysTag, { color: accentColor }]}>DISPATCH UNIT // ACTIVE</Text>
          <Text style={[styles.headerTitle, { color: textColor }]}>Incident Command</Text>
        </View>
        
        <Animated.View style={{ transform: [{ translateX: logBtnAnim }, { translateY: logBtnAnim }] }}>
          <Pressable 
            style={({ pressed }) => [styles.logsBtn, { borderColor: borderColor, borderWidth: THEME.border.width, backgroundColor: cardBg }, pressed && styles.controlPressed]}
            onPressIn={() => createPressAnimation(logBtnAnim, THEME.shadow.offset / 2).start()}
            onPressOut={() => createPressAnimation(logBtnAnim, 0).start()}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              console.log('Archive logs');
            }}
          >
            <Ionicons name="archive" size={16} color={textColor} />
            <Text style={[styles.logsBtnText, { color: textColor }]}>LOGS</Text>
          </Pressable>
        </Animated.View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* ================= EMERGENCY OVERRIDE (CREATE REPORT) ================= */}
        <View style={styles.cardWrapper}>
          <BentoCard 
            bg={accentColor} 
            shadowBg={borderColor} 
            radius={THEME.border.radius} 
            style={{ borderColor: borderColor, borderWidth: THEME.border.width }}
          >
            <Pressable 
              style={styles.emergencyContent}
              onPressIn={() => createPressAnimation(emergencyAnim, THEME.shadow.offset / 2).start()}
              onPressOut={() => createPressAnimation(emergencyAnim, 0).start()}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                console.log('Create Report');
              }}
            >
              <Animated.View style={[styles.emergencyIconBox, { transform: [{ scale: emergencyAnim.interpolate({ inputRange: [0, 2], outputRange: [1, 0.96] }) }] }]}>
                <Ionicons name="warning" size={22} color={accentColor} />
              </Animated.View>
              <View style={styles.emergencyTextWrap}>
                <Text style={styles.emergencyTitle}>Report Emergency</Text>
                <Text style={styles.emergencySub}>INITIATE IMMEDIATE RESCUE PROTOCOLS</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={PALETTE.paper} style={styles.chevronIcon} />
            </Pressable>
          </BentoCard>
        </View>

        {/* ================= STATUS MATRIX OVERVIEW ================= */}
        <View style={styles.statsGrid}>
          {/* Active Cases */}
          <View style={styles.statCol}>
            <BentoCard 
              bg={cardBg} 
              shadowBg={borderColor} 
              radius={THEME.border.smallRadius} 
              style={[styles.statBoxLight, { borderColor: borderColor, borderWidth: THEME.border.width }]}
            >
              <View style={[styles.miniIndicatorTag, { backgroundColor: subtleBgAccent }]}>
                <Text style={[styles.statLabelDark, { color: accentColor }]}>ACTIVE</Text>
              </View>
              <Text style={[styles.statValueDark, { color: textColor }]}>03</Text>
            </BentoCard>
          </View>
          
          {/* Pending Cases */}
          <View style={styles.statCol}>
            <BentoCard 
              bg={cardBg} 
              shadowBg={borderColor} 
              radius={THEME.border.smallRadius} 
              style={[styles.statBoxLight, { borderColor: borderColor, borderWidth: THEME.border.width }]}
            >
              <View style={[styles.miniIndicatorTag, { backgroundColor: subtleBgPrimary }]}>
                <Text style={[styles.statLabelDark, { color: subtleTextPrimary }]}>PENDING</Text>
              </View>
              <Text style={[styles.statValueDark, { color: textColor }]}>12</Text>
            </BentoCard>
          </View>
          
          {/* Resolved Cases */}
          <View style={styles.statCol}>
            <BentoCard 
              bg={cardBg} 
              shadowBg={borderColor} 
              radius={THEME.border.smallRadius} 
              style={[styles.statBoxLight, { borderColor: borderColor, borderWidth: THEME.border.width }]}
            >
              <View style={[styles.miniIndicatorTag, { backgroundColor: subtleBgSuccess }]}>
                <Text style={[styles.statLabelDark, { color: successColor }]}>RESOLVED</Text>
              </View>
              <Text style={[styles.statValueDark, { color: textColor }]}>84</Text>
            </BentoCard>
          </View>
        </View>

        {/* ================= ACTIVE DISPATCHES SECTION ================= */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>ACTIVE DISPATCHES</Text>
          <View style={[styles.liveIndicator, { borderColor: borderColor, borderWidth: THEME.border.microWidth }]}>
            <View style={styles.liveDot} />
            <Text style={[styles.liveText, { color: textColor }]}>LIVE_SYNCED</Text>
          </View>
        </View>

        {/* Dispatch Card 1: En Route */}
        <View style={styles.cardWrapper}>
          <BentoCard 
            bg={cardBg} 
            shadowBg={borderColor} 
            radius={THEME.border.radius} 
            style={{ borderColor: borderColor, borderWidth: THEME.border.width, padding: THEME.spacing.md }}
          >
            <View style={styles.dispatchTop}>
              <View style={[styles.statusBadge, { backgroundColor: subtleBgSecondary }]}>
                <Text style={[styles.statusText, { color: subtleTextSecondary }]}>EN ROUTE</Text>
              </View>
              <Text style={[styles.dispatchId, { color: textColor }]}>REP-202605-089</Text>
            </View>
            
            <View style={styles.dispatchBody}>
              <View style={[styles.dispatchImgWrap, { borderColor: borderColor }]}>
                <Image 
                  source={{ uri: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' }} 
                  style={styles.dispatchImg} 
                />
              </View>
              <View style={styles.dispatchInfo}>
                <Text style={[styles.targetTitle, { color: textColor }]} numberOfLines={2}>
                  Feline trapped in urban drainage network
                </Text>
                <View style={styles.detailRow}>
                  <Ionicons name="location" size={13} color={textColor} style={styles.metaIconOpacity} />
                  <Text style={[styles.detailText, { color: textColor }]}>EAST BEKASI • 4.2 KM</Text>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons name="person" size={13} color={textColor} style={styles.metaIconOpacity} />
                  <Text style={[styles.detailText, { color: textColor }]}>REPORTER: USR_102</Text>
                </View>
              </View>
            </View>

            <View style={styles.dispatchAction}>
              <Pressable style={({ pressed }) => [styles.actionBtnMain, { borderColor: borderColor, borderWidth: THEME.border.width, backgroundColor: cardBg }, pressed && styles.controlPressed]}>
                <Text style={[styles.actionBtnText, { color: textColor }]}>UPDATE STATUS</Text>
              </Pressable>
              <Pressable style={({ pressed }) => [styles.actionBtnMap, { borderColor: borderColor, borderWidth: THEME.border.width, backgroundColor: cardBg }, pressed && styles.controlPressed]}>
                <Ionicons name="map" size={16} color={textColor} />
              </Pressable>
            </View>
          </BentoCard>
        </View>

        {/* Dispatch Card 2: Waiting Medic */}
        <View style={styles.cardWrapper}>
          <BentoCard 
            bg={cardBg} 
            shadowBg={borderColor} 
            radius={THEME.border.radius} 
            style={{ borderColor: borderColor, borderWidth: THEME.border.width, padding: THEME.spacing.md }}
          >
            <View style={styles.dispatchTop}>
              <View style={[styles.statusBadge, { backgroundColor: subtleBgPrimary }]}>
                <Text style={[styles.statusText, { color: subtleTextPrimary }]}>WAITING MEDIC</Text>
              </View>
              <Text style={[styles.dispatchId, { color: textColor }]}>REP-202605-088</Text>
            </View>
            
            <View style={styles.dispatchBody}>
              <View style={[styles.dispatchImgWrap, { borderColor: borderColor }]}>
                <Image 
                  source={{ uri: 'https://images.unsplash.com/photo-1537151608804-ea2f1ea14a15?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' }} 
                  style={styles.dispatchImg} 
                />
              </View>
              <View style={styles.dispatchInfo}>
                <Text style={[styles.targetTitle, { color: textColor }]} numberOfLines={2}>
                  Stray canine injured in hit-and-run incident
                </Text>
                <View style={styles.detailRow}>
                  <Ionicons name="location" size={13} color={textColor} style={styles.metaIconOpacity} />
                  <Text style={[styles.detailText, { color: textColor }]}>SOUTH TAMBUN • 7.1 KM</Text>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons name="person" size={13} color={textColor} style={styles.metaIconOpacity} />
                  <Text style={[styles.detailText, { color: textColor }]}>REPORTER: ANON_X</Text>
                </View>
              </View>
            </View>

            <View style={styles.dispatchAction}>
              <Pressable style={({ pressed }) => [styles.actionBtnMain, { borderColor: borderColor, borderWidth: THEME.border.width, backgroundColor: cardBg }, pressed && styles.controlPressed]}>
                <Text style={[styles.actionBtnText, { color: textColor }]}>REQUEST VET</Text>
              </Pressable>
              <Pressable style={({ pressed }) => [styles.actionBtnMap, { borderColor: borderColor, borderWidth: THEME.border.width, backgroundColor: cardBg }, pressed && styles.controlPressed]}>
                <Ionicons name="map" size={16} color={textColor} />
              </Pressable>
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
  scrollContent: { 
    paddingLeft: THEME.spacing.md, 
    // Menghapus double horizontal padding dengan menyisipkan shadow offset pembatas sisi kanan
    paddingRight: THEME.spacing.md + THEME.shadow.offset, 
    paddingTop: THEME.spacing.sm, 
    paddingBottom: 100 
  },

  // --- HEADER ---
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
  logsBtn: { flexDirection: 'row', alignItems: 'center', height: 38, paddingHorizontal: 12, borderRadius: THEME.border.smallRadius },
  logsBtnText: { fontFamily: THEME.font.bold, fontSize: 10, marginLeft: 6, letterSpacing: 0.5 },

  // --- COMPONENT GRID WRAPPERS ---
  cardWrapper: { marginBottom: THEME.spacing.lg, width: '100%' },

  // --- EMERGENCY BANNER ---
  emergencyContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: THEME.spacing.sm + 2 },
  emergencyIconBox: { width: 40, height: 40, borderRadius: 10, backgroundColor: PALETTE.white, justifyContent: 'center', alignItems: 'center' },
  emergencyTextWrap: { flex: 1, marginLeft: THEME.spacing.md },
  emergencyTitle: { fontFamily: THEME.font.bold, fontSize: 16, color: PALETTE.paper },
  emergencySub: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.paper, opacity: 0.7, letterSpacing: 0.5 },
  chevronIcon: { opacity: 0.8 },

  // --- STATS GRID MATRIX ---
  statsGrid: { flexDirection: 'row', gap: THEME.spacing.sm, marginBottom: THEME.spacing.lg },
  statCol: { flex: 1 },
  statBoxLight: { paddingVertical: THEME.spacing.sm, alignItems: 'center', justifyContent: 'center' },
  miniIndicatorTag: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, marginBottom: 6 },
  statLabelDark: { fontFamily: THEME.font.bold, fontSize: 8, letterSpacing: 0.2 },
  statValueDark: { fontFamily: THEME.font.bold, fontSize: 24 },

  // --- SECTION SUB-TITLE ---
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: THEME.spacing.sm, paddingLeft: 2 },
  sectionTitle: { fontFamily: THEME.font.bold, fontSize: 12, letterSpacing: 0.5, opacity: 0.6 },
  liveIndicator: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(156, 163, 175, 0.05)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#06D6A0' },
  liveText: { fontFamily: THEME.font.mono, fontSize: 8, marginLeft: 6, opacity: 0.5 },

  // --- DISPATCH CARDS COMPONENT ---
  dispatchTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: THEME.spacing.sm, borderBottomWidth: 1, borderColor: 'rgba(156, 163, 175, 0.08)', paddingBottom: THEME.spacing.sm },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: THEME.border.smallRadius / 2 },
  statusText: { fontFamily: THEME.font.bold, fontSize: 8, letterSpacing: 0.5 },
  dispatchId: { fontFamily: THEME.font.mono, fontSize: 10, opacity: 0.4 },
  
  dispatchBody: { flexDirection: 'row', marginBottom: THEME.spacing.md },
  dispatchImgWrap: { width: 68, height: 68, borderRadius: 12, overflow: 'hidden', marginRight: THEME.spacing.md, borderWidth: 1 },
  dispatchImg: { width: '100%', height: '100%' },
  dispatchInfo: { flex: 1, justifyContent: 'center' },
  targetTitle: { fontFamily: THEME.font.bold, fontSize: 13, marginBottom: 6, lineHeight: 18, textTransform: 'capitalize' },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 2, gap: 6 },
  detailText: { fontFamily: THEME.font.mono, fontSize: 10, opacity: 0.5 },
  metaIconOpacity: { opacity: 0.4 },

  // --- INTERACTIVE ACTIONS SYSTEM ---
  dispatchAction: { flexDirection: 'row', gap: THEME.spacing.sm },
  actionBtnMain: { flex: 1, height: 40, borderRadius: THEME.border.smallRadius, alignItems: 'center', justifyContent: 'center' },
  actionBtnText: { fontFamily: THEME.font.bold, fontSize: 11, letterSpacing: 0.2 },
  actionBtnMap: { width: 40, height: 40, borderRadius: THEME.border.smallRadius, alignItems: 'center', justifyContent: 'center' },
  controlPressed: { opacity: 0.72, backgroundColor: 'rgba(156, 163, 175, 0.05)' }
});
