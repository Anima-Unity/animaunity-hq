// apps/mobile/src/app/directory/paw-fund.tsx atau lokasi file PawFundScreen Anda
import React, { useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated, Pressable, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; // ✅ Diimpor dengan benar dari safe-area-context
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard'; // Menggunakan Clean Card adaptif kita
import { useThemeColor } from '@/hooks/useThemeColor';

interface Campaign {
  id: string;
  title: string;
  description: string;
  targetAmount: number;
  currentAmount: number;
  isActive: boolean;
  donorCount: number;
  daysLeft: number;
  category: string;
}

export default function PawFundScreen() {
  const router = useRouter();

  // ===== MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware) =====
  const appBackground      = useThemeColor({}, 'background');
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  const successColor        = useThemeColor({}, 'success');      // Calm Green
  const accentColor         = useThemeColor({}, 'accent');       // Soft Red State

  const subtleBgSuccess     = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgPrimary     = useThemeColor({}, 'subtleBgPrimary');

  // KOMPLEKSITAS METADATA BARU: Data realisitis representasi program penggalangan dana medis & operasional hewan
  const CAMPAIGNS: Campaign[] = [
    {
      id: 'uuid-camp-1',
      title: 'Emergency Surgery Unit 01',
      description: 'Bantuan darurat pembiayaan operasi bedah fraktur dan perawatan intensif kucing liar korban tabrak lari.',
      targetAmount: 5000000,
      currentAmount: 3250000,
      isActive: true,
      donorCount: 42,
      daysLeft: 5,
      category: 'Medical Surgery'
    },
    {
      id: 'uuid-camp-2',
      title: 'Shelter Food Supply',
      description: 'Pengadaan pasokan makanan nutrisi premium harian bagi 120+ anjing terlantar di pusat evakuasi transit.',
      targetAmount: 12000000,
      currentAmount: 9600000,
      isActive: true,
      donorCount: 88,
      daysLeft: 12,
      category: 'Food Supplies'
    }
  ];

  // Premium Micro-interaction Animation Scale Physics (Anti-Crash)
  const backScale = useRef(new Animated.Value(1)).current;

  // Track dynamic list scale arrays map
  const scaleAnims = useRef<{ [key: string]: Animated.Value }>({}).current;
  CAMPAIGNS.forEach((item) => {
    if (!scaleAnims[item.id]) {
      scaleAnims[item.id] = new Animated.Value(1);
    }
  });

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
      
      {/* ================= HEADER SECTION (CLEAN MINIMALIST) ================= */}
      <View style={[styles.header, { borderBottomColor: borderDefault }]}>
        <Animated.View style={{ transform: [{ scale: backScale }] }}>
          <Pressable 
            onPressIn={() => createPressAnimation(backScale, 0.92).start()}
            onPressOut={() => createPressAnimation(backScale, 1).start()}
            onPress={() => router.back()} 
            style={styles.backBtn}
            hitSlop={12}
          >
            <Ionicons name="arrow-back" size={24} color={textColor} />
          </Pressable>
        </Animated.View>
        
        <View style={styles.headerTitleWrap}>
          <Text style={[styles.sysTag, { color: primaryTint }]}>Resource Management</Text>
          <Text style={[styles.headerTitle, { color: textColor }]}>Paw Fund</Text>
        </View>
      </View>

      {/* ================= SCROLLABLE CAMPAIGNS ================= */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {CAMPAIGNS.map((item) => {
          const progress = (item.currentAmount / item.targetAmount) * 100;
          const itemScale = scaleAnims[item.id];

          return (
            <View key={item.id} style={styles.cardWrapper}>
              <BentoCard bg={cardBg} borderColor={borderDefault} radius={THEME.border.radius} noShadow={false} style={styles.campCard}>
                
                {/* Meta Header Row Block */}
                <View style={styles.campHeader}>
                  <View style={[styles.categoryChip, { backgroundColor: borderDefault + '18' }]}>
                    <Text style={[styles.categoryText, { color: primaryTint }]}>{item.category}</Text>
                  </View>
                  <View style={[styles.activePill, { backgroundColor: subtleBgSuccess }]}>
                    <View style={[styles.pulseDot, { backgroundColor: successColor }]} />
                    <Text style={[styles.activeText, { color: successColor }]}>Active</Text>
                  </View>
                </View>
                
                {/* Judul & Deskripsi Kampanye */}
                <Text style={[styles.campTitle, { color: textColor }]} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={[styles.campDescription, { color: textSecondaryColor }]} numberOfLines={2}>
                  {item.description}
                </Text>
                
                {/* Progress Bar Container */}
                <View style={styles.progressContainer}>
                  <View style={styles.progressLabelRow}>
                    <Text style={[styles.progLabel, { color: textSecondaryColor }]}>Fund Collected</Text>
                    <Text style={[styles.progVal, { color: textColor }]}>{progress.toFixed(1)}%</Text>
                  </View>
                  <View style={[styles.track, { backgroundColor: borderDefault + '25' }]}>
                    <View style={[styles.fill, { backgroundColor: primaryTint, width: `${Math.min(progress, 100)}%` }]} />
                  </View>
                </View>

                {/* Grid Statistik Target & Tombol Aksi Bersama */}
                <View style={styles.actionRow}>
                  <View style={styles.targetBlock}>
                    <Text style={[styles.statLabel, { color: textSecondaryColor }]}>Target Amount</Text>
                    <Text style={[styles.statVal, { color: textColor }]}>
                      Rp {item.currentAmount.toLocaleString()} <Text style={[styles.targetMaxLabel, { color: textSecondaryColor }]}>/ Rp {item.targetAmount.toLocaleString()}</Text>
                    </Text>
                    
                    {/* Micro Metadata Metrics (Complex Upgrade) */}
                    <Text style={[styles.microMetaText, { color: textSecondaryColor }]}>
                      <Ionicons name="people-outline" size={11} color={textSecondaryColor} /> {item.donorCount} Donors • {item.daysLeft} Days Left
                    </Text>
                  </View>
                  
                  {/* Booking Trigger Button (Premium Micro-interaction Loaded) */}
                  <Animated.View style={{ transform: [{ scale: itemScale }] }}>
                    <Pressable 
                      onPressIn={() => createPressAnimation(itemScale, 0.94).start()}
                      onPressOut={() => createPressAnimation(itemScale, 1).start()}
                      style={[styles.donateBtn, { backgroundColor: primaryTint }]} 
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        console.log('Donate to ID:', item.id);
                      }}
                    >
                      <Text style={styles.donateText}>Donate</Text>
                      <Ionicons name="heart-outline" size={14} color="#FFFFFF" />
                    </Pressable>
                  </Animated.View>
                </View>

              </BentoCard>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - RE-DESIGNED FOR PREMIUM SOFT CLEAN MINIMALISM
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  scrollContent: { 
    paddingHorizontal: 24, // Konsistensi mutlak spasial 24px grid horizontal utuh ekosistem
    paddingTop: 16, 
    paddingBottom: 40 
  },
  
  // --- HEADER ARCHITECTURE ---
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 24, 
    paddingTop: 8, 
    paddingBottom: 16, 
    borderBottomWidth: 1, 
  },
  backBtn: { 
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginRight: 6,
  },
  headerTitleWrap: { 
    flex: 1, 
  },
  sysTag: { 
    fontFamily: THEME.font.bold, 
    fontSize: 11, 
    letterSpacing: -0.1, 
    marginBottom: 2, 
    textTransform: 'uppercase' 
  },
  headerTitle: { 
    fontFamily: THEME.font.bold, 
    fontSize: 22, 
    letterSpacing: -0.4 
  },

  // --- CARD LAYOUT STRUCTURE ---
  cardWrapper: { 
    marginBottom: 14, 
    overflow: 'visible' 
  },
  campCard: { 
    paddingHorizontal: 16, 
    paddingVertical: 16 
  },
  campHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 12 
  },
  categoryChip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  categoryText: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
  },
  activePill: { 
    flexDirection: 'row',
    alignItems: 'center', 
    paddingHorizontal: 8, 
    paddingVertical: 3, 
    borderRadius: 99 // Bentuk bulat kapsul modern penuh
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  activeText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 11, 
  },
  
  campTitle: { 
    fontFamily: THEME.font.bold, 
    fontSize: 18, 
    letterSpacing: -0.3,
    marginBottom: 4 
  },
  campDescription: {
    fontFamily: THEME.font.regular,
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 16,
  },
  
  // --- PROGRESS METRICS ---
  progressContainer: { 
    marginBottom: 16 
  },
  progressLabelRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: 6 
  },
  progLabel: { 
    fontFamily: THEME.font.regular, 
    fontSize: 12, 
  },
  progVal: { 
    fontFamily: THEME.font.bold, 
    fontSize: 12, 
  },
  track: { 
    height: 6, 
    borderRadius: 99, 
    overflow: 'hidden' 
  },
  fill: { 
    height: '100%', 
    borderRadius: 99 
  },
  
  // --- BOTTOM ACTION ROW ---
  actionRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'flex-end', 
    width: '100%',
    gap: 12
  },
  targetBlock: { 
    flex: 1, 
  },
  statLabel: { 
    fontFamily: THEME.font.regular, 
    fontSize: 11, 
    marginBottom: 2, 
  },
  statVal: { 
    fontFamily: THEME.font.bold, 
    fontSize: 15, 
    letterSpacing: -0.1
  },
  targetMaxLabel: {
    fontFamily: THEME.font.regular,
    fontSize: 11,
  },
  microMetaText: {
    fontFamily: THEME.font.regular,
    fontSize: 11,
    marginTop: 3,
  },
  
  donateBtn: { 
    height: 36,
    flexDirection: 'row',
    alignItems: 'center', 
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderRadius: 99, // Tombol kapsul melengkung bersih penuh mewah
    gap: 4
  },
  donateText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 13, 
    color: '#FFFFFF',
  }
});
