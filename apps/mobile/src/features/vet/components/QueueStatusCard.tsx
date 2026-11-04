import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';
import { useNotificationStore } from '@/store/useNotificationStore';
import * as Notifications from 'expo-notifications';

export interface QueueStatusCardProps {
  appointment: any;
  colors: any;
}

export default function QueueStatusCard({ appointment, colors }: QueueStatusCardProps) {
  const addNotification = useNotificationStore((state) => state.addNotification);
  const previousStatus = useRef(appointment.status);

  useEffect(() => {
    // Deteksi transisi state PENDING ke CONFIRMED
    if (previousStatus.current === 'PENDING' && appointment.status === 'CONFIRMED') {
      const triggerNotif = async () => {
        // Trigger Push Notification Lokal
        await Notifications.scheduleNotificationAsync({
          content: {
            title: 'Reservasi Dikonfirmasi! 🐾',
            body: `Jadwal Anda dengan drh. ${appointment.doctorName || 'Dokter'} telah dikonfirmasi.`,
            data: { appointmentId: appointment.id },
          },
          trigger: null,
        });
        
        // Simpan ke Notification Store (ADR-033 Compliance)
        addNotification({
          id: `apt-${appointment.id}-${Date.now()}`,
          icon: 'calendar',
          themeKey: 'success',
          title: 'Reservasi Dikonfirmasi',
          body: `Jadwal Anda dengan drh. ${appointment.doctorName || 'Dokter'} telah dikonfirmasi oleh klinik.`,
          time: 'Baru saja',
          rawDate: new Date().toISOString(),
          unread: true,
          type: 'APPOINTMENT_CONFIRMED',
          appointmentId: appointment.id,
        });
      };
      
      triggerNotif();
    }
    previousStatus.current = appointment.status;
  }, [appointment.status, appointment.doctorName, appointment.id, addNotification]);

  const isConfirmed = appointment.status === 'CONFIRMED';
  
  return (
    <View style={[styles.card, { backgroundColor: colors.cardBg, borderColor: colors.border }]}>
      <View style={styles.header}>
        <Ionicons 
          name={isConfirmed ? "checkmark-circle" : "time"} 
          size={20} 
          color={isConfirmed ? colors.success : colors.warning} 
        />
        <Text style={[styles.title, { color: colors.text }]}>
          {isConfirmed ? 'Reservasi Dikonfirmasi' : 'Menunggu Konfirmasi'}
        </Text>
      </View>
      <Text style={[styles.desc, { color: colors.textSecondary }]}>
        {appointment.clinicName || 'Klinik Hewan'} - drh. {appointment.doctorName || 'Dokter'}
      </Text>
      <Text style={[styles.time, { color: colors.primaryTint }]}>
        {new Intl.DateTimeFormat('id-ID', {
          dateStyle: 'full',
          timeStyle: 'short',
        }).format(new Date(appointment.appointmentDate))}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  title: {
    fontFamily: THEME.font.bold,
    fontSize: 15,
  },
  desc: {
    fontFamily: THEME.font.medium,
    fontSize: 14,
    marginBottom: 8,
  },
  time: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
  },
});
