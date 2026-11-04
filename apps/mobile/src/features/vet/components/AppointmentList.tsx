import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { THEME } from '@/constants/Theme';
import { vetApi } from '@/features/vet/services/vetApi';
import QueueStatusCard from './QueueStatusCard';
import AppointmentEmptyState from './AppointmentEmptyState';

interface AppointmentListProps {
  colors: any;
}

export default function AppointmentList({ colors }: AppointmentListProps) {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = useCallback(async () => {
    try {
      setLoading(true);
      const data = await vetApi.getMyAppointments();
      
      // Ambil yang akan datang (PENDING / CONFIRMED)
      const valid = data.filter(
        (apt) =>
          (apt.status === 'PENDING' || apt.status === 'CONFIRMED') &&
          new Date(apt.appointmentDate).getTime() >= new Date().getTime()
      );
      
      // Urutkan kronologis
      valid.sort((a, b) => new Date(a.appointmentDate).getTime() - new Date(b.appointmentDate).getTime());
      setAppointments(valid);
    } catch (error) {
      console.error('Failed to fetch appointments:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="small" color={colors.primaryTint} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Jadwal & Antrean Klinik</Text>
      </View>
      {appointments.length === 0 ? (
        <AppointmentEmptyState colors={colors} />
      ) : (
        appointments.map((apt) => (
          <QueueStatusCard key={apt.id} appointment={apt} colors={colors} />
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: THEME.container.padding,
    marginTop: 20,
    marginBottom: 10,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 16,
    letterSpacing: -0.3,
  },
  loaderContainer: {
    paddingVertical: 30,
    alignItems: 'center',
  },
});
