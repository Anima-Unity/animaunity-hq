// apps/mobile/src/app/directory/vets.tsx atau lokasi file VetScreen Anda
import React, { useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated, Pressable, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard'; // Menggunakan Clean Card adaptif kita
import { useThemeColor } from '@/hooks/useThemeColor';

interface Doctor {
  id: string;
  name: string;
  licenseNumber: string;
  specialization?: string;
  status: 'pending' | 'approved' | 'rejected';
  practiceAddress?: string;
  rating: number;
  reviewsCount: number;
  experienceYears: number;
  distance: string;
  nextAvailable: string;
}

export default function VetScreen() {
  const router = useRouter();

  // ===== MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware) =====
  const appBackground      = useThemeColor({}, 'background');
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  const successColor        = useThemeColor({}, 'success');      // Calm Green
  const warningColor        = useThemeColor({}, 'warning');      // Soft Gold Rating

  const subtleBgPrimary     = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSuccess     = useThemeColor({}, 'subtleBgSuccess');

  // KOMPLEKSITAS METADATA BARU: Data realisitis representasi klinik medis modern
  const DOCTORS: Doctor[] = [
    {
      id: 'uuid-doc-1',
      name: 'Dr. Aris Setiawan',
      licenseNumber: 'STR-990-221',
      specialization: 'Veterinary Surgeon',
      status: 'approved',
      practiceAddress: 'Bekasi Cyber Park, Wing A',
      rating: 4.9,
      reviewsCount: 142,
      experienceYears: 9,
      distance: '1.2 km',
      nextAvailable: 'Today, 14:00'
    },
    {
      id: 'uuid-doc-2',
      name: 'Dr. Sheila Amanda',
      licenseNumber: 'STR-754-119',
      specialization: 'Feline Specialist',
      status: 'approved',
      practiceAddress: 'Grand Galaxy City, Blok RGB No. 12',
      rating: 4.8,
      reviewsCount: 96,
      experienceYears: 6,
      distance: '2.4 km',
      nextAvailable: 'Today, 16:30'
    },
    {
      id: 'uuid-doc-3',
      name: 'Dr. Raymond Hartanto',
      licenseNumber: 'STR-332-901',
      specialization: 'Animal Behaviorist',
      status: 'approved',
      practiceAddress: 'Summarecon Bekasi, Emerald Commercial',
      rating: 5.0,
      reviewsCount: 210,
      experienceYears: 12,
      distance: '3.1 km',
      nextAvailable: 'Tomorrow, 09:00'
    },
    {
      id: 'uuid-doc-4',
      name: 'Dr. Nadia Clarissa',
      licenseNumber: 'STR-104-556',
      specialization: 'Avian & Exotic Expert',
      status: 'approved',
      practiceAddress: 'Harapan Indah, Boulevard Raya No. 5',
      rating: 4.7,
      reviewsCount: 64,
      experienceYears: 5,
      distance: '4.8 km',
      nextAvailable: 'Tomorrow, 11:15'
    },
    {
      id: 'uuid-doc-5',
      name: 'Dr. Farhan Syahputra',
      licenseNumber: 'STR-889-412',
      specialization: 'Canine Pathologist',
      status: 'approved',
      practiceAddress: 'Kemang Pratama 2, Alun-Alun Utara',
      rating: 4.9,
      reviewsCount: 118,
      experienceYears: 8,
      distance: '5.3 km',
      nextAvailable: 'Mon, 08:30'
    }
  ];

  // Premium Micro-interaction Animation Scale Physics (Anti-Crash)
  const backScale = useRef(new Animated.Value(1)).current;

  // Track dynamic list scale arrays map
  const scaleAnims = useRef<{ [key: string]: Animated.Value }>({}).current;
  DOCTORS.forEach((doc) => {
    if (!scaleAnims[doc.id]) {
      scaleAnims[doc.id] = new Animated.Value(1);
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
          <Text style={[styles.sysTag, { color: primaryTint }]}>Medical Care</Text>
          <Text style={[styles.headerTitle, { color: textColor }]}>Veterinary Directory</Text>
        </View>
      </View>

      {/* ================= SCROLLABLE MOLECULE LIST DIRECTORY ================= */}
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent}
      >
        {DOCTORS.map((doc) => {
          const itemScale = scaleAnims[doc.id];

          return (
            <View key={doc.id} style={styles.cardWrapper}>
              <BentoCard 
                bg={cardBg} 
                borderColor={borderDefault} 
                radius={THEME.border.radius} 
                noShadow={false}
                style={styles.docCard}
              >
                {/* Upper Infrastructure Layer */}
                <View style={styles.docTop}>
                  <View style={[styles.avatarCircle, { backgroundColor: subtleBgPrimary }]}>
                    <Text style={[styles.avatarInitials, { color: primaryTint }]}>
                      {doc.name.split(' ')[1]?.substring(0, 2).toUpperCase() || 'VT'}
                    </Text>
                  </View>
                  
                  <View style={styles.docHeaderInfo}>
                    <Text style={[styles.docName, { color: textColor }]} numberOfLines={1}>
                      {doc.name}
                    </Text>
                    <Text style={[styles.specText, { color: primaryTint }]}>
                      {doc.specialization}
                    </Text>
                    <Text style={[styles.licenseText, { color: textSecondaryColor }]}>
                      License: {doc.licenseNumber}
                    </Text>
                  </View>
                  
                  {/* Verified Indicator Badge */}
                  <View style={[styles.statusBadge, { backgroundColor: subtleBgSuccess }]}>
                    <Ionicons name="checkmark-circle" size={12} color={successColor} />
                    <Text style={[styles.statusText, { color: successColor }]}>Verified</Text>
                  </View>
                </View>

                {/* Modern Matrix Horisontal Info Chips Stack */}
                <View style={styles.metricsRow}>
                  <View style={styles.metricItem}>
                    <Ionicons name="star" size={13} color={warningColor} />
                    <Text style={[styles.metricValue, { color: textColor }]}>{doc.rating.toFixed(1)}</Text>
                    <Text style={[styles.metricLabel, { color: textSecondaryColor }]}>({doc.reviewsCount})</Text>
                  </View>
                  
                  <View style={[styles.metricDivider, { backgroundColor: borderDefault }]} />

                  <View style={styles.metricItem}>
                    <Ionicons name="ribbon-outline" size={13} color={textSecondaryColor} />
                    <Text style={[styles.metricValue, { color: textColor }]}>{doc.experienceYears} Yrs</Text>
                    <Text style={[styles.metricLabel, { color: textSecondaryColor }]}>Exp</Text>
                  </View>

                  <View style={[styles.metricDivider, { backgroundColor: borderDefault }]} />

                  <View style={styles.metricItem}>
                    <Ionicons name="navigate-outline" size={13} color={textSecondaryColor} />
                    <Text style={[styles.metricValue, { color: textColor }]}>{doc.distance}</Text>
                  </View>
                </View>
                
                <View style={[styles.divider, { backgroundColor: borderDefault }]} />
                
                {/* Geo Location Parameter & Time Context */}
                <View style={styles.metaFooterRow}>
                  <View style={styles.metaFooterCol}>
                    <View style={styles.metaMicroRow}>
                      <Ionicons name="location-outline" size={14} color={textSecondaryColor} />
                      <Text style={[styles.locText, { color: textSecondaryColor }]} numberOfLines={1}>
                        {doc.practiceAddress}
                      </Text>
                    </View>
                    <View style={[styles.metaMicroRow, { marginTop: 4 }]}>
                      <Ionicons name="time-outline" size={14} color={successColor} />
                      <Text style={[styles.timeText, { color: textColor }]}>
                        Available: <Text style={{ fontFamily: THEME.font.bold }}>{doc.nextAvailable}</Text>
                      </Text>
                    </View>
                  </View>

                  {/* Booking Trigger Button (Premium Micro-interaction Loaded) */}
                  <Animated.View style={{ transform: [{ scale: itemScale }] }}>
                    <Pressable 
                      onPressIn={() => createPressAnimation(itemScale, 0.94).start()}
                      onPressOut={() => createPressAnimation(itemScale, 1).start()}
                      style={[styles.bookBtn, { backgroundColor: primaryTint }]} 
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        console.log('Book Vet ID:', doc.id);
                      }}
                    >
                      <Text style={styles.bookText}>Book</Text>
                      <Ionicons name="calendar-outline" size={13} color="#FFFFFF" />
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
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 24, // Sinkronisasi grid horizontal 24px utama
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
  scrollContent: { 
    paddingHorizontal: 24, // Selaras sempurna lurus vertikal kebawah ekosistem
    paddingTop: 16, 
    paddingBottom: 40 
  },
  cardWrapper: {
    marginBottom: 14,
    overflow: 'visible',
  },

  // --- PREMIUM UPGRADED DOCTOR CARD ---
  docCard: { 
    paddingHorizontal: 16, 
    paddingVertical: 16,
  },
  docTop: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  avatarCircle: { 
    width: 46, 
    height: 46, 
    borderRadius: 23, // Bundar elips lembut sempurna premium
    justifyContent: 'center', 
    alignItems: 'center', 
  },
  avatarInitials: {
    fontFamily: THEME.font.bold,
    fontSize: 14,
  },
  docHeaderInfo: { 
    flex: 1, 
    marginLeft: 12,
    gap: 1,
  },
  docName: {
    fontFamily: THEME.font.bold,
    fontSize: 16,
    letterSpacing: -0.2,
  },
  specText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 12, 
  },
  licenseText: { 
    fontFamily: THEME.font.regular, 
    fontSize: 11, 
  },
  statusBadge: { 
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 8, 
    paddingVertical: 3, 
    borderRadius: 99, // Bulat kapsul modern penuh
  },
  statusText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 11, 
  },
  
  // Metrics Horizontal Parameter Row
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 14,
    paddingHorizontal: 2,
  },
  metricItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  metricValue: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
  },
  metricLabel: {
    fontFamily: THEME.font.regular,
    fontSize: 11,
    marginLeft: -1,
  },
  metricDivider: {
    width: 1,
    height: 12,
    opacity: 0.5,
  },

  divider: { 
    height: 1, 
    marginVertical: 14,
    opacity: 0.4,
  },
  
  // Footer Split Segment Matrix
  metaFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
  },
  metaFooterCol: {
    flex: 1,
  },
  metaMicroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locText: { 
    fontFamily: THEME.font.regular, 
    fontSize: 12, 
    flex: 1,
  },
  timeText: {
    fontFamily: THEME.font.regular, 
    fontSize: 11, 
  },
  bookBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    height: 36,
    paddingHorizontal: 16,
    borderRadius: 99, // Tombol kapsul dinamis melengkung bersih penuh mewah
    gap: 4,
  },
  bookText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 13, 
    color: '#FFFFFF', 
  }
});
