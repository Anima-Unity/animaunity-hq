// apps/mobile/src/app/(tabs)/pets.tsx

import React, { useRef, useMemo } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Image, 
  Pressable, 
  Animated,
  Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

// Internal Absolute Aliases Imports
import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard'; 
import { useThemeColor } from '@/hooks/useThemeColor';

// 1. COMPLEX ENTERPRISE ARCHITECTURE INTERFACES
interface MedicalRecord {
  vaccinationStatus: 'Up-to-Date' | 'Pending' | 'Overdue';
  weight: number;
  nextVeterinaryVisit: string;
}

interface PetProfile {
  id: string;
  name: string;
  species: string;
  breed: string;
  ownershipStatus: 'Registered' | 'In Shelter' | 'Adopted';
  gender: 'Male' | 'Female' | 'Unknown';
  microchipNumber: string;
  ageDisplay: string;
  photoUri: string;
  medicalRecord: MedicalRecord;
}

interface AdoptionListing {
  id: string;
  name: string;
  species: string;
  breed: string;
  gender: 'Male' | 'Female';
  ageDisplay: string;
  isUrgentAdoption: boolean;
  compatibilityScore: number; // Kompleksitas data: persentase kecocokan algoritma adopsi
  photoUri: string;
  characteristics: string[];
}

export default function PetsScreen() {
  // ===== MASTER ADAPTIVE DESIGN TOKENS (Enterprise Standard Object) =====
  const colors = {
    background: useThemeColor({}, 'background'),
    text: useThemeColor({}, 'text'),
    textSecondary: useThemeColor({}, 'textSecondary'),
    cardBg: useThemeColor({}, 'card'),
    border: useThemeColor({}, 'border'),
    primaryTint: useThemeColor({}, 'tint'),         // Forest Green (#1A4D33)
    primaryMint: useThemeColor({}, 'primary'),      // Mint Green Main Identity
    accent: useThemeColor({}, 'accent'),            // Soft Red State / Urgent State
    success: useThemeColor({}, 'success'),          // Calm Green
    info: useThemeColor({}, 'info'),                // Cool Blue
    
    // Mapped Subtle Background Layers
    subtleBgPrimary: useThemeColor({}, 'subtleBgPrimary'),
    subtleBgAccent: useThemeColor({}, 'subtleBgAccent'),
    subtleBgSuccess: useThemeColor({}, 'subtleBgSuccess'),
    subtleBgInfo: useThemeColor({}, 'subtleBgInfo'),
  };

  // Premium Micro-interaction Animation Scale Physics (Anti-Crash)
  const scanBtnScale = useRef<Animated.Value>(new Animated.Value(1)).current;
  const fabScale = useRef<Animated.Value>(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  // ===========================================================================
  // ENTERPRISE COMPLEX MOCK DATA ENGINE (Complex Relational Framework)
  // ===========================================================================
  const myRegisteredPets: PetProfile[] = useMemo(() => [
    {
      id: 'pet-profile-01',
      name: 'Luna',
      species: 'Cat',
      breed: 'Domestic Shorthair',
      ownershipStatus: 'Registered',
      gender: 'Female',
      microchipNumber: 'ID-882-901-X',
      ageDisplay: '3 Years Old',
      photoUri: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500&q=80',
      medicalRecord: {
        vaccinationStatus: 'Up-to-Date',
        weight: 4.2,
        nextVeterinaryVisit: 'Oct 12, 2026'
      }
    },
    {
      id: 'pet-profile-02',
      name: 'Bellow',
      species: 'Dog',
      breed: 'Golden Retriever',
      ownershipStatus: 'Registered',
      gender: 'Male',
      microchipNumber: 'ID-104-773-Y',
      ageDisplay: '18 Months',
      photoUri: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=500&q=80',
      medicalRecord: {
        vaccinationStatus: 'Pending',
        weight: 28.5,
        nextVeterinaryVisit: 'Jul 24, 2026'
      }
    }
  ], []);

  const adoptionListings: AdoptionListing[] = useMemo(() => [
    {
      id: 'listing-adopt-01',
      name: 'Milo',
      species: 'Cat',
      breed: 'Stray Domestic',
      gender: 'Male',
      ageDisplay: '4 Months',
      isUrgentAdoption: true,
      compatibilityScore: 94,
      photoUri: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=400&q=80',
      characteristics: ['Vaccinated', 'Playful', 'House-Trained']
    },
    {
      id: 'listing-adopt-02',
      name: 'Rocky',
      species: 'Dog',
      breed: 'Mixed Terrier',
      gender: 'Male',
      ageDisplay: '2 Years',
      isUrgentAdoption: false,
      compatibilityScore: 88,
      photoUri: 'https://images.unsplash.com/photo-1537151608804-ea2f1ea14a15?w=400&q=80',
      characteristics: ['Spayed', 'Friendly', 'Active']
    }
  ], []);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top', 'left', 'right']}>
      
      {/* ================= HEADER SECTION ================= */}
      <View style={[styles.header, { borderBottomColor: colors.border + '30' }]}>
        <View style={styles.headerTitleWrap}>
          <Text style={[styles.sysTag, { color: colors.primaryTint }]}>Verified Registry</Text>
          <Text style={[styles.headerTitle, { color: colors.text }]}>My Pets</Text>
        </View>
        
        <Animated.View style={{ transform: [{ scale: scanBtnScale }] }}>
          <Pressable 
            style={({ pressed }) => [
              styles.scanBtn, 
              { borderColor: colors.primaryTint, backgroundColor: colors.cardBg }, 
              pressed && styles.controlPressed
            ]}
            onPressIn={() => createPressAnimation(scanBtnScale, 0.95).start()}
            onPressOut={() => createPressAnimation(scanBtnScale, 1).start()}
            onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
          >
            <Ionicons name="scan-outline" size={14} color={colors.primaryTint} />
            <Text style={[styles.scanText, { color: colors.primaryTint }]}>Scan Microchip</Text>
          </Pressable>
        </Animated.View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* ================= CATEGORY SUB-NAVIGATION BAR ================= */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.navScroll} contentContainerStyle={styles.navScrollContent}>
          <Pressable style={styles.navWrap}>
            <BentoCard bg={colors.subtleBgPrimary} borderColor="transparent" radius={THEME.border.pillRadius} noShadow={true} style={styles.navPill}>
              <Text style={[styles.navTextActive, { color: colors.primaryTint }]}>All Pets</Text>
            </BentoCard>
          </Pressable>
          <Pressable style={styles.navWrap}>
            <BentoCard bg={colors.cardBg} borderColor={colors.border} radius={THEME.border.pillRadius} noShadow={true} style={styles.navPill}>
              <Text style={[styles.navText, { color: colors.textSecondary }]}>Adoption Board</Text>
            </BentoCard>
          </Pressable>
          <Pressable style={styles.navWrap}>
            <BentoCard bg={colors.cardBg} borderColor={colors.border} radius={THEME.border.pillRadius} noShadow={true} style={styles.navPill}>
              <Text style={[styles.navText, { color: colors.textSecondary }]}>Medical Records</Text>
            </BentoCard>
          </Pressable>
        </ScrollView>

        {/* ================= SECTION 01: REGISTERED PETS ================= */}
        <View style={styles.sectionHeader}>
          <View style={styles.titleRow}>
            <Ionicons name="paw-outline" size={16} color={colors.primaryTint} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Registered Animals</Text>
          </View>
          <Pressable style={({ pressed }) => pressed && styles.linkPressed} hitSlop={8}>
            <Text style={[styles.sectionLink, { color: colors.primaryTint }]}>View Full List</Text>
          </Pressable>
        </View>

        {myRegisteredPets.map((pet) => (
          <View key={pet.id} style={styles.idCardWrap}>
            <BentoCard bg={colors.cardBg} borderColor={colors.border + '80'} radius={THEME.border.radius - 2} noShadow={false}>
              <View style={styles.idCardInner}>
                
                {/* Microchip System Identification Bar */}
                <View style={[styles.idTopBar, { borderBottomColor: colors.border + '20' }]}>
                  <Text style={[styles.idSerial, { color: colors.textSecondary }]}>Microchip: {pet.microchipNumber}</Text>
                  <View style={[styles.statusTag, { backgroundColor: colors.subtleBgSuccess }]}>
                    <Text style={[styles.statusText, { color: colors.success }]}>
                      {pet.ownershipStatus}
                    </Text>
                  </View>
                </View>

                {/* Profile Core Component Layout */}
                <View style={styles.idMain}>
                  <View style={[styles.idPhotoWrap, { borderColor: colors.border + '40' }]}>
                    <Image source={{ uri: pet.photo_uri }} style={styles.idPhoto} />
                  </View>

                  <View style={styles.idData}>
                    <Text style={[styles.petName, { color: colors.text }]} numberOfLines={1}>
                      {pet.name}
                    </Text>
                    <Text style={[styles.petSpecies, { color: colors.textSecondary }]}>
                      {pet.breed} • {pet.ageDisplay}
                    </Text>
                    
                    {/* Complex Data Specification Grid */}
                    <View style={styles.bioGrid}>
                      <View style={styles.bioItem}>
                        <Text style={[styles.bioLabel, { color: colors.textSecondary }]}>GENDER</Text>
                        <Text style={[styles.bioValue, { color: colors.text }]}>{pet.gender}</Text>
                      </View>
                      <View style={styles.bioItem}>
                        <Text style={[styles.bioLabel, { color: colors.textSecondary }]}>WEIGHT</Text>
                        <Text style={[styles.bioValue, { color: colors.text }]}>{pet.medicalRecord.weight} kg</Text>
                      </View>
                      <View style={styles.bioItem}>
                        <Text style={[styles.bioLabel, { color: colors.textSecondary }]}>NEXT VET</Text>
                        <Text style={[styles.bioValue, { color: colors.text }]} numberOfLines={1}>{pet.medicalRecord.nextVeterinaryVisit}</Text>
                      </View>
                    </View>
                  </View>
                </View>

                {/* Complex Inline Health Metrics Banner */}
                <View style={[styles.diagnosticFooter, { backgroundColor: colors.background + '80', borderColor: colors.border + '30' }]}>
                  <View style={styles.diagnosticRow}>
                    <Ionicons 
                      name="shield-checkmark-outline" 
                      size={13} 
                      color={pet.medicalRecord.vaccinationStatus === 'Up-to-Date' ? colors.success : colors.accent} 
                    />
                    <Text style={[styles.diagnosticText, { color: colors.textSecondary }]}>
                      Health Status: <Text style={{ color: colors.text, fontFamily: THEME.font.bold }}>{pet.medicalRecord.vaccinationStatus}</Text>
                    </Text>
                  </View>
                </View>

              </View>
            </BentoCard>
          </View>
        ))}

        {/* ================= SECTION 02: ADOPTION BOARD ================= */}
        <View style={styles.sectionHeader}>
          <View style={styles.titleRow}>
            <Ionicons name="heart-outline" size={16} color={colors.primaryTint} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Adoption Portal</Text>
          </View>
          <Pressable style={({ pressed }) => [styles.filterBtn, { borderColor: colors.border, backgroundColor: colors.cardBg }, pressed && styles.controlPressed]} hitSlop={8}>
            <Ionicons name="filter-outline" size={13} color={colors.primaryTint} />
            <Text style={[styles.filterBtnText, { color: colors.primaryTint }]}>Filters</Text>
          </Pressable>
        </View>

        {/* Scalable Layout Matrix Cell Distribution */}
        <View style={styles.adoptFlexMatrix}>
          {adoptionListings.map((item) => (
            <View key={item.id} style={styles.adoptFlexCell}>
              <BentoCard bg={colors.cardBg} borderColor={colors.border + '80'} radius={THEME.border.radius - 2} noShadow={false}>
                <View style={styles.adoptCardInner}>
                  
                  {/* Listing Image Container */}
                  <View style={[styles.adoptImgWrap, { borderColor: colors.border + '20' }]}>
                    <Image source={{ uri: item.photo_uri }} style={styles.adoptImg} />
                    {item.isUrgentAdoption && (
                      <View style={[styles.urgencyPill, { backgroundColor: colors.accent }]}>
                        <Text style={styles.urgencyText}>URGENT</Text>
                      </View>
                    )}
                    <View style={[styles.matchIndicator, { backgroundColor: colors.primaryTint }]}>
                      <Text style={styles.matchText}>{item.compatibilityScore}% Match</Text>
                    </View>
                  </View>
                  
                  {/* Listing Details & Metadata Content */}
                  <View style={styles.adoptInfo}>
                    <Text style={[styles.adoptName, { color: colors.text }]}>{item.name}</Text>
                    <Text style={[styles.adoptBreed, { color: colors.textSecondary }]} numberOfLines={1}>
                      {item.breed} • {item.gender}
                    </Text>
                    
                    {/* Array Data Extraction Layout */}
                    <View style={styles.traitRow}>
                      <View style={[styles.traitBadge, { backgroundColor: colors.subtleBgPrimary }]}>
                        <Text style={[styles.traitText, { color: colors.primaryTint }]}>{item.ageDisplay}</Text>
                      </View>
                      {item.characteristics.slice(0, 1).map((trait, index) => (
                        <View key={index} style={[styles.traitBadge, { backgroundColor: colors.subtleBgInfo }]}>
                          <Text style={[styles.traitText, { color: colors.info }]} numberOfLines={1}>{trait}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                </View>
              </BentoCard>
            </View>
          ))}
        </View>

      </ScrollView>

      {/* ================= FLOATING ACTION CONTROLS (FAB) ================= */}
      <Animated.View style={[styles.fabWrap, { transform: [{ scale: fabScale }] }]}>
         <Pressable
           onPressIn={() => createPressAnimation(fabScale, 0.92).start()}
           onPressOut={() => createPressAnimation(fabScale, 1).start()}
           onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}
           style={styles.pressableFAB}
         >
           <BentoCard bg={colors.primaryMint} borderColor="transparent" radius={28} noShadow={true} style={styles.fabInner}>
             <Ionicons name="add" size={26} color="#123B2A" />
           </BentoCard>
         </Pressable>
      </Animated.View>

    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - STYLESHEET MANAGEMENT DESIGN STANDARDS
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  scrollContent: { 
    paddingHorizontal: 24, 
    paddingTop: 16, 
    paddingBottom: 120 
  },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 24, 
    paddingTop: 8, 
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  headerTitleWrap: { 
    flex: 1 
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
  scanBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    height: 34, 
    paddingHorizontal: 12, 
    borderRadius: 99, 
    borderWidth: 1,
    gap: 4 
  },
  scanText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 12 
  },
  navScroll: { 
    marginBottom: 24, 
    overflow: 'visible' 
  },
  navScrollContent: { 
    gap: 8, 
    paddingBottom: 2 
  },
  navWrap: { 
    overflow: 'visible' 
  },
  navPill: { 
    paddingHorizontal: 16, 
    paddingVertical: 8, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  navText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 13, 
  },
  navTextActive: { 
    fontFamily: THEME.font.bold, 
    fontSize: 13 
  },
  sectionHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 14, 
    paddingHorizontal: 2 
  },
  titleRow: { 
    flexDirection: 'row', 
    alignItems: 'center',
    gap: 6,
  },
  sectionTitle: { 
    fontFamily: THEME.font.bold, 
    fontSize: 15, 
    letterSpacing: -0.2,
  },
  sectionLink: { 
    fontFamily: THEME.font.bold, 
    fontSize: 13, 
    textDecorationLine: 'underline' 
  },
  linkPressed: { 
    opacity: 0.5 
  },
  filterBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 10, 
    borderRadius: 99, 
    borderWidth: 1,
    gap: 4, 
    height: 28 
  },
  filterBtnText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 11 
  },
  idCardWrap: { 
    marginBottom: 16, 
    width: '100%' 
  },
  idCardInner: { 
    padding: 14,
    gap: 12,
  },
  idTopBar: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    borderBottomWidth: 1, 
    paddingBottom: 8, 
  },
  idSerial: { 
    fontFamily: THEME.font.regular, 
    fontSize: 11, 
  },
  statusTag: { 
    paddingHorizontal: 8, 
    paddingVertical: 2, 
    borderRadius: 4 
  },
  statusText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 9,
    letterSpacing: 0.2,
  },
  idMain: { 
    flexDirection: 'row', 
    gap: 14 
  },
  idPhotoWrap: { 
    width: 76, 
    height: 90, 
    borderRadius: 6, 
    overflow: 'hidden', 
    borderWidth: 1 
  },
  idPhoto: { 
    width: '100%', 
    height: '100%' 
  },
  idData: { 
    flex: 1, 
    justifyContent: 'center' 
  },
  petName: { 
    fontFamily: THEME.font.bold, 
    fontSize: 20, 
    letterSpacing: -0.4 
  },
  petSpecies: { 
    fontFamily: THEME.font.regular, 
    fontSize: 12, 
    marginTop: 1, 
    marginBottom: 4 
  },
  bioGrid: { 
    flexDirection: 'row', 
    gap: 12, 
    marginTop: 4 
  },
  bioItem: { 
    flexDirection: 'column',
    flex: 1,
  },
  bioLabel: { 
    fontFamily: THEME.font.bold, 
    fontSize: 8, 
    marginBottom: 1, 
    letterSpacing: 0.4 
  },
  bioValue: { 
    fontFamily: THEME.font.bold, 
    fontSize: 12 
  },
  diagnosticFooter: {
    width: '100%',
    borderRadius: 4,
    borderWidth: 1,
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  diagnosticRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  diagnosticText: {
    fontFamily: THEME.font.regular,
    fontSize: 11,
  },

  // Matrix Dynamic Flex Distribution Grid
  adoptFlexMatrix: { 
    flexDirection: 'row', 
    flexWrap: 'wrap',
    gap: 10, 
    width: '100%' 
  },
  adoptFlexCell: { 
    flexGrow: 1,
    flexBasis: '46%', 
  },
  adoptCardInner: { 
    overflow: 'hidden' 
  },
  adoptImgWrap: { 
    width: '100%', 
    height: 104, 
    position: 'relative' 
  },
  adoptImg: { 
    width: '100%', 
    height: '100%', 
    resizeMode: 'cover' 
  },
  urgencyPill: { 
    position: 'absolute', 
    top: 6, 
    left: 6, 
    paddingHorizontal: 6, 
    paddingVertical: 2, 
    borderRadius: 2 
  },
  urgencyText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 8, 
    color: '#FFFFFF', 
    letterSpacing: 0.4 
  },
  matchIndicator: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  matchText: {
    fontFamily: THEME.font.bold,
    fontSize: 8,
    color: '#FFFFFF',
  },
  adoptInfo: { 
    padding: 10, 
    gap: 1 
  },
  adoptName: { 
    fontFamily: THEME.font.bold, 
    fontSize: 14, 
    letterSpacing: -0.1 
  },
  adoptBreed: { 
    fontFamily: THEME.font.regular, 
    fontSize: 11 
  },
  traitRow: { 
    flexDirection: 'row', 
    gap: 4, 
    flexWrap: 'wrap', 
    marginTop: 4 
  },
  traitBadge: { 
    paddingHorizontal: 6, 
    paddingVertical: 2, 
    borderRadius: 4 
  },
  traitText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 9 
  },
  fabWrap: { 
    position: 'absolute', 
    bottom: 24, 
    right: 24, 
    width: 56, 
    height: 56 
  },
  pressableFAB: { 
    width: '100%', 
    height: '100%' 
  },
  fabInner: { 
    width: '100%', 
    height: '100%', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  controlPressed: { 
    opacity: 0.7 
  }
});
