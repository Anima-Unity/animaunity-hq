// apps/mobile/src/app/directory/shelters.tsx atau lokasi file ShelterHub Anda
import React, { useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated, Pressable, ActivityIndicator } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'; // ✅ KUNCI PERBAIKAN: Diimpor dengan benar dari safe-area-context
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard'; 
import { useThemeColor } from '@/hooks/useThemeColor';

interface ShelterEntity {
  id: string;
  name: string;
  description: string;
  address: string;
  phoneNumber: string;
  email: string;
  status: 'pending' | 'approved' | 'rejected';
  capacityCurrent: number;
  capacityMax: number;
  distance: string;
  facilities: string[];
  acceptedAnimals: string;
}

export default function ShelterHub() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // ===== MASTER ADAPTIVE DESIGN TOKENS (Light/Dark Mode Aware) =====
  const appBackground      = useThemeColor({}, 'background');
  const textColor           = useThemeColor({}, 'text');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const cardBg              = useThemeColor({}, 'card');
  const borderDefault       = useThemeColor({}, 'border');
  
  const primaryTint         = useThemeColor({}, 'tint');         // Forest Green (#1A4D33)
  const successColor        = useThemeColor({}, 'success');      // Calm Green
  const accentColor         = useThemeColor({}, 'accent');       // Soft Red State

  const subtleBgPrimary     = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSuccess     = useThemeColor({}, 'subtleBgSuccess');

  const SHELTER_LIST: ShelterEntity[] = [
    {
      id: 'uuid-shelter-1',
      name: 'Central Bekasi Shelter',
      description: 'Pusat evakuasi utama area Bekasi Timur.',
      address: 'Jl. Ahmad Yani No. 12, Bekasi',
      phoneNumber: '0812-9902-1422',
      email: 'hq@bekasishelter.id',
      status: 'approved',
      capacityCurrent: 38,
      capacityMax: 50,
      distance: '1.8 km',
      facilities: ['Medical Care', 'Quarantine Room', 'Play Area'],
      acceptedAnimals: 'Dogs, Cats & Small Mammals'
    },
    {
      id: 'uuid-shelter-2',
      name: 'Galaxy Rescue Sanctuary',
      description: 'Penampungan khusus rehabilitasi domestik.',
      address: 'Grand Galaxy City, Blok RGB No. 45, Bekasi',
      phoneNumber: '0815-4421-9981',
      email: 'galaxy@rescue.or.id',
      status: 'approved',
      capacityCurrent: 12,
      capacityMax: 30,
      distance: '3.4 km',
      facilities: ['Rehabilitation', 'Grooming Station'],
      acceptedAnimals: 'Cats Only'
    }
  ];

  // Premium Micro-interaction Animation Scale Physics (Anti-Crash)
  const backScale = useRef(new Animated.Value(1)).current;

  const scaleAnims = useRef<{ [key: string]: Animated.Value }>({}).current;
  SHELTER_LIST.forEach((shelter) => {
    if (!scaleAnims[shelter.id]) {
      scaleAnims[shelter.id] = new Animated.Value(1);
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
      
      {/* ================= HEADER SECTION ================= */}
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
          <Text style={[styles.sysTag, { color: primaryTint }]}>Logistics Unit</Text>
          <Text style={[styles.headerTitle, { color: textColor }]}>Shelter Hub</Text>
        </View>
      </View>

      {/* ================= SCROLLABLE SPACE STATIONS ================= */}
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 32 }]}
      >
        <View style={styles.sectionWrap}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: textColor }]}>Active Stations Nearby</Text>
            <Pressable 
              onPress={() => console.log('Navigate to Map View')}
              style={({ pressed }) => pressed && { opacity: 0.6 }}
            >
              <Text style={[styles.sectionLink, { color: primaryTint }]}>Map View</Text>
            </Pressable>
          </View>

          {SHELTER_LIST.map((shelter) => {
            const itemScale = scaleAnims[shelter.id];
            const occupancyRate = shelter.capacityCurrent / shelter.capacityMax;
            const isFull = occupancyRate >= 0.9;

            return (
              <View key={shelter.id} style={styles.cardWrapper}>
                <BentoCard bg={cardBg} borderColor={borderDefault} radius={THEME.border.radius} noShadow={false} style={styles.shelterCard}>
                  
                  {/* Top Header Row Block */}
                  <View style={styles.cardTop}>
                    <View style={styles.titleArea}>
                      <Text style={[styles.shelterName, { color: textColor }]} numberOfLines={1}>
                        {shelter.name}
                      </Text>
                      <View style={styles.statusRow}>
                        <View style={[styles.statusDot, { backgroundColor: successColor }]} />
                        <Text style={[styles.statusText, { color: textSecondaryColor }]}>
                          Operational • {shelter.distance} away
                        </Text>
                      </View>
                    </View>
                    <View style={[styles.iconBox, { backgroundColor: subtleBgPrimary }]}>
                      <Ionicons name="business-outline" size={20} color={primaryTint} />
                    </View>
                  </View>

                  {/* Capacity Visual Progress Bar */}
                  <View style={styles.capacityContainer}>
                    <View style={styles.capacityTextRow}>
                      <Text style={[styles.capacityLabel, { color: textSecondaryColor }]}>Availability Capacity</Text>
                      <Text style={[styles.capacityValue, { color: isFull ? accentColor : textColor }]}>
                        {shelter.capacityCurrent}/{shelter.capacityMax} Beds Filled
                      </Text>
                    </View>
                    <View style={[styles.progressTrack, { backgroundColor: borderDefault + '30' }]}>
                      <View 
                        style={[
                          styles.progressBar, 
                          { 
                            backgroundColor: isFull ? accentColor : primaryTint, 
                            width: `${Math.min(occupancyRate * 100, 100)}%` 
                          }
                        ]} 
                      />
                    </View>
                  </View>

                  <View style={[styles.cardDivider, { backgroundColor: borderDefault }]} />

                  {/* Operational Feature Chips Grid */}
                  <View style={styles.metaDataBlock}>
                    <Text style={[styles.metaLabel, { color: textSecondaryColor }]}>Accepted Intake</Text>
                    <Text style={[styles.metaValue, { color: textColor }]}>{shelter.acceptedAnimals}</Text>
                    
                    <View style={styles.chipsRow}>
                      {shelter.facilities.map((fac, index) => (
                        <View key={index} style={[styles.facilityChip, { backgroundColor: borderDefault + '20' }]}>
                          <Text style={[styles.facilityText, { color: textColor }]}>{fac}</Text>
                        </View>
                      ))}
                    </View>
                  </View>

                  <View style={[styles.cardDivider, { backgroundColor: borderDefault }]} />

                  {/* Core Interactive Action Segment */}
                  <View style={styles.actionArea}>
                    <View style={styles.contactDetails}>
                      <Text style={[styles.addressText, { color: textSecondaryColor }]} numberOfLines={1}>
                        {shelter.address}
                      </Text>
                      <Text style={[styles.phoneText, { color: textSecondaryColor }]}>
                        {shelter.phoneNumber} • {shelter.email}
                      </Text>
                    </View>

                    <Animated.View style={{ transform: [{ scale: itemScale }] }}>
                      <Pressable
                        onPressIn={() => createPressAnimation(itemScale, 0.94).start()}
                        onPressOut={() => createPressAnimation(itemScale, 1).start()}
                        style={[styles.requestBtn, { backgroundColor: primaryTint }]}
                        onPress={() => {
                          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                          console.log('Request Extraction Point for ID:', shelter.id);
                        }}
                      >
                        <Text style={styles.requestText}>Request Drop-off</Text>
                        <Ionicons name="arrow-forward-outline" size={14} color="#FFFFFF" />
                      </Pressable>
                    </Animated.View>
                  </View>

                </BentoCard>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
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
  scrollContent: { 
    paddingHorizontal: 24, 
    paddingTop: 16,
  },
  sectionWrap: { 
    marginBottom: 24 
  },
  sectionHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 14,
    paddingHorizontal: 2,
  },
  sectionTitle: { 
    fontFamily: THEME.font.bold, 
    fontSize: 15, 
    letterSpacing: -0.2 
  },
  sectionLink: { 
    fontFamily: THEME.font.bold, 
    fontSize: 13, 
    textDecorationLine: 'underline',
  },
  cardWrapper: {
    marginBottom: 14,
    overflow: 'visible',
  },
  shelterCard: { 
    paddingHorizontal: 16, 
    paddingVertical: 16, 
  },
  cardTop: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center' 
  },
  titleArea: { 
    flex: 1,
    marginRight: 12,
  },
  shelterName: { 
    fontFamily: THEME.font.bold, 
    fontSize: 16, 
    letterSpacing: -0.2,
  },
  statusRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginTop: 4 
  },
  statusDot: { 
    width: 6, 
    height: 6, 
    borderRadius: 3, 
    marginRight: 6 
  },
  statusText: { 
    fontFamily: THEME.font.regular, 
    fontSize: 12, 
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  capacityContainer: {
    marginTop: 14,
    gap: 6,
  },
  capacityTextRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  capacityLabel: {
    fontFamily: THEME.font.regular,
    fontSize: 12,
  },
  capacityValue: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
  },
  progressTrack: {
    height: 6,
    borderRadius: 99,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 99,
  },
  cardDivider: { 
    height: 1, 
    marginVertical: 14,
    opacity: 0.4,
  },
  metaDataBlock: {
    gap: 2,
  },
  metaLabel: {
    fontFamily: THEME.font.regular,
    fontSize: 11,
  },
  metaValue: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
  },
  facilityChip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  facilityText: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
  },
  actionArea: { 
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  contactDetails: {
    flex: 1,
    gap: 1,
  },
  addressText: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
  },
  phoneText: {
    fontFamily: THEME.font.regular,
    fontSize: 11,
  },
  requestBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 99, 
    gap: 4,
  },
  requestText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 12, 
    color: '#FFFFFF', 
  },
});
