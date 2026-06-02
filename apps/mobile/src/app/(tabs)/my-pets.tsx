import React, { useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Pressable, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

// IMPORT THEME ENGINE
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';
import { useThemeColor } from '@/hooks/useThemeColor';

const { width: SW } = Dimensions.get('window');

// TypeScript Interface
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
  // Extract automated, dynamic design tokens for light/dark mode harmony
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const primaryColor = useThemeColor({}, 'primary');     // Yellow
  const secondaryColor = useThemeColor({}, 'secondary'); // Teal
  const accentColor = useThemeColor({}, 'accent');       // Coral
  const successColor = useThemeColor({}, 'success');     // Green
  const infoColor = useThemeColor({}, 'info');           // Purple

  // Fetch adaptive micro-tint states from token matrix
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSecondary = useThemeColor({}, 'subtleBgSecondary');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgInfo = useThemeColor({}, 'subtleBgInfo');

  const subtleTextPrimary = useThemeColor({}, 'subtleTextPrimary');
  const subtleTextSecondary = useThemeColor({}, 'subtleTextSecondary');
  const subtleTextSuccess = useThemeColor({}, 'subtleTextSuccess');

  // Mechanical Pop Press Animations for Master Controls
  const scanBtnAnim = useRef(new Animated.Value(0)).current;
  const fabAnim = useRef(new Animated.Value(0)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: THEME.animation.spring.tension,
      friction: THEME.animation.spring.friction,
    });
  };

  // Mock Data mapped to Clean Case Standard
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
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      
      {/* ================= HEADER SECTION ================= */}
      <View style={styles.header}>
        <View style={styles.headerTitleWrap}>
          <Text style={[styles.sysTag, { color: infoColor }]}>ANIMAL REGISTRY NETWORK</Text>
          <Text style={[styles.headerTitle, { color: textColor }]}>Pet Database</Text>
        </View>
        
        <Animated.View style={{ transform: [{ translateX: scanBtnAnim }, { translateY: scanBtnAnim }] }}>
          <Pressable 
            style={({ pressed }) => [styles.scanBtn, { borderColor: borderColor, borderWidth: THEME.border.width, backgroundColor: cardBg }, pressed && styles.controlPressed]}
            onPressIn={() => createPressAnimation(scanBtnAnim, THEME.shadow.offset / 2).start()}
            onPressOut={() => createPressAnimation(scanBtnAnim, 0).start()}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              console.log('Scan');
            }}
          >
            <Ionicons name="scan" size={14} color={textColor} />
            <Text style={[styles.scanText, { color: textColor }]}>SCAN CHIP</Text>
          </Pressable>
        </Animated.View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* ================= CATEGORY NAV SECTION ================= */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.navScroll} contentContainerStyle={styles.navScrollContent}>
          <Pressable style={styles.navWrap}>
            <BentoCard bg={subtleBgPrimary} shadowBg="transparent" radius={THEME.border.smallRadius} style={styles.navPill}>
              <Text style={[styles.navTextActive, { color: subtleTextPrimary }]}>My Pets</Text>
            </BentoCard>
          </Pressable>
          <Pressable style={styles.navWrap}>
            <BentoCard bg={cardBg} shadowBg={borderColor} radius={THEME.border.smallRadius} style={[styles.navPill, { borderColor: borderColor, borderWidth: 1 }]}>
              <Text style={[styles.navText, { color: textColor }]}>Adoption Hub</Text>
            </BentoCard>
          </Pressable>
          <Pressable style={styles.navWrap}>
            <BentoCard bg={cardBg} shadowBg={borderColor} radius={THEME.border.smallRadius} style={[styles.navPill, { borderColor: borderColor, borderWidth: 1 }]}>
              <Text style={[styles.navText, { color: textColor }]}>Health Logs</Text>
            </BentoCard>
          </Pressable>
        </ScrollView>

        {/* ================= REGISTERED PETS SECTION ================= */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>REGISTERED PETS</Text>
          <Pressable style={({ pressed }) => pressed && styles.linkPressed}>
            <Text style={[styles.sectionLink, { color: secondaryColor }]}>[ View All ]</Text>
          </Pressable>
        </View>

        {MY_ENTITIES.map((pet) => (
          <View key={pet.id} style={styles.idCardWrap}>
            <BentoCard 
              bg={cardBg} 
              shadowBg={borderColor} 
              radius={THEME.border.radius} 
              style={{ borderColor: borderColor, borderWidth: THEME.border.width, padding: THEME.spacing.md + 2 }}
            >
              {/* Card Top HUD */}
              <View style={styles.idTopBar}>
                <Text style={[styles.idSerial, { color: textColor }]}>RFID // {pet.microchip_id || 'NOT REGISTERED'}</Text>
                <View style={[styles.statusTag, { backgroundColor: subtleBgSuccess }]}>
                  <Text style={[styles.statusText, { color: subtleTextSuccess }]}>{pet.status.toUpperCase()}</Text>
                </View>
              </View>

              <View style={styles.idMain}>
                {/* Photo frame with clean borders */}
                <View style={[styles.idPhotoWrap, { borderColor: borderColor }]}>
                  <Image source={{ uri: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&q=80' }} style={styles.idPhoto} />
                </View>

                {/* Identity Dossier Data */}
                <View style={styles.idData}>
                  <Text style={[styles.petName, { color: textColor }]} numberOfLines={1}>
                    {pet.name}
                  </Text>
                  <Text style={[styles.petSpecies, { color: secondaryColor }]}>
                    {pet.species} • {pet.breed || 'Mixed Breed'}
                  </Text>
                  
                  <View style={styles.bioGrid}>
                    <View style={styles.bioItem}>
                      <Text style={[styles.bioLabel, { color: textColor }]}>GENDER</Text>
                      <Text style={[styles.bioValue, { color: textColor }]}>{pet.gender.toUpperCase()}</Text>
                    </View>
                    <View style={styles.bioItem}>
                      <Text style={[styles.bioLabel, { color: textColor }]}>BORN</Text>
                      <Text style={[styles.bioValue, { color: textColor }]}>{pet.date_of_birth || 'N/A'}</Text>
                    </View>
                  </View>
                </View>
              </View>
            </BentoCard>
          </View>
        ))}

        {/* ================= ADOPTION BOARD SECTION ================= */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>ADOPTION BOARD</Text>
          <Pressable style={({ pressed }) => [styles.filterBtn, { borderColor: borderColor, backgroundColor: cardBg }, pressed && styles.controlPressed]}>
            <Ionicons name="filter" size={12} color={textColor} />
            <Text style={[styles.filterBtnText, { color: textColor }]}>FILTERS</Text>
          </Pressable>
        </View>

        <View style={styles.adoptGrid}>
          {/* Card item 01: Milo */}
          <View style={styles.adoptCol}>
            <BentoCard 
              bg={cardBg} 
              shadowBg={borderColor} 
              radius={THEME.border.smallRadius} 
              style={{ borderColor: borderColor, borderWidth: THEME.border.width, overflow: 'hidden' }}
            >
              <View style={[styles.adoptImgWrap, { borderColor: borderColor }]}>
                <Image source={{ uri: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=400&q=80' }} style={styles.adoptImg} />
                <View style={[styles.urgencyPill, { backgroundColor: accentColor, borderColor: borderColor, borderWidth: 1 }]}>
                  <Text style={styles.urgencyText}>URGENT</Text>
                </View>
              </View>
              <View style={styles.adoptInfo}>
                <Text style={[styles.adoptName, { color: textColor }]}>Milo</Text>
                <Text style={[styles.adoptBreed, { color: textColor }]}>Stray Cat • Male</Text>
                <View style={styles.traitRow}>
                  <View style={[styles.traitBadge, { backgroundColor: subtleBgPrimary }]}><Text style={[styles.traitText, { color: subtleTextPrimary }]}>4 Mos</Text></View>
                  <View style={[styles.traitBadge, { backgroundColor: subtleBgSuccess }]}><Text style={[styles.traitText, { color: subtleTextSuccess }]}>Rescued</Text></View>
                </View>
              </View>
            </BentoCard>
          </View>

          {/* Card item 02: Rocky */}
          <View style={styles.adoptCol}>
            <BentoCard 
              bg={cardBg} 
              shadowBg={borderColor} 
              radius={THEME.border.smallRadius} 
              style={{ borderColor: borderColor, borderWidth: THEME.border.width, overflow: 'hidden' }}
            >
              <View style={[styles.adoptImgWrap, { borderColor: borderColor }]}>
                <Image source={{ uri: 'https://images.unsplash.com/photo-1537151608804-ea2f1ea14a15?w=400&q=80' }} style={styles.adoptImg} />
              </View>
              <View style={styles.adoptInfo}>
                <Text style={[styles.adoptName, { color: textColor }]}>Rocky</Text>
                <Text style={[styles.adoptBreed, { color: textColor }]}>Mixed Dog • Male</Text>
                <View style={styles.traitRow}>
                  <View style={[styles.traitBadge, { backgroundColor: subtleBgSecondary }]}><Text style={[styles.traitText, { color: subtleTextSecondary }]}>2 Yrs</Text></View>
                  <View style={[styles.traitBadge, { backgroundColor: subtleBgInfo }]}><Text style={[styles.traitText, { color: infoColor }]}>Healthy</Text></View>
                </View>
              </View>
            </BentoCard>
          </View>
        </View>

      </ScrollView>

      {/* ================= FLOATING ACTION BUTTON ================= */}
      <Animated.View style={[styles.fabWrap, { transform: [{ translateX: fabAnim }, { translateY: fabAnim }] }]}>
         <BentoCard 
           bg={primaryColor} 
           shadowBg={borderColor} 
           radius={18} 
           onPressIn={() => createPressAnimation(fabAnim, THEME.shadow.offset / 2).start()}
           onPressOut={() => createPressAnimation(fabAnim, 0).start()}
           onPress={() => {
             Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
             console.log('Register Pet');
           }} 
           style={{ width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center', borderColor: borderColor, borderWidth: THEME.border.width }}
         >
           <Ionicons name="add" size={28} color={borderColor} />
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
    // Menghapus double horizontal padding dengan menyisipkan kompensasi shadow offset sisi kanan induk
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
  scanBtn: { flexDirection: 'row', alignItems: 'center', height: 38, paddingHorizontal: 12, borderRadius: THEME.border.smallRadius },
  scanText: { fontFamily: THEME.font.bold, fontSize: 10, marginLeft: 6, letterSpacing: 0.5 },

  // --- SUB-NAVIGATION SCROLL ---
  navScroll: { marginBottom: THEME.spacing.md, overflow: 'visible' },
  navScrollContent: { gap: THEME.spacing.sm, paddingBottom: 4 },
  navWrap: { overflow: 'visible' },
  navPill: { paddingHorizontal: 16, paddingVertical: 10, justifyContent: 'center', alignItems: 'center' },
  navText: { fontFamily: THEME.font.bold, fontSize: 11, opacity: 0.6 },
  navTextActive: { fontFamily: THEME.font.bold, fontSize: 11 },

  // --- SECTION SUB-TITLES ---
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: THEME.spacing.sm, paddingLeft: 2 },
  sectionTitle: { fontFamily: THEME.font.bold, fontSize: 12, letterSpacing: 0.5, opacity: 0.6 },
  sectionLink: { fontFamily: THEME.font.monoBold, fontSize: 10, letterSpacing: 0.2 },
  linkPressed: { opacity: 0.6 },
  filterBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6, borderWidth: 1 },
  filterBtnText: { fontFamily: THEME.font.bold, fontSize: 9, marginLeft: 4, letterSpacing: 0.2 },

  // --- ANIMAL ID RECORD CARD ---
  idCardWrap: { marginBottom: THEME.spacing.md, width: '100%' },
  idTopBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderColor: 'rgba(156, 163, 175, 0.08)', paddingBottom: 10, marginBottom: THEME.spacing.md },
  idSerial: { fontFamily: THEME.font.mono, fontSize: 10, opacity: 0.5 },
  statusTag: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: THEME.border.smallRadius / 2 },
  statusText: { fontFamily: THEME.font.bold, fontSize: 8, letterSpacing: 0.5 },
  
  idMain: { flexDirection: 'row', gap: THEME.spacing.md },
  idPhotoWrap: { width: 84, height: 104, borderRadius: 10, overflow: 'hidden', borderWidth: 1 },
  idPhoto: { width: '100%', height: '100%' },
  
  idData: { flex: 1, justifyContent: 'center' },
  petName: { fontFamily: THEME.font.bold, fontSize: 22, letterSpacing: -0.5 },
  petSpecies: { fontFamily: THEME.font.monoBold, fontSize: 10, marginVertical: 2, letterSpacing: 0.2 },
  
  bioGrid: { flexDirection: 'row', gap: THEME.spacing.md, marginTop: 6 },
  bioItem: { flex: 1 },
  bioLabel: { fontFamily: THEME.font.bold, fontSize: 8, opacity: 0.4, marginBottom: 2, letterSpacing: 0.4 },
  bioValue: { fontFamily: THEME.font.mono, fontSize: 11, opacity: 0.8 },

  // --- ADOPTION RESPONSIVE GRID ---
  adoptGrid: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
  adoptCol: { width: '48.5%' },
  adoptCard: { overflow: 'hidden' },
  adoptImgWrap: { width: '100%', height: 100, borderBottomWidth: 1 },
  adoptImg: { width: '100%', height: '100%', resizeMode: 'cover' },
  urgencyPill: { position: 'absolute', top: 6, left: 6, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  urgencyText: { fontFamily: THEME.font.bold, fontSize: 7, color: PALETTE.white, letterSpacing: 0.5 },
  
  adoptInfo: { padding: THEME.spacing.sm },
  adoptName: { fontFamily: THEME.font.bold, fontSize: 15, letterSpacing: -0.2 },
  adoptBreed: { fontFamily: THEME.font.mono, fontSize: 9, opacity: 0.5, marginTop: 1, marginBottom: 4 },
  traitRow: { flexDirection: 'row', gap: 4, flexWrap: 'wrap', marginTop: 2 },
  traitBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  traitText: { fontFamily: THEME.font.bold, fontSize: 8 },

  // --- ACTION CONTROLS & FAB ---
  fabWrap: { position: 'absolute', bottom: 20, right: 20 + THEME.shadow.offset, width: 54, height: 54 },
  controlPressed: { opacity: 0.72, backgroundColor: 'rgba(156, 163, 175, 0.05)' }
});
