import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard, BrutalistInput, BrutalistModal } from '@/components/ui';

// TS Interface sesuai public.doctor_profiles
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
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={12} onPress={() => router.back()} style={styles.iconCard}>
          <Ionicons name="arrow-back" size={20} color={PALETTE.ink} />
        </BentoCard>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.sysTag}>MOD_02 // MEDICAL_CORPS</Text>
          <Text style={styles.headerTitle}>VET_DIRECTORY</Text>
        </View>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {DOCTORS.map((doc) => (
          <BentoCard key={doc.id} bg={PALETTE.card} shadowBg={PALETTE.purple} radius={20} style={styles.docCard}>
            <View style={styles.docTop}>
              <View style={styles.iconBox}><Ionicons name="medical" size={20} color={PALETTE.purple} /></View>
              <View style={styles.docHeaderInfo}>
                <Text style={styles.specText}>{doc.specialization || 'GENERAL_PRACTITIONER'}</Text>
                <Text style={styles.licenseText}>LICENSE: {doc.license_number}</Text>
              </View>
              <View style={[styles.statusBadge, { borderColor: PALETTE.green }]}><Text style={styles.statusText}>VERIFIED</Text></View>
            </View>
            
            <View style={styles.divider} />
            
            <View style={styles.locRow}>
              <Ionicons name="location-outline" size={12} color={PALETTE.gray} />
              <Text style={styles.locText}>{doc.practice_address || 'LOCATION_UNKNOWN'}</Text>
            </View>

            <BentoCard bg={PALETTE.card} shadowBg={PALETTE.ink} radius={12} style={styles.bookBtn}>
              <Text style={styles.bookText}>INITIATE_APPOINTMENT</Text>
            </BentoCard>
          </BentoCard>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  scrollContent: { padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  iconCard: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center' },
  headerTitleWrap: { flex: 1, alignItems: 'center' },
  sysTag: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.purple, letterSpacing: 1 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 18, color: PALETTE.ink },
  docCard: { padding: 16, marginBottom: 16 },
  docTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  iconBox: { width: 40, height: 40, borderRadius: 10, borderWidth: 1, borderColor: PALETTE.ink, justifyContent: 'center', alignItems: 'center' },
  docHeaderInfo: { flex: 1, marginLeft: 12 },
  specText: { fontFamily: THEME.font.bold, fontSize: 14, color: PALETTE.ink },
  licenseText: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.gray, marginTop: 2 },
  statusBadge: { borderWidth: 1, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  statusText: { fontFamily: THEME.font.monoBold, fontSize: 7, color: PALETTE.green },
  divider: { height: 1, backgroundColor: PALETTE.ink, opacity: 0.1, marginBottom: 12 },
  locRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  locText: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, marginLeft: 6 },
  bookBtn: { padding: 12, alignItems: 'center' },
  bookText: { fontFamily: THEME.font.bold, fontSize: 10, color: PALETTE.ink }
});
