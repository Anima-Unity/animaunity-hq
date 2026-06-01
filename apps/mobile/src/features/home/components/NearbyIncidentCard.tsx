import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';

export function NearbyIncidentCard() {
  return (
    <View style={styles.container}>
      {/* Header Seksi */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>NEARBY_INCIDENT</Text>
        <Text style={styles.sectionLink}>[ MONITOR ]</Text>
      </View>

      {/* Hero Card diubah menjadi Light Theme (bg: PALETTE.card) */}
      <BentoCard
        bg={PALETTE.card}
        shadowBg={PALETTE.teal}
        radius={24}
        onPress={() => console.log('Monitor Active Incident')}
        style={styles.heroCard}
      >
        {/* Header Bar internal kartu */}
        <View style={styles.heroHeader}>
          <View style={styles.liveTag}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>IN_PROGRESS</Text>
          </View>
          <Text style={styles.timerText}>T-MINUS 00:12:45</Text>
        </View>

        {/* Konten Utama */}
        <View style={styles.heroBody}>
          {/* Kontainer Gambar Kamera Pemantau */}
          <View style={styles.heroImgContainer}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
              }}
              style={styles.heroImg}
            />
            <View style={styles.camLabel}>
              <Text style={styles.camText}>CAM_04</Text>
            </View>
          </View>

          {/* Informasi Detail Insiden */}
          <View style={styles.heroInfo}>
            <View>
              <Text style={styles.incidentId}>#INC-9902</Text>
              <Text style={styles.incidentTitle}>CAT_TRAPPED</Text>
              
              <View style={styles.locRow}>
                <Ionicons name="location-sharp" size={12} color={PALETTE.ink} />
                <Text style={styles.locText}>BEKASI BARAT · 2.4KM</Text>
              </View>
            </View>

            {/* Indikator Progress Penyelamatan */}
            <View style={styles.progressSection}>
              <View style={styles.progressHeader}>
                <Text style={styles.progressLabel}>RESCUE PROGRESS</Text>
                <Text style={styles.progressPct}>65%</Text>
              </View>
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: '65%' }]} />
              </View>
            </View>
          </View>
        </View>
      </BentoCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 20 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontFamily: THEME.font.monoBold,
    fontSize: 12,
    color: PALETTE.ink,
    letterSpacing: 1,
  },
  sectionLink: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 11, 
    color: PALETTE.coral,
    letterSpacing: 0.5 
  },
  heroCard: { 
    padding: 16,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    borderBottomWidth: 1.5,
    borderBottomColor: PALETTE.ink, // Garis pembatas brutal menggunakan warna gelap utama
    paddingBottom: 10,
  },
  liveTag: { flexDirection: 'row', alignItems: 'center' },
  liveDot: {
    width: 8, 
    height: 8, 
    borderRadius: 4,
    backgroundColor: PALETTE.coral, 
    marginRight: 6,
  },
  liveText: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 11, 
    color: PALETTE.ink, 
    letterSpacing: 0.5 
  },
  timerText: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 11, 
    color: PALETTE.ink,
    backgroundColor: PALETTE.yellow, // Highlight kuning kontras tinggi untuk timer
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  heroBody: { flexDirection: 'row', alignItems: 'stretch' },
  heroImgContainer: {
    width: 100, 
    height: 100, 
    borderRadius: 12,
    overflow: 'hidden', 
    borderWidth: 2,
    borderColor: PALETTE.ink, 
    marginRight: 14,
    position: 'relative',
  },
  heroImg: { width: '100%', height: '100%' },
  camLabel: {
    position: 'absolute', 
    bottom: 0, 
    left: 0, 
    right: 0,
    backgroundColor: PALETTE.ink, 
    paddingVertical: 3, 
    alignItems: 'center',
  },
  camText: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 8, 
    color: '#FFFFFF', 
    letterSpacing: 1 
  },
  heroInfo: { flex: 1, justifyContent: 'space-between' },
  incidentId: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 10, 
    color: PALETTE.gray, 
    marginBottom: 2 
  },
  incidentTitle: {
    fontFamily: THEME.font.bold, 
    fontSize: 18,
    color: PALETTE.ink, 
    textTransform: 'uppercase', 
    lineHeight: 20,
  },
  locRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginTop: 4, 
    marginBottom: 8 
  },
  locText: {
    fontFamily: THEME.font.monoBold, 
    fontSize: 10,
    color: PALETTE.ink, 
    marginLeft: 4, 
    letterSpacing: 0.2,
  },
  progressSection: { width: '100%' },
  progressHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: 4 
  },
  progressLabel: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 9, 
    color: PALETTE.gray, 
    letterSpacing: 0.5 
  },
  progressPct: { 
    fontFamily: THEME.font.monoBold, 
    fontSize: 10, 
    color: PALETTE.ink 
  },
  progressTrack: { 
    height: 8, 
    backgroundColor: PALETTE.paper, // Track bar menggunakan warna dasar kertas terang
    borderRadius: 4, 
    borderWidth: 1.5,
    borderColor: PALETTE.ink,
    overflow: 'hidden' 
  },
  progressFill: { 
    height: '100%', 
    backgroundColor: PALETTE.teal // Progress menggunakan warna teal kontras
  },
});
