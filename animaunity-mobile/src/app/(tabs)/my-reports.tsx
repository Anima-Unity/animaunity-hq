// src/app/(tabs)/my-reports.tsx
import React, { useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Animated, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

// IMPORT THEME ENGINE
import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard'; // Menggunakan Clean Card adaptif kita
import { useThemeColor } from '@/hooks/useThemeColor';

export default function ReportsScreen() {
  // Master Adaptive Design Tokens (Light/Dark Mode Aware)
  const appBackground = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const cardBg = useThemeColor({}, 'card');
  const borderDefault = useThemeColor({}, 'border');
  
  const primaryTint = useThemeColor({}, 'tint');       // Forest Green (#1A4D33)
  const accentColor = useThemeColor({}, 'accent');       // Soft Red State
  const successColor = useThemeColor({}, 'success');     // Calm Green
  const infoColor = useThemeColor({}, 'info');           // Cool Blue
  const warningColor = useThemeColor({}, 'warning');     // Gentle Amber State

  // ===== FIX: Deklarasikan SEMUA Token Latar Belakang Mikro di Sini =====
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgInfo = useThemeColor({}, 'subtleBgInfo');
  const subtleBgWarning = useThemeColor({}, 'subtleBgWarning'); // Tambah berkas token warning background

  const subtleTextSecondary = useThemeColor({}, 'subtleTextSecondary');
  const subtleTextPrimary = useThemeColor({}, 'subtleTextPrimary');

  // Master Spring Controls (Scale Physics)
  const emergencyBtnScale = useRef(new Animated.Value(1)).current;
  const logBtnScale = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
      
      {/* ================= HEADER SECTION ================= */}
      <View style={[styles.header, { borderBottomColor: borderDefault }]}>
        <View style={styles.headerTitleWrap}>
          <Text style={[styles.sysTag, { color: accentColor }]}>Rescue Tracker</Text>
          <Text style={[styles.headerTitle, { color: textColor }]}>Incident Updates</Text>
        </View>
        
        <Animated.View style={{ transform: [{ scale: logBtnScale }] }}>
          <Pressable 
            style={({ pressed }) => [
              styles.logsBtn, 
              { borderColor: borderDefault, borderWidth: THEME.border.width, backgroundColor: cardBg }, 
              pressed && styles.controlPressed
            ]}
            onPressIn={() => createPressAnimation(logBtnScale, 0.95).start()}
            onPressOut={() => createPressAnimation(logBtnScale, 1).start()}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              console.log('Archive logs');
            }}
          >
            <Ionicons name="archive-outline" size={16} color={primaryTint} />
            <Text style={[styles.logsBtnText, { color: primaryTint }]}>History</Text>
          </Pressable>
        </Animated.View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* ================= EMERGENCY OVERRIDE (CREATE REPORT) ================= */}
        <Animated.View style={[styles.cardWrapper, { transform: [{ scale: emergencyBtnScale }] }]}>
          <Pressable 
            onPressIn={() => createPressAnimation(emergencyBtnScale, 0.97).start()}
            onPressOut={() => createPressAnimation(emergencyBtnScale, 1).start()}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              console.log('Create Report');
            }}
            style={styles.pressableTarget}
          >
            <BentoCard 
              bg={accentColor} 
              borderColor="transparent"
              radius={THEME.border.radius} 
              noShadow={true}
            >
              <View style={styles.emergencyContent}>
                <View style={styles.emergencyIconBox}>
                  <Ionicons name="alert-sharp" size={22} color={accentColor} />
                </View>
                <View style={styles.emergencyTextWrap}>
                  <Text style={styles.emergencyTitle}>Report Emergency</Text>
                  <Text style={styles.emergencySub}>Tap to submit active incident details</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#FFFFFF" style={styles.chevronIcon} />
              </View>
            </BentoCard>
          </Pressable>
        </Animated.View>

        {/* ================= STATUS MATRIX OVERVIEW ================= */}
        <View style={styles.statsGrid}>
          {/* Active Cases */}
          <View style={styles.statCol}>
            <BentoCard bg={cardBg} borderColor={borderDefault} radius={THEME.border.radius} noShadow={false}>
              <View style={styles.statBoxInner}>
                <View style={[styles.miniIndicatorTag, { backgroundColor: subtleBgAccent }]}>
                  <Text style={[styles.statLabelDark, { color: accentColor }]}>Active</Text>
                </View>
                <Text style={[styles.statValueDark, { color: textColor }]}>03</Text>
              </View>
            </BentoCard>
          </View>
          
          {/* Pending Cases */}
          <View style={styles.statCol}>
            <BentoCard bg={cardBg} borderColor={borderDefault} radius={THEME.border.radius} noShadow={false}>
              <View style={styles.statBoxInner}>
                <View style={[styles.miniIndicatorTag, { backgroundColor: subtleBgPrimary }]}>
                  <Text style={[styles.statLabelDark, { color: primaryTint }]}>Pending</Text>
                </View>
                <Text style={[styles.statValueDark, { color: textColor }]}>12</Text>
              </View>
            </BentoCard>
          </View>
          
          {/* Resolved Cases */}
          <View style={styles.statCol}>
            <BentoCard bg={cardBg} borderColor={borderDefault} radius={THEME.border.radius} noShadow={false}>
              <View style={styles.statBoxInner}>
                <View style={[styles.miniIndicatorTag, { backgroundColor: subtleBgSuccess }]}>
                  <Text style={[styles.statLabelDark, { color: successColor }]}>Resolved</Text>
                </View>
                <Text style={[styles.statValueDark, { color: textColor }]}>84</Text>
              </View>
            </BentoCard>
          </View>
        </View>

        {/* ================= ACTIVE DISPATCHES SECTION ================= */}
        <View style={styles.sectionHeader}>
          <View style={styles.titleRow}>
            <Ionicons name="navigate" size={16} color={primaryTint} style={{ marginRight: 6 }} />
            <Text style={[styles.sectionTitle, { color: textColor }]}>Active Dispatches</Text>
          </View>
          <View style={[styles.liveIndicator, { backgroundColor: subtleBgInfo }]}>
            <View style={[styles.liveDot, { backgroundColor: infoColor }]} />
            <Text style={[styles.liveText, { color: infoColor }]}>Live Sync</Text>
          </View>
        </View>

        {/* Case Card 1: En Route */}
        <View style={styles.cardWrapper}>
          <BentoCard bg={cardBg} borderColor={borderDefault} radius={THEME.border.radius} noShadow={false}>
            <View style={styles.dispatchCardInner}>
              <View style={styles.dispatchTop}>
                <View style={[styles.statusBadge, { backgroundColor: subtleBgInfo }]}>
                  <Text style={[styles.statusText, { color: infoColor }]}>En Route</Text>
                </View>
                <Text style={[styles.dispatchId, { color: textSecondary }]}>Case #2026-089</Text>
              </View>
              
              <View style={styles.dispatchBody}>
                <View style={[styles.dispatchImgWrap, { borderColor: borderDefault }]}>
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
                    <Ionicons name="location" size={14} color={textSecondary} />
                    <Text style={[styles.detailText, { color: textSecondary }]}>East Bekasi • 4.2 km</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Ionicons name="person" size={14} color={textSecondary} />
                    <Text style={[styles.detailText, { color: textSecondary }]}>Reporter: User #102</Text>
                  </View>
                </View>
              </View>

              <View style={styles.dispatchAction}>
                <Pressable style={({ pressed }) => [styles.actionBtnMain, { backgroundColor: primaryTint }, pressed && styles.btnPressedOpacity]}>
                  <Text style={styles.actionBtnTextMain}>Update Status</Text>
                </Pressable>
                <Pressable style={({ pressed }) => [styles.actionBtnMap, { borderColor: borderDefault, borderWidth: THEME.border.width, backgroundColor: cardBg }, pressed && styles.controlPressed]}>
                  <Ionicons name="map-outline" size={18} color={primaryTint} />
                </Pressable>
              </View>
            </View>
          </BentoCard>
        </View>

        {/* Case Card 2: Waiting Medic */}
        <View style={styles.cardWrapper}>
          <BentoCard bg={cardBg} borderColor={borderDefault} radius={THEME.border.radius} noShadow={false}>
            <View style={styles.dispatchCardInner}>
              <View style={styles.dispatchTop}>
                {/* FIX: subtleBgWarning sekarang sudah terdefinisi dengan aman */}
                <View style={[styles.statusBadge, { backgroundColor: subtleBgWarning }]}>
                  {/* FIX: Mengganti inline hook dengan variabel warningColor */}
                  <Text style={[styles.statusText, { color: warningColor }]}>Waiting Medic</Text>
                </View>
                <Text style={[styles.dispatchId, { color: textSecondary }]}>Case #2026-088</Text>
              </View>
              
              <View style={styles.dispatchBody}>
                <View style={[styles.dispatchImgWrap, { borderColor: borderDefault }]}>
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
                    <Ionicons name="location" size={14} color={textSecondary} />
                    <Text style={[styles.detailText, { color: textSecondary }]}>South Tambun • 7.1 km</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Ionicons name="person" size={14} color={textSecondary} />
                    <Text style={[styles.detailText, { color: textSecondary }]}>Reporter: Anonymous</Text>
                  </View>
                </View>
              </View>

              <View style={styles.dispatchAction}>
                <Pressable style={({ pressed }) => [styles.actionBtnMain, { backgroundColor: primaryTint }, pressed && styles.btnPressedOpacity]}>
                  <Text style={styles.actionBtnTextMain}>Request Vet</Text>
                </Pressable>
                <Pressable style={({ pressed }) => [styles.actionBtnMap, { borderColor: borderDefault, borderWidth: THEME.border.width, backgroundColor: cardBg }, pressed && styles.controlPressed]}>
                  <Ionicons name="map-outline" size={18} color={primaryTint} />
                </Pressable>
              </View>
            </View>
          </BentoCard>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 100 },

  // --- HEADER ---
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
  logsBtn: { flexDirection: 'row', alignItems: 'center', height: 36, paddingHorizontal: 12, borderRadius: 99, gap: 4 },
  logsBtnText: { fontFamily: THEME.font.bold, fontSize: 12 },

  cardWrapper: { marginBottom: 16, width: '100%' },
  pressableTarget: { width: '100%' },

  // --- EMERGENCY BANNER ---
  emergencyContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14 },
  emergencyIconBox: { width: 38, height: 38, borderRadius: 12, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center' },
  emergencyTextWrap: { flex: 1, marginLeft: 12 },
  emergencyTitle: { fontFamily: THEME.font.bold, fontSize: 16, color: '#FFFFFF' },
  emergencySub: { fontFamily: THEME.font.regular, fontSize: 12, color: '#FFFFFF', opacity: 0.85 },
  chevronIcon: { opacity: 0.9 },

  // --- STATS GRID MATRIX ---
  statsGrid: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  statCol: { flex: 1 },
  statBoxInner: { paddingVertical: 14, alignItems: 'center', justifyContent: 'center' },
  miniIndicatorTag: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 99, marginBottom: 6 },
  statLabelDark: { fontFamily: THEME.font.bold, fontSize: 10 },
  statValueDark: { fontFamily: THEME.font.bold, fontSize: 26, letterSpacing: -0.5 },

  // --- SECTION TITLE ---
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, paddingHorizontal: 2 },
  titleRow: { flexDirection: 'row', alignItems: 'center' },
  sectionTitle: { fontFamily: THEME.font.bold, fontSize: 16, letterSpacing: -0.2 },
  liveIndicator: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 99 },
  liveDot: { width: 6, height: 6, borderRadius: 3 },
  liveText: { fontFamily: THEME.font.bold, fontSize: 10, marginLeft: 4 },

  // --- DISPATCH CARDS ---
  dispatchCardInner: { padding: 16 },
  dispatchTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, borderBottomWidth: 1, borderColor: 'rgba(156, 163, 175, 0.1)', paddingBottom: 10 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 99 },
  statusText: { fontFamily: THEME.font.bold, fontSize: 10 },
  dispatchId: { fontFamily: THEME.font.bold, fontSize: 12, opacity: 0.6 },
  
  dispatchBody: { flexDirection: 'row', marginBottom: 16 },
  dispatchImgWrap: { width: 64, height: 64, borderRadius: 12, overflow: 'hidden', marginRight: 14, borderWidth: 1 },
  dispatchImg: { width: '100%', height: '100%' },
  dispatchInfo: { flex: 1, justifyContent: 'center', gap: 3 },
  targetTitle: { fontFamily: THEME.font.bold, fontSize: 14, letterSpacing: -0.1, marginBottom: 2 },
  detailRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  detailText: { fontFamily: THEME.font.regular, fontSize: 12 },

  // --- ACTIONS INTERFACES ---
  dispatchAction: { flexDirection: 'row', gap: 8 },
  actionBtnMain: { flex: 1, height: 40, borderRadius: 99, alignItems: 'center', justifyContent: 'center' },
  actionBtnTextMain: { fontFamily: THEME.font.bold, fontSize: 13, color: '#FFFFFF' },
  actionBtnMap: { width: 40, height: 40, borderRadius: 99, alignItems: 'center', justifyContent: 'center' },
  controlPressed: { opacity: 0.6 },
  btnPressedOpacity: { opacity: 0.85 }
});
