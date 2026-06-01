import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';

export function StatsRow() {
  return (
    <View style={styles.telemetryRow}>
      <View style={styles.colLarge}>
        <BentoCard bg={PALETTE.card} shadowBg={PALETTE.coral} radius={16} style={styles.telemetryBox}>
          <Text style={styles.telLabel}>TOTAL CONTRIBUTIONS</Text>
          <Text style={styles.telValue}>128</Text>
          <View style={styles.trendRow}>
            <Ionicons name="trending-up" size={12} color={PALETTE.green} />
            <Text style={styles.trendText}>+12% THIS WEEK</Text>
          </View>
        </BentoCard>
      </View>
      <View style={styles.colSmall}>
        <BentoCard bg={PALETTE.card} shadowBg={PALETTE.yellow} radius={16} style={styles.telemetryBox}>
          <Text style={styles.telLabel}>CITY RANK</Text>
          <Text style={styles.telValue}>#12</Text>
          <Text style={styles.telSub}>IN YOUR AREA</Text>
        </BentoCard>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  telemetryRow: { flexDirection: 'row', gap: 16 },
  colLarge: { flex: 1.3 },
  colSmall: { flex: 1 },
  telemetryBox: { padding: 16, minHeight: 90, justifyContent: 'center' },
  telLabel: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: PALETTE.gray,
    letterSpacing: 1,
    marginBottom: 8,
  },
  telValue: {
    fontFamily: THEME.font.bold,
    fontSize: 28,
    color: PALETTE.ink,
    lineHeight: 32,
  },
  telSub: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray, marginTop: 4 },
  trendRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  trendText: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.green, marginLeft: 6 },
});
