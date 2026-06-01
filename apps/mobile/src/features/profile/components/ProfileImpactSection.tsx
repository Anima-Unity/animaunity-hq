import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BentoCard } from '@/components/ui';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';

export function ProfileImpactSection() {
  return (
    <>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>MY IMPACT</Text>
        <Text style={styles.sectionLink}>[ See All ]</Text>
      </View>

      <View style={styles.okrGrid}>
        <View style={styles.okrCol}>
          <BentoCard bg={PALETTE.card} shadowBg={PALETTE.coral} radius={16} style={styles.okrCard}>
            <Text style={styles.okrValue}>0</Text>
            <Text style={styles.okrLabel}>RESCUES</Text>
          </BentoCard>
        </View>
        <View style={styles.okrCol}>
          <BentoCard bg={PALETTE.card} shadowBg={PALETTE.green} radius={16} style={styles.okrCard}>
            <Text style={styles.okrValue}>0</Text>
            <Text style={styles.okrLabel}>ADOPTIONS</Text>
          </BentoCard>
        </View>
        <View style={styles.okrCol}>
          <BentoCard bg={PALETTE.card} shadowBg={PALETTE.yellow} radius={16} style={styles.okrCard}>
            <Text style={styles.okrValue}>0</Text>
            <Text style={styles.okrLabel}>DONATED</Text>
          </BentoCard>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 8,
  },
  sectionTitle: {
    fontFamily: THEME.font.monoBold,
    fontSize: 11,
    color: PALETTE.ink,
    letterSpacing: 1,
  },
  sectionLink: {
    fontFamily: THEME.font.monoBold,
    fontSize: 10,
    color: PALETTE.teal,
  },
  okrGrid: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
  },
  okrCol: {
    flex: 1,
  },
  okrCard: {
    padding: 16,
    alignItems: 'center',
  },
  okrValue: {
    fontFamily: THEME.font.bold,
    fontSize: 28,
    color: PALETTE.ink,
    letterSpacing: -1,
  },
  okrLabel: {
    fontFamily: THEME.font.monoBold,
    fontSize: 9,
    color: PALETTE.gray,
    letterSpacing: 1,
    marginTop: 4,
  },
});