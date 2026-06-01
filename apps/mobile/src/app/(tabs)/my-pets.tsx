import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// IMPORT THEME ENGINE
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, BrutalistModal } from '@/components/ui';

const { width } = Dimensions.get('window');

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
  const router = useRouter();

  // Mock Data
  const MY_ENTITIES: PetEntity[] = [
    {
      id: 'uuid-1',
      name: 'LUNA',
      species: 'FELINE',
      breed: 'DOMESTIC_SHORT',
      status: 'owned',
      gender: 'female',
      microchip_id: 'MC-882-901-X',
      date_of_birth: '2023.01.15'
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      
      {/* ================= HEADER: PET_REGISTRY ================= */}
      <View style={styles.header}>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.sysTag}>PET_REGISTRY // ACTIVE</Text>
          <Text style={styles.headerTitle}>ANIMAL_DB</Text>
        </View>
        <BentoCard bg={PALETTE.card} shadowBg={PALETTE.purple} radius={12} onPress={() => console.log('Scan')} style={styles.scanBtn}>
          <Ionicons name="barcode-outline" size={16} color={PALETTE.ink} />
          <Text style={styles.scanText}>SCAN_CHIP</Text>
        </BentoCard>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* ================= CATEGORY NAV ================= */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.navScroll}>
          <View style={styles.navWrap}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.yellow} radius={16} style={styles.navPillActive}>
              <Text style={styles.navTextActive}>[ MY_PETS ]</Text>
            </BentoCard>
          </View>
          <View style={styles.navWrap}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.teal} radius={16} style={styles.navPill}>
              <Text style={styles.navText}>ADOPTION_HUB</Text>
            </BentoCard>
          </View>
          <View style={styles.navWrap}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.coral} radius={16} style={styles.navPill}>
              <Text style={styles.navText}>HEALTH_LOGS</Text>
            </BentoCard>
          </View>
        </ScrollView>

        {/* ================= REGISTERED_PETS (ID CARD) ================= */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>REGISTERED_PETS</Text>
          <Text style={styles.sectionLink}>[ VIEW_ALL ]</Text>
        </View>

        {MY_ENTITIES.map((pet) => (
          <View key={pet.id} style={styles.idCardWrap}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.teal} radius={24} style={styles.idCard}>
              
              {/* Card Top HUD */}
              <View style={styles.idTopBar}>
                <Text style={styles.idSerial}>CHIP_ID: {pet.microchip_id || 'NOT_FOUND'}</Text>
                <View style={[styles.statusTag, { borderColor: PALETTE.green }]}>
                  <Text style={[styles.statusText, { color: PALETTE.green }]}>{pet.status.toUpperCase()}</Text>
                </View>
              </View>

              <View style={styles.idMain}>
                <View style={styles.idPhotoWrap}>
                  {/* Fixed URL image parameter to ensure image loads properly */}
                  <Image source={{ uri: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&q=80' }} style={styles.idPhoto} />
                  <View style={styles.photoOverlay}>
                    <Text style={styles.overlayText}>AVATAR_01</Text>
                  </View>
                </View>

                <View style={styles.idData}>
                  <Text style={styles.petName}>{pet.name}</Text>
                  <Text style={styles.petSpecies}>{pet.species} // {pet.breed}</Text>
                  
                  <View style={styles.bioGrid}>
                    <View style={styles.bioItem}>
                      <Text style={styles.bioLabel}>GENDER</Text>
                      <Text style={styles.bioValue}>{pet.gender.toUpperCase()}</Text>
                    </View>
                    <View style={styles.bioItem}>
                      <Text style={styles.bioLabel}>BORN</Text>
                      <Text style={styles.bioValue}>{pet.date_of_birth || 'N/A'}</Text>
                    </View>
                  </View>

                  {/* HUD Barcode Aksen */}
                  <View style={styles.barcodeWrap}>
                     <View style={styles.barcodeLine} /><View style={[styles.barcodeLine, {width: 4}]} /><View style={styles.barcodeLine} /><View style={[styles.barcodeLine, {width: 2}]} /><View style={[styles.barcodeLine, {width: 6}]} />
                  </View>
                </View>
              </View>
            </BentoCard>
          </View>
        ))}

        {/* ================= ADOPTION_BOARD ================= */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>ADOPTION_BOARD</Text>
          <TouchableOpacity style={styles.filterBtn}>
            <Ionicons name="filter" size={12} color={PALETTE.ink} />
            <Text style={styles.filterBtnText}>FILTERS</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.adoptGrid}>
          {/* Mock Adoption List */}
          <View style={styles.adoptCol}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.coral} radius={16} style={styles.adoptCard}>
              <View style={styles.adoptImgWrap}>
                <Image source={{ uri: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=400&q=80' }} style={styles.adoptImg} />
                <View style={styles.urgencyPill}>
                  <Text style={styles.urgencyText}>URGENT_ADOPT</Text>
                </View>
              </View>
              <View style={styles.adoptInfo}>
                <Text style={styles.adoptName}>MILO</Text>
                <Text style={styles.adoptBreed}>STRAY_CAT // M</Text>
                <View style={styles.traitRow}>
                  <View style={styles.traitBadge}><Text style={styles.traitText}>4_MOS</Text></View>
                  <View style={styles.traitBadge}><Text style={styles.traitText}>RESCUED</Text></View>
                </View>
              </View>
            </BentoCard>
          </View>

          <View style={styles.adoptCol}>
            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.yellow} radius={16} style={styles.adoptCard}>
              <View style={styles.adoptImgWrap}>
                {/* Fixed blank image render bug on Unsplash */}
                <Image source={{ uri: 'https://images.unsplash.com/photo-1537151608804-ea2f1ea14a15?w=400&q=80' }} style={styles.adoptImg} />
              </View>
              <View style={styles.adoptInfo}>
                <Text style={styles.adoptName}>ROCKY</Text>
                <Text style={styles.adoptBreed}>MIXED_BREED // M</Text>
                <View style={styles.traitRow}>
                  <View style={styles.traitBadge}><Text style={styles.traitText}>2_YRS</Text></View>
                </View>
              </View>
            </BentoCard>
          </View>
        </View>

      </ScrollView>

      {/* ================= FAB ADD PET ================= */}
      <View style={styles.fabWrap}>
         <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={24} onPress={() => console.log('Register Pet')} style={styles.fab}>
           <Ionicons name="add" size={32} color={PALETTE.ink} />
         </BentoCard>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  scrollContent: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 140 },

  // --- HEADER (FIXED PADDING) ---
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12 },
  headerTitleWrap: { flex: 1 },
  sysTag: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.purple, letterSpacing: 1.5 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 24, color: PALETTE.ink, letterSpacing: -0.5 },
  scanBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8 },
  scanText: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, marginLeft: 6, letterSpacing: 1 },

  // --- NAV ---
  navScroll: { marginBottom: 24 },
  navWrap: { marginRight: 12, paddingBottom: 8 },
  navPill: { paddingHorizontal: 16, paddingVertical: 10 },
  navPillActive: { paddingHorizontal: 16, paddingVertical: 10, borderWidth: 1.5, borderColor: PALETTE.ink },
  navText: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.gray, letterSpacing: 0.5 },
  navTextActive: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, letterSpacing: 0.5 },

  // --- SECTION ---
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.ink, letterSpacing: 1 },
  sectionLink: { fontFamily: THEME.font.monoBold, color: PALETTE.teal, fontSize: 9 },
  filterBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: PALETTE.card, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, borderWidth: 1, borderColor: PALETTE.ink },
  filterBtnText: { fontFamily: THEME.font.monoBold, color: PALETTE.ink, fontSize: 8, marginLeft: 4 },

  // --- ID CARD (LIGHT CYBERPUNK) ---
  idCardWrap: { marginBottom: 24 },
  idCard: { padding: 20 },
  idTopBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderColor: PALETTE.paper, paddingBottom: 10, marginBottom: 16 },
  idSerial: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, letterSpacing: 1 },
  statusTag: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, borderWidth: 1 },
  statusText: { fontFamily: THEME.font.monoBold, fontSize: 8, letterSpacing: 1 },
  
  idMain: { flexDirection: 'row', gap: 16 },
  idPhotoWrap: { width: 90, height: 110, borderRadius: 12, borderWidth: 1.5, borderColor: PALETTE.ink, overflow: 'hidden' },
  idPhoto: { width: '100%', height: '100%' },
  photoOverlay: { position: 'absolute', bottom: 0, width: '100%', backgroundColor: 'rgba(0,0,0,0.6)', paddingVertical: 2, alignItems: 'center' },
  overlayText: { color: '#FFFFFF', fontSize: 6, fontFamily: THEME.font.monoBold, letterSpacing: 1 },
  
  idData: { flex: 1 },
  petName: { fontFamily: THEME.font.bold, fontSize: 24, color: PALETTE.ink, textTransform: 'uppercase' },
  petSpecies: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.teal, marginVertical: 4, letterSpacing: 0.5 },
  
  bioGrid: { flexDirection: 'row', gap: 12, marginTop: 8 },
  bioItem: { flex: 1 },
  bioLabel: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.gray, marginBottom: 2 },
  bioValue: { fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.ink },
  
  barcodeWrap: { flexDirection: 'row', height: 14, alignItems: 'center', gap: 2, opacity: 0.3, marginTop: 12 },
  barcodeLine: { width: 2, height: '100%', backgroundColor: PALETTE.ink },

  // --- ADOPTION GRID ---
  adoptGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  adoptCol: { width: '48%', marginBottom: 16 },
  adoptCard: { padding: 0, overflow: 'hidden' },
  adoptImgWrap: { width: '100%', height: 110, borderBottomWidth: 1, borderColor: PALETTE.ink },
  adoptImg: { width: '100%', height: '100%' },
  urgencyPill: { position: 'absolute', top: 8, left: 8, backgroundColor: PALETTE.coral, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, borderWidth: 1, borderColor: PALETTE.ink },
  urgencyText: { fontFamily: THEME.font.monoBold, fontSize: 7, color: '#FFFFFF', letterSpacing: 0.5 },
  
  adoptInfo: { padding: 12 },
  adoptName: { fontFamily: THEME.font.bold, fontSize: 14, color: PALETTE.ink, textTransform: 'uppercase' },
  adoptBreed: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.gray, marginVertical: 4 },
  traitRow: { flexDirection: 'row', gap: 4, marginTop: 4 },
  traitBadge: { backgroundColor: PALETTE.paper, borderWidth: 1, borderColor: PALETTE.ink, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  traitText: { fontFamily: THEME.font.monoBold, fontSize: 7, color: PALETTE.ink },

  // --- FAB ---
  fabWrap: { position: 'absolute', bottom: 20, right: 20, width: 60, height: 60 },
  fab: { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center', borderRadius: 20 }
});
