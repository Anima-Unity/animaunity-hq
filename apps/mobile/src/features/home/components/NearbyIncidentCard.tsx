import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';

export function NearbyIncidentCard() {
  return (
    <>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>NEARBY INCIDENT</Text>
        <Text style={styles.sectionLink}>[ Monitor ]</Text>
      </View>

      <BentoCard
        bg={PALETTE.ink}
        shadowBg={PALETTE.teal}
        radius={24}
        onPress={() => console.log('Monitor Active Incident')}
        style={styles.heroCard}
      >
        {/* Header row */}
        <View style={styles.heroHeader}>
          <View style={styles.liveTag}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>IN PROGRESS</Text>
          </View>
          <Text style={styles.timerText}>T-MINUS 00:12:45</Text>
        </View>

        {/* Body */}
        <View style={styles.heroBody}>
          <View style={styles.heroImgContainer}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
              }}
              style={styles.heroImg}
            />
            <View style={styles.camLabel}>
              <Text style={styles.camText}>CAM 04</Text>
            </View>
          </View>

          <View style={styles.heroInfo}>
            <Text style={styles.incidentId}>#INC-9902</Text>
            <Text style={styles.incidentTitle}>CAT TRAPPED</Text>
            <View style={styles.locRow}>
              <Ionicons name="location-sharp" size={12} color={PALETTE.teal} />
              <Text style={styles.locText}>BEKASI BARAT · 2.4KM</Text>
            </View>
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
    </>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontFamily: THEME.font.monoBold,
    fontSize: 12,
    color: PALETTE.ink,
    letterSpacing: 1,
  },
  sectionLink: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.teal },
  heroCard: { padding: 20 },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#FFFFFF33',
    paddingBottom: 12,
  },
  liveTag: { flexDirection: 'row', alignItems: 'center' },
  liveDot: {
    width: 8, height: 8, borderRadius: 4,
    backgroundColor: PALETTE.coral, marginRight: 8,
  },
  liveText: { fontFamily: THEME.font.monoBold, fontSize: 10, color: '#FFFFFF', letterSpacing: 1 },
  timerText: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.yellow },
  heroBody: { flexDirection: 'row' },
  heroImgContainer: {
    width: 96, height: 96, borderRadius: 12,
    overflow: 'hidden', borderWidth: 1,
    borderColor: '#FFFFFF44', marginRight: 16,
  },
  heroImg: { width: '100%', height: '100%' },
  camLabel: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: 'rgba(0,0,0,0.7)', paddingVertical: 4, alignItems: 'center',
  },
  camText: { fontFamily: THEME.font.monoBold, fontSize: 8, color: '#FFFFFF', letterSpacing: 1 },
  heroInfo: { flex: 1, justifyContent: 'space-between' },
  incidentId: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, marginBottom: 4 },
  incidentTitle: {
    fontFamily: THEME.font.bold, fontSize: 18,
    color: '#FFFFFF', textTransform: 'uppercase', lineHeight: 22,
  },
  locRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 8 },
  locText: {
    fontFamily: THEME.font.monoBold, fontSize: 9,
    color: PALETTE.teal, marginLeft: 6, letterSpacing: 0.5,
  },
  progressSection: { width: '100%', marginTop: 'auto' },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  progressLabel: { fontFamily: THEME.font.monoBold, fontSize: 8, color: '#FFFFFF88', letterSpacing: 0.5 },
  progressPct: { fontFamily: THEME.font.monoBold, fontSize: 8, color: PALETTE.coral },
  progressTrack: { height: 6, backgroundColor: '#FFFFFF22', borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: PALETTE.coral },
});
