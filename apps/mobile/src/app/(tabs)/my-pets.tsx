// apps/mobile/src/app/(tabs)/pets.tsx atau lokasi file PetsScreen Anda
import React, { useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Pressable, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

// IMPORT NEW COMPLIANT THEME ENGINE
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui'; // Menggunakan Clean Card adaptif kita
import { useThemeColor } from '@/hooks/useThemeColor';

const { width: SW } = Dimensions.get('window');

interface PetEntity {
  id: string;
  name: string;
  species: string;
  breed?: string;
  status: string;
  gender: 'male' | 'female' | 'unknown';
  microchip_id?: string;
  date_of_birth?: string;
  photo_path?: string;
}

export default function PetsScreen() {
  // Master Adaptive Design Tokens (Light/Dark Mode Aware)
  const appBackground = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const cardBg = useThemeColor({}, 'card');
  const borderDefault = useThemeColor({}, 'border');
  
  const primaryTint = useThemeColor({}, 'tint');       // Forest Green (#1A4D33)
  const primaryColor = useThemeColor({}, 'primary');    // Mint Green Main Identity
  const accentColor = useThemeColor({}, 'accent');       // Soft Red State
  const successColor = useThemeColor({}, 'success');     // Calm Green
  const infoColor = useThemeColor({}, 'info');           // Cool Blue

  // Fetch adaptive micro-tint states dari token matrix
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSecondary = useThemeColor({}, 'subtleBgSecondary');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgInfo = useThemeColor({}, 'subtleBgInfo');

  const subtleTextPrimary = useThemeColor({}, 'subtleTextPrimary');
  const subtleTextSecondary = useThemeColor({}, 'subtleTextSecondary');
  const subtleTextSuccess = useThemeColor({}, 'subtleTextSuccess');

  // MODIFIKASI ANIMASI: Migrasi penuh ke Skala (Scale) premium anti-crash
  const scanBtnScale = useRef(new Animated.Value(1)).current;
  const fabScale = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  const MY_ENTITIES: PetEntity[] = [
    {
      id: 'uuid-1',
      name: 'Luna',
      species: 'Cat',
      breed: 'Domestic Shorthair',
      status: 'Owned',
      gender: 'female',
      microchip_id: 'MC-882-901-X',
      date_of_birth: '2023-01-15'
    }
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
      
      {/* ================= HEADER SECTION ================= */}
      <View style={[styles.header, { borderBottomColor: borderDefault }]}>
        <View style={styles.headerTitleWrap}>
          <Text style={[styles.sysTag, { color: primaryTint }]}>Animal Registry</Text>
          <Text style={[styles.headerTitle, { color: textColor }]}>Pet Database</Text>
        </View>
        
        <Animated.View style={{ transform: [{ scale: scanBtnScale }] }}>
          <Pressable 
            style={({ pressed }) => [
              styles.scanBtn, 
              { borderColor: borderDefault, borderWidth: THEME.border.width, backgroundColor: cardBg }, 
              pressed && styles.controlPressed
            ]}
            onPressIn={() => createPressAnimation(scanBtnScale, 0.95).start()}
            onPressOut={() => createPressAnimation(scanBtnScale, 1).start()}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              console.log('Scan');
            }}
          >
            <Ionicons name="scan-outline" size={15} color={primaryTint} />
            <Text style={[styles.scanText, { color: primaryTint }]}>Scan Chip</Text>
          </Pressable>
        </Animated.View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* ================= CATEGORY NAV SECTION ================= */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.navScroll} contentContainerStyle={styles.navScrollContent}>
          <Pressable style={styles.navWrap}>
            <BentoCard bg={subtleBgPrimary} borderColor="transparent" radius={THEME.border.pillRadius} noShadow={true} style={styles.navPill}>
              <Text style={[styles.navTextActive, { color: subtleTextPrimary }]}>My Pets</Text>
            </BentoCard>
          </Pressable>
          <Pressable style={styles.navWrap}>
            <BentoCard bg={cardBg} borderColor={borderDefault} radius={THEME.border.pillRadius} noShadow={true} style={styles.navPill}>
              <Text style={[styles.navText, { color: textSecondary }]}>Adoption Hub</Text>
            </BentoCard>
          </Pressable>
          <Pressable style={styles.navWrap}>
            <BentoCard bg={cardBg} borderColor={borderDefault} radius={THEME.border.pillRadius} noShadow={true} style={styles.navPill}>
              <Text style={[styles.navText, { color: textSecondary }]}>Health Logs</Text>
            </BentoCard>
          </Pressable>
        </ScrollView>

        {/* ================= REGISTERED PETS SECTION ================= */}
        <View style={styles.sectionHeader}>
          <View style={styles.titleRow}>
            <Ionicons name="paw" size={16} color={primaryTint} style={{ marginRight: 6 }} />
            <Text style={[styles.sectionTitle, { color: textColor }]}>My Registered Pets</Text>
          </View>
          <Pressable style={({ pressed }) => pressed && styles.linkPressed}>
            <Text style={[styles.sectionLink, { color: primaryTint }]}>View All</Text>
          </Pressable>
        </View>

        {MY_ENTITIES.map((pet) => (
          <View key={pet.id} style={styles.idCardWrap}>
            <BentoCard bg={cardBg} borderColor={borderDefault} radius={THEME.border.radius} noShadow={false}>
              <View style={styles.idCardInner}>
                
                {/* Card Top Status Info */}
                <View style={styles.idTopBar}>
                  <Text style={[styles.idSerial, { color: textSecondary }]}>Chip ID: {pet.microchip_id || 'Not Registered'}</Text>
                  <View style={[styles.statusTag, { backgroundColor: subtleBgSuccess }]}>
                    <Text style={[styles.statusText, { color: successColor }]}>{pet.status}</Text>
                  </View>
                </View>

                <View style={styles.idMain}>
                  {/* Photo Frame */}
                  <View style={[styles.idPhotoWrap, { borderColor: borderDefault }]}>
                    <Image source={{ uri: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&q=80' }} style={styles.idPhoto} />
                  </View>

                  {/* Identity Bio Data */}
                  <View style={styles.idData}>
                    <Text style={[styles.petName, { color: textColor }]} numberOfLines={1}>
                      {pet.name}
                    </Text>
                    <Text style={[styles.petSpecies, { color: textSecondary }]}>
                      {pet.species} • {pet.breed || 'Mixed Breed'}
                    </Text>
                    
                    <View style={styles.bioGrid}>
                      <View style={styles.bioItem}>
                        <Text style={[styles.bioLabel, { color: textSecondary }]}>GENDER</Text>
                        <Text style={[styles.bioValue, { color: textColor }]}>{pet.gender.toUpperCase()}</Text>
                      </View>
                      <View style={styles.bioItem}>
                        <Text style={[styles.bioLabel, { color: textSecondary }]}>BORN</Text>
                        <Text style={[styles.bioValue, { color: textColor }]}>{pet.date_of_birth || 'N/A'}</Text>
                      </View>
                    </View>
                  </View>
                </View>

              </View>
            </BentoCard>
          </View>
        ))}

        {/* ================= ADOPTION BOARD SECTION ================= */}
        <View style={styles.sectionHeader}>
          <View style={styles.titleRow}>
            <Ionicons name="heart" size={16} color={primaryTint} style={{ marginRight: 6 }} />
            <Text style={[styles.sectionTitle, { color: textColor }]}>Adoption Board</Text>
          </View>
          <Pressable style={({ pressed }) => [styles.filterBtn, { borderColor: borderDefault, backgroundColor: cardBg }, pressed && styles.controlPressed]}>
            <Ionicons name="filter-outline" size={14} color={primaryTint} />
            <Text style={[styles.filterBtnText, { color: primaryTint }]}>Filter</Text>
          </Pressable>
        </View>

        <View style={styles.adoptGrid}>
          {/* Card Item 01: Milo */}
          <View style={styles.adoptCol}>
            <BentoCard bg={cardBg} borderColor={borderDefault} radius={THEME.border.radius} noShadow={false}>
              <View style={styles.adoptCardInner}>
                <View style={[styles.adoptImgWrap, { borderColor: borderDefault }]}>
                  <Image source={{ uri: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=400&q=80' }} style={styles.adoptImg} />
                  <View style={[styles.urgencyPill, { backgroundColor: accentColor }]}>
                    <Text style={styles.urgencyText}>URGENT</Text>
                  </View>
                </View>
                <View style={styles.adoptInfo}>
                  <Text style={[styles.adoptName, { color: textColor }]}>Milo</Text>
                  <Text style={[styles.adoptBreed, { color: textSecondary }]}>Stray Cat • Male</Text>
                  <View style={styles.traitRow}>
                    <View style={[styles.traitBadge, { backgroundColor: subtleBgPrimary }]}><Text style={[styles.traitText, { color: subtleTextPrimary }]}>4 Mos</Text></View>
                    <View style={[styles.traitBadge, { backgroundColor: subtleBgSuccess }]}><Text style={[styles.traitText, { color: subtleTextSuccess }]}>Rescued</Text></View>
                  </View>
                </View>
              </View>
            </BentoCard>
          </View>

          {/* Card Item 02: Rocky */}
          <View style={styles.adoptCol}>
            <BentoCard bg={cardBg} borderColor={borderDefault} radius={THEME.border.radius} noShadow={false}>
              <View style={styles.adoptCardInner}>
                <View style={[styles.adoptImgWrap, { borderColor: borderDefault }]}>
                  <Image source={{ uri: 'https://images.unsplash.com/photo-1537151608804-ea2f1ea14a15?w=400&q=80' }} style={styles.adoptImg} />
                </View>
                <View style={styles.adoptInfo}>
                  <Text style={[styles.adoptName, { color: textColor }]}>Rocky</Text>
                  <Text style={[styles.adoptBreed, { color: textSecondary }]}>Mixed Dog • Male</Text>
                  <View style={styles.traitRow}>
                    <View style={[styles.traitBadge, { backgroundColor: subtleBgSecondary }]}><Text style={[styles.traitText, { color: subtleTextSecondary }]}>2 Yrs</Text></View>
                    <View style={[styles.traitBadge, { backgroundColor: subtleBgInfo }]}><Text style={[styles.traitText, { color: infoColor }]}>Healthy</Text></View>
                  </View>
                </View>
              </View>
            </BentoCard>
          </View>
        </View>

      </ScrollView>

      {/* ================= FLOATING ACTION BUTTON ================= */}
      <Animated.View style={[styles.fabWrap, { transform: [{ scale: fabScale }] }]}>
         <Pressable
           onPressIn={() => createPressAnimation(fabScale, 0.92).start()}
           onPressOut={() => createPressAnimation(fabScale, 1).start()}
           onPress={() => {
             Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
             console.log('Register Pet');
           }}
           style={styles.pressableFAB}
         >
           <BentoCard bg={primaryColor} borderColor="transparent" radius={28} noShadow={true} style={styles.fabInner}>
             <Ionicons name="add" size={28} color="#123B2A" />
           </BentoCard>
         </Pressable>
      </Animated.View>

    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - RE-DESIGNED FOR SOFT CLEAN MINIMALISM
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
  scanBtn: { flexDirection: 'row', alignItems: 'center', height: 36, paddingHorizontal: 12, borderRadius: 99, gap: 4 },
  scanText: { fontFamily: THEME.font.bold, fontSize: 12 },

  // --- SUB-NAVIGATION SCROLL ---
  navScroll: { marginBottom: 20, overflow: 'visible' },
  navScrollContent: { gap: 8, paddingBottom: 2 },
  navWrap: { overflow: 'visible' },
  navPill: { paddingHorizontal: 16, paddingVertical: 8, justifyContent: 'center', alignItems: 'center' },
  navText: { fontFamily: THEME.font.bold, fontSize: 13, opacity: 0.7 },
  navTextActive: { fontFamily: THEME.font.bold, fontSize: 13 },

  // --- SECTION SUB-TITLES ---
  sectionHeader: { flexDirection: 'row', justifyStyle: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, paddingHorizontal: 2 },
  titleRow: { flexDirection: 'row', alignItems: 'center' },
  sectionTitle: { fontFamily: THEME.font.bold, fontSize: 16, letterSpacing: -0.2 },
  sectionLink: { fontFamily: THEME.font.bold, fontSize: 13, textDecorationLine: 'underline' },
  linkPressed: { opacity: 0.5 },
  filterBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 99, gap: 4, height: 32 },
  filterBtnText: { fontFamily: THEME.font.bold, fontSize: 12 },

  // --- ANIMAL ID CARD ---
  idCardWrap: { marginBottom: 16, width: '100%' },
  idCardInner: { padding: 16 },
  idTopBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderColor: 'rgba(156, 163, 175, 0.1)', paddingBottom: 10, marginBottom: 14 },
  idSerial: { fontFamily: THEME.font.bold, fontSize: 12, opacity: 0.7 },
  statusTag: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 99 },
  statusText: { fontFamily: THEME.font.bold, fontSize: 10 },
  
  idMain: { flexDirection: 'row', gap: 16 },
  idPhotoWrap: { width: 80, height: 100, borderRadius: 12, overflow: 'hidden', borderWidth: 1 },
  idPhoto: { width: '100%', height: '100%' },
  
  idData: { flex: 1, justifyContent: 'center' },
  petName: { fontFamily: THEME.font.bold, fontSize: 22, letterSpacing: -0.4 },
  petSpecies: { fontFamily: THEME.font.bold, fontSize: 12, marginTop: 2, marginBottom: 4 },
  
  bioGrid: { flexDirection: 'row', gap: 16, marginTop: 4 },
  bioItem: { flex: 1 },
  bioLabel: { fontFamily: THEME.font.bold, fontSize: 8, opacity: 0.5, marginBottom: 1, letterSpacing: 0.4 },
  bioValue: { fontFamily: THEME.font.bold, fontSize: 12 },

  // --- ADOPTION RESPONSIVE GRID ---
  adoptGrid: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
  adoptCol: { width: '48.5%' },
  adoptCardInner: { overflow: 'hidden' },
  adoptImgWrap: { width: '100%', height: 100, position: 'relative' },
  adoptImg: { width: '100%', height: '100%', resizeMode: 'cover' },
  urgencyPill: { position: 'absolute', top: 8, left: 8, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  urgencyText: { fontFamily: THEME.font.bold, fontSize: 8, color: '#FFFFFF', letterSpacing: 0.2 },
  
  adoptInfo: { padding: 10, gap: 2 },
  adoptName: { fontFamily: THEME.font.bold, fontSize: 15, letterSpacing: -0.1 },
  adoptBreed: { fontFamily: THEME.font.regular, fontSize: 11 },
  traitRow: { flexDirection: 'row', gap: 4, flexWrap: 'wrap', marginTop: 4 },
  traitBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 99 },
  traitText: { fontFamily: THEME.font.bold, fontSize: 9 },

  // --- ACTION CONTROLS & FAB ---
  fabWrap: { position: 'absolute', bottom: 24, right: 24, width: 56, height: 56 },
  pressableFAB: { width: '100%', height: '100%' },
  fabInner: { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  controlPressed: { opacity: 0.6 }
});
