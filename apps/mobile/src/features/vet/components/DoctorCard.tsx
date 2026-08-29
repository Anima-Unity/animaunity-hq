import React from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { DoctorProfile } from '../types';

interface DoctorCardProps {
  doctor: DoctorProfile;
  onBook: (doctor: DoctorProfile) => void;
}

export function DoctorCard({ doctor, onBook }: DoctorCardProps) {
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const primaryTint = useThemeColor({}, 'tint');
  const successColor = useThemeColor({}, 'success');
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgInfo = useThemeColor({}, 'subtleBgInfo');
  const infoColor = useThemeColor({}, 'info');
  const appBackground = useThemeColor({}, 'background');

  const initials = doctor.name
    .replace('Dr. ', '')
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <View style={[styles.card, { backgroundColor: cardBg, borderColor: borderDefault }]}>
      {/* ── Top Doctor Identity ── */}
      <View style={styles.topRow}>
        <View style={[styles.avatarBox, { backgroundColor: subtleBgPrimary, borderColor: `${primaryTint}20` }]}>
          <Text style={[styles.avatarText, { color: primaryTint }]}>{initials}</Text>
          {doctor.isOpenNow && (
            <View style={[styles.onlineDot, { backgroundColor: successColor, borderColor: cardBg }]} />
          )}
        </View>

        <View style={styles.headerInfo}>
          <View style={styles.nameRow}>
            <Text style={[styles.doctorName, { color: textColor }]} numberOfLines={1}>
              {doctor.name}
            </Text>
            {doctor.isVerified && (
              <Ionicons name="checkmark-circle" size={15} color={primaryTint} />
            )}
          </View>

          <Text style={[styles.specText, { color: primaryTint }]}>{doctor.specialization}</Text>
          <Text style={[styles.clinicText, { color: textSecondary }]} numberOfLines={1}>
            {doctor.clinicName}
          </Text>
        </View>

        {/* Dynamic Distance Pill */}
        <View style={[styles.distancePill, { backgroundColor: subtleBgInfo, borderColor: `${infoColor}20` }]}>
          <Ionicons name="navigate-outline" size={11} color={infoColor} />
          <Text style={[styles.distanceText, { color: infoColor }]}>
            {doctor.distanceKm !== undefined ? `${doctor.distanceKm} km` : 'Dekat'}
          </Text>
        </View>
      </View>

      {/* ── Metric Matrix Chips ── */}
      <View style={[styles.matrixRow, { backgroundColor: appBackground, borderColor: borderDefault }]}>
        <View style={styles.matrixCol}>
          <View style={styles.metricValRow}>
            <Ionicons name="star" size={12} color="#EAB308" />
            <Text style={[styles.matrixVal, { color: textColor }]}>{doctor.rating.toFixed(1)}</Text>
          </View>
          <Text style={[styles.matrixLabel, { color: textSecondary }]}>
            {doctor.reviewsCount} Ulasan
          </Text>
        </View>

        <View style={[styles.matrixDivider, { backgroundColor: borderDefault }]} />

        <View style={styles.matrixCol}>
          <Text style={[styles.matrixVal, { color: textColor }]}>{doctor.experienceYears}+ Thn</Text>
          <Text style={[styles.matrixLabel, { color: textSecondary }]}>Pengalaman</Text>
        </View>

        <View style={[styles.matrixDivider, { backgroundColor: borderDefault }]} />

        <View style={styles.matrixCol}>
          <Text style={[styles.matrixVal, { color: doctor.isOpenNow ? successColor : textSecondary }]}>
            {doctor.isOpenNow ? 'Buka' : 'Tutup'}
          </Text>
          <Text style={[styles.matrixLabel, { color: textSecondary }]}>Status Klinik</Text>
        </View>
      </View>

      {/* ── Address & Booking Action ── */}
      <View style={styles.footerRow}>
        <View style={styles.footerInfo}>
          <View style={styles.locationLine}>
            <Ionicons name="location-outline" size={13} color={textSecondary} />
            <Text style={[styles.addressText, { color: textSecondary }]} numberOfLines={1}>
              {doctor.practiceAddress}
            </Text>
          </View>
          <View style={[styles.locationLine, { marginTop: 3 }]}>
            <Ionicons name="time-outline" size={13} color={successColor} />
            <Text style={[styles.availText, { color: textColor }]}>
              Praktik: <Text style={{ fontFamily: THEME.font.bold }}>{doctor.nextAvailable}</Text>
            </Text>
          </View>
        </View>

        <Pressable
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onBook(doctor);
          }}
          style={[styles.bookButton, { backgroundColor: primaryTint }]}
        >
          <Ionicons name="calendar-outline" size={14} color="#FFFFFF" />
          <Text style={styles.bookButtonText}>Jadwalkan</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    borderWidth: 1.2,
    padding: 14,
    gap: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  avatarText: {
    fontFamily: THEME.font.bold,
    fontSize: 15,
  },
  onlineDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1.5,
  },
  headerInfo: {
    flex: 1,
    gap: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  doctorName: {
    fontFamily: THEME.font.bold,
    fontSize: 15,
  },
  specText: {
    fontFamily: THEME.font.bold,
    fontSize: 11.5,
  },
  clinicText: {
    fontFamily: THEME.font.medium,
    fontSize: 11,
  },
  distancePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3.5,
    paddingHorizontal: 7.5,
    paddingVertical: 3.5,
    borderRadius: 8,
    borderWidth: 0.8,
  },
  distanceText: {
    fontFamily: THEME.font.bold,
    fontSize: 10.5,
  },
  matrixRow: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  matrixCol: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  metricValRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  matrixVal: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
  },
  matrixLabel: {
    fontFamily: THEME.font.medium,
    fontSize: 9.5,
  },
  matrixDivider: {
    width: 1,
    height: '80%',
    alignSelf: 'center',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  footerInfo: {
    flex: 1,
  },
  locationLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4.5,
  },
  addressText: {
    fontFamily: THEME.font.regular,
    fontSize: 11.5,
    flex: 1,
  },
  availText: {
    fontFamily: THEME.font.medium,
    fontSize: 11,
  },
  bookButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 12.5,
  },
});
