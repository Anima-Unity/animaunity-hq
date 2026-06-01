import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';

export function AreaScanner() {
  return (
    <>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>AREA SCANNER</Text>
      </View>

      <BentoCard
        bg={PALETTE.card}
        shadowBg={PALETTE.ink}
        radius={24}
        onPress={() => console.log('Open Full Radar')}
        style={styles.radarCard}
      >
        <View style={styles.radarHUD}>
          <View style={styles.radarCircle}>
            <View style={[styles.radarCircle, { width: '60%', height: '60%' }]}>
              <View style={styles.radarCenter} />
              <View style={[styles.ping, { top: 4, left: 16, backgroundColor: PALETTE.coral }]} />
              <View style={[styles.ping, { bottom: 12, right: 4, backgroundColor: PALETTE.yellow }]} />
            </View>
          </View>
          <View style={styles.radarTerminal}>
            <Text style={styles.termText}>2 incidents detected nearby</Text>
            <Text style={styles.termSub}>Scanning within 5.0km radius...</Text>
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
  radarCard: { height: 160, padding: 0, overflow: 'hidden' },
  radarHUD: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24 },
  radarCircle: {
    width: 110, height: 110, borderRadius: 55,
    borderWidth: 1, borderColor: PALETTE.ink + '33',
    borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center',
  },
  radarCenter: { width: 8, height: 8, borderRadius: 4, backgroundColor: PALETTE.ink },
  ping: {
    position: 'absolute', width: 10, height: 10,
    borderRadius: 5, borderWidth: 1.5, borderColor: PALETTE.ink,
  },
  radarTerminal: { marginLeft: 24, flex: 1, justifyContent: 'center' },
  termText: { fontFamily: THEME.font.bold, fontSize: 13, color: PALETTE.ink, marginBottom: 6 },
  termSub: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, lineHeight: 14 },
});
