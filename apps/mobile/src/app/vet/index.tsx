import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// IMPORT THEME ENGINE
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';

interface Doctor {
  id: string;
  license_number: string;
  specialization?: string;
  status: 'pending' | 'approved' | 'rejected';
  practice_address?: string;
}

export default function VetScreen() {
  const router = useRouter();

  const DOCTORS: Doctor[] = [
    {
      id: 'uuid-doc-1',
      license_number: 'STR-990-221',
      specialization: 'VETERINARY_SURGEON',
      status: 'approved',
      practice_address: 'Bekasi Cyber Park, Wing A'
    },
    {
      id: 'uuid-doc-2',
      license_number: 'STR-754-119',
      specialization: 'FELINE_SPECIALIST',
      status: 'approved',
      practice_address: 'Grand Galaxy City, Blok RGB No. 12'
    },
    {
      id: 'uuid-doc-3',
      license_number: 'STR-332-901',
      specialization: 'ANIMAL_BEHAVIORIST',
      status: 'approved',
      practice_address: 'Summarecon Bekasi, Emerald Commercial'
    },
    {
      id: 'uuid-doc-4',
      license_number: 'STR-104-556',
      specialization: 'AVIAN_EXOTIC_EXPERT',
      status: 'approved',
      practice_address: 'Harapan Indah, Boulevard Raya No. 5'
    },
    {
      id: 'uuid-doc-5',
      license_number: 'STR-889-412',
      specialization: 'CANINE_PATHOLOGIST',
      status: 'approved',
      practice_address: 'Kemang Pratama 2, Alun-Alun Utara'
    }
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      
      {/* ================= HEADER: LEFT HUD ALIGNED ================= */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} activeOpacity={0.7}>
          <Ionicons name="arrow-back" size={24} color={PALETTE.ink} />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.sysTag}>MOD_02 // MEDICAL_CORPS</Text>
          <Text style={styles.headerTitle}>VET_DIRECTORY</Text>
        </View>
      </View>

      {/* ================= SCROLLABLE DIRECTORY ================= */}
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent}
      >
        {DOCTORS.map((doc) => (
          /* Pembungkus luar statis untuk menampung ruang bayangan tanpa mengganggu komponen internal */
          <View key={doc.id} style={styles.cardWrapper}>
            <BentoCard 
              bg={PALETTE.card} 
              shadowBg={PALETTE.purple} 
              radius={32} 
              style={styles.docCard}
            >
              {/* Top HUD Area */}
              <View style={styles.docTop}>
                <View style={styles.iconBox}>
                  <Ionicons name="star" size={20} color={PALETTE.purple} />
                </View>
                
                <View style={styles.docHeaderInfo}>
                  <Text style={styles.specText}>{doc.specialization || 'GENERAL_PRACTITIONER'}</Text>
                  <Text style={styles.licenseText}>LICENSE: {doc.license_number}</Text>
                </View>
                
                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>VERIFIED</Text>
                </View>
              </View>
              
              <View style={styles.divider} />
              
              {/* Geo Location Parameter */}
              <View style={styles.locRow}>
                <Ionicons name="location-outline" size={14} color={PALETTE.gray} style={styles.locIcon} />
                <Text style={styles.locText}>{doc.practice_address || 'LOCATION_UNKNOWN'}</Text>
              </View>

              {/* Button diisolasi di dalam padding internal BentoCard */}
              <TouchableOpacity style={styles.bookBtn} onPress={() => console.log('Book Doc:', doc.id)} activeOpacity={0.8}>
                <Text style={styles.bookText}>INITIATE_APPOINTMENT</Text>
              </TouchableOpacity>
              
            </BentoCard>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  scrollContent: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 60 },
  
  // --- HEADER ARCHITECTURE ---
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 16 },
  backBtn: { padding: 8, marginRight: 8, marginLeft: -8, borderWidth: 2, borderColor: PALETTE.ink, borderRadius: 12, backgroundColor: PALETTE.card },
  headerTitleWrap: { flex: 1, marginLeft: 4 },
  sysTag: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.purple, letterSpacing: 1, marginBottom: 2 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 22, color: PALETTE.ink, textTransform: 'uppercase' },

  // --- NEW: CARD OUTER BOUNDS BUFFER ---
  // Berfungsi mengunci batas maksimal luapan dimensi kartu beserta bayangannya
  cardWrapper: {
    marginBottom: 28,
    overflow: 'visible', // Mengizinkan bayangan bento card keluar tanpa memotong layout
  },

  // --- DOCTOR CARD COMPONENT ---
  docCard: { 
    paddingHorizontal: 20, 
    paddingTop: 24, 
    paddingBottom: 24,
    overflow: 'hidden' // Mengunci elemen internal (tombol/teks) agar tidak meluber keluar menyentuh shadow kartu lain
  },
  docTop: { flexDirection: 'row', alignItems: 'center' },
  iconBox: { width: 44, height: 44, borderRadius: 12, borderWidth: 2, borderColor: PALETTE.ink, justifyContent: 'center', alignItems: 'center', backgroundColor: PALETTE.card },
  docHeaderInfo: { flex: 1, marginLeft: 14 },
  specText: { fontFamily: THEME.font.bold, fontSize: 15, color: PALETTE.ink, letterSpacing: 0.2 },
  licenseText: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.gray, marginTop: 4, letterSpacing: 0.5 },
  
  statusBadge: { borderWidth: 1, borderColor: PALETTE.teal, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, backgroundColor: PALETTE.teal + '10' },
  statusText: { fontFamily: THEME.font.monoBold, fontSize: 7, color: PALETTE.teal, letterSpacing: 0.5 },
  
  divider: { height: 1, backgroundColor: PALETTE.ink + '15', marginVertical: 20 },
  
  locRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, paddingLeft: 2 },
  locIcon: { marginRight: 8, opacity: 0.6 },
  locText: { fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.gray, letterSpacing: 0.2 },
  
  bookBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    height: 48,
    borderWidth: 2,
    borderColor: PALETTE.ink,
    borderRadius: 14,
    backgroundColor: PALETTE.card
  },
  bookText: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, letterSpacing: 1 }
});
