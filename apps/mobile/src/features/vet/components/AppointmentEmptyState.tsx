import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';

interface AppointmentEmptyStateProps {
  colors: any;
}

export default function AppointmentEmptyState({ colors }: AppointmentEmptyStateProps) {
  return (
    <View style={[styles.container, { backgroundColor: colors.subtleBgPrimary }]}>
      <Ionicons name="calendar-outline" size={32} color={colors.primaryTint} />
      <Text style={[styles.title, { color: colors.text }]}>Belum Ada Jadwal</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Tidak ada antrean atau jadwal reservasi mendatang.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
  },
  title: {
    fontFamily: THEME.font.bold,
    fontSize: 16,
    marginTop: 12,
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: THEME.font.regular,
    fontSize: 13,
    textAlign: 'center',
  },
});
