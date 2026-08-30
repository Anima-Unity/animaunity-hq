import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  Modal,
  ScrollView,
  Platform,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { ProcessedVetSpot, BookingSubmissionData } from '../types';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const TIME_SLOTS = [
  '09:00 WIB',
  '10:30 WIB',
  '13:00 WIB',
  '15:00 WIB',
  '16:30 WIB',
  '19:00 WIB',
  '20:30 WIB',
];

const SERVICE_TYPES = [
  { id: 'gen', label: 'Pemeriksaan Umum', icon: 'stethoscope' },
  { id: 'vac', label: 'Vaksinasi / Imunisasi', icon: 'needle' },
  { id: 'surg', label: 'Konsultasi Bedah/Steril', icon: 'scissors-cutting' },
  { id: 'skin', label: 'Penyakit Kulit & Bulu', icon: 'paw' },
  { id: 'dental', label: 'Scaling Gigi', icon: 'tooth-outline' },
];

interface VetDetailModalProps {
  clinic: ProcessedVetSpot | null;
  initialTab?: 'info' | 'booking';
  onClose: () => void;
  onConfirmBooking: (data: BookingSubmissionData) => void;
}

export function VetDetailModal({
  clinic,
  initialTab = 'info',
  onClose,
  onConfirmBooking,
}: VetDetailModalProps) {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<'info' | 'booking'>(initialTab);

  const [petName, setPetName] = useState('');
  const [selectedService, setSelectedService] = useState(SERVICE_TYPES[0].id);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(TIME_SLOTS[0]);
  const [bookingNotes, setBookingNotes] = useState('');

  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');

  if (!clinic) return null;

  const handleSubmit = () => {
    const srv = SERVICE_TYPES.find((s) => s.id === selectedService)?.label || 'Pemeriksaan';
    onConfirmBooking({
      clinic,
      petName,
      serviceName: srv,
      timeSlot: selectedTimeSlot,
      notes: bookingNotes,
    });
  };

  return (
    <Modal visible={!!clinic} animationType="slide" transparent={true} onRequestClose={onClose}>
      <View style={styles.modalBackdrop}>
        <View style={[styles.modalSheet, { backgroundColor: cardBg, paddingBottom: insets.bottom + 12 }]}>
          <View style={styles.modalHandleWrap}>
            <View style={[styles.modalHandleBar, { backgroundColor: borderDefault }]} />
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.modalScroll}>
            <View style={styles.modalHeaderRow}>
              <Image source={{ uri: clinic.imageUrl }} style={styles.modalAvatar} />
              <View style={{ flex: 1, gap: 3 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Text style={[styles.modalTitle, { color: textColor }]} numberOfLines={1}>
                    {clinic.name}
                  </Text>
                  <Pressable onPress={onClose} hitSlop={10} style={styles.modalCloseBtn}>
                    <Ionicons name="close" size={20} color={textSecondary} />
                  </Pressable>
                </View>
                <Text style={[styles.modalTagline, { color: textSecondary }]} numberOfLines={1}>
                  {clinic.tagline}
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 }}>
                  <View style={[styles.modalBadge, { backgroundColor: `${clinic.color}15` }]}>
                    <Text style={[styles.modalBadgeText, { color: clinic.color }]}>
                      ⭐ {clinic.rating.toFixed(1)} ({clinic.totalReviews} ulasan)
                    </Text>
                  </View>
                  <View style={[styles.modalBadge, { backgroundColor: '#F1F5F9' }]}>
                    <Text style={[styles.modalBadgeText, { color: '#475569' }]}>
                      📍 {clinic.distanceStr}
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={[styles.segmentWrap, { backgroundColor: '#F1F5F9' }]}>
              <Pressable
                onPress={() => {
                  Haptics.selectionAsync();
                  setActiveTab('info');
                }}
                style={[
                  styles.segmentBtn,
                  activeTab === 'info' && { backgroundColor: cardBg, ...styles.segmentBtnActive },
                ]}
              >
                <Text
                  style={[
                    styles.segmentText,
                    { color: activeTab === 'info' ? textColor : textSecondary },
                  ]}
                >
                  Informasi & Dokter
                </Text>
              </Pressable>

              <Pressable
                onPress={() => {
                  Haptics.selectionAsync();
                  setActiveTab('booking');
                }}
                style={[
                  styles.segmentBtn,
                  activeTab === 'booking' && { backgroundColor: cardBg, ...styles.segmentBtnActive },
                ]}
              >
                <Text
                  style={[
                    styles.segmentText,
                    { color: activeTab === 'booking' ? textColor : textSecondary },
                  ]}
                >
                  Form Reservasi
                </Text>
              </Pressable>
            </View>

            {activeTab === 'info' ? (
              <View style={styles.tabContent}>
                <View style={[styles.infoCard, { borderColor: borderDefault }]}>
                  <Text style={[styles.sectionHeading, { color: textColor }]}>Dokter Bertugas</Text>
                  <View style={styles.doctorItemRow}>
                    <View style={[styles.doctorAvatarBox, { backgroundColor: `${clinic.color}20` }]}>
                      <Ionicons name="medkit" size={20} color={clinic.color} />
                    </View>
                    <View style={{ flex: 1, gap: 2 }}>
                      <Text style={[styles.doctorItemName, { color: textColor }]}>
                        {clinic.doctorInCharge}
                      </Text>
                      <Text style={[styles.doctorItemSpeciality, { color: textSecondary }]}>
                        {clinic.doctorTitle}
                      </Text>
                    </View>
                    <View style={styles.feeBox}>
                      <Text style={styles.feeLabel}>Biaya Konsultasi</Text>
                      <Text style={[styles.feeValue, { color: clinic.color }]}>
                        {clinic.consultationFee}
                      </Text>
                    </View>
                  </View>
                </View>

                <View style={[styles.infoCard, { borderColor: borderDefault }]}>
                  <Text style={[styles.sectionHeading, { color: textColor }]}>Fasilitas & Layanan</Text>
                  <View style={styles.facilitiesGrid}>
                    {clinic.facilities.map((fac, idx) => (
                      <View key={idx} style={[styles.facilityCard, { backgroundColor: `${clinic.color}10` }]}>
                        <Ionicons name="checkmark-circle" size={15} color={clinic.color} />
                        <Text style={[styles.facilityText, { color: textColor }]}>{fac}</Text>
                      </View>
                    ))}
                  </View>
                </View>

                <View style={[styles.infoCard, { borderColor: borderDefault }]}>
                  <Text style={[styles.sectionHeading, { color: textColor }]}>Lokasi & Kontak</Text>
                  <Text style={[styles.addressFull, { color: textSecondary }]}>
                    {clinic.address}, {clinic.city}
                  </Text>
                  <Text style={[styles.hoursFull, { color: textColor }]}>
                    🕒 {clinic.operatingHours}
                  </Text>
                </View>

                <Pressable
                  onPress={() => setActiveTab('booking')}
                  style={[styles.primaryActionBtn, { backgroundColor: clinic.color }]}
                >
                  <Text style={styles.primaryActionBtnText}>Lanjut ke Form Reservasi</Text>
                  <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
                </Pressable>
              </View>
            ) : (
              <View style={styles.tabContent}>
                <View style={styles.formGroup}>
                  <Text style={[styles.formLabel, { color: textColor }]}>Nama Hewan Peliharaan *</Text>
                  <TextInput
                    style={[styles.formInput, { borderColor: borderDefault, color: textColor }]}
                    placeholder="Contoh: Mochi (Kucing Persia 2 thn)"
                    placeholderTextColor={textSecondary}
                    value={petName}
                    onChangeText={setPetName}
                  />
                </View>

                <View style={styles.formGroup}>
                  <Text style={[styles.formLabel, { color: textColor }]}>Pilih Layanan</Text>
                  <View style={styles.serviceChipsWrap}>
                    {SERVICE_TYPES.map((service) => {
                      const isSelected = selectedService === service.id;
                      return (
                        <Pressable
                          key={service.id}
                          onPress={() => {
                            Haptics.selectionAsync();
                            setSelectedService(service.id);
                          }}
                          style={[
                            styles.serviceChip,
                            { borderColor: isSelected ? clinic.color : borderDefault },
                            isSelected && { backgroundColor: `${clinic.color}15` },
                          ]}
                        >
                          <MaterialCommunityIcons
                            name={service.icon as any}
                            size={14}
                            color={isSelected ? clinic.color : textSecondary}
                          />
                          <Text
                            style={[
                              styles.serviceChipText,
                              { color: isSelected ? clinic.color : textColor },
                            ]}
                          >
                            {service.label}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>

                <View style={styles.formGroup}>
                  <Text style={[styles.formLabel, { color: textColor }]}>Pilih Sesi Jam</Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.slotsScroll}>
                    {TIME_SLOTS.map((slot, idx) => {
                      const isSelected = selectedTimeSlot === slot;
                      return (
                        <Pressable
                          key={idx}
                          onPress={() => {
                            Haptics.selectionAsync();
                            setSelectedTimeSlot(slot);
                          }}
                          style={[
                            styles.timeSlotPill,
                            { borderColor: isSelected ? clinic.color : borderDefault },
                            isSelected && { backgroundColor: clinic.color },
                          ]}
                        >
                          <Text
                            style={[
                              styles.timeSlotText,
                              { color: isSelected ? '#FFFFFF' : textColor },
                            ]}
                          >
                            {slot}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </ScrollView>
                </View>

                <View style={styles.formGroup}>
                  <Text style={[styles.formLabel, { color: textColor }]}>Catatan Keluhan / Gejala</Text>
                  <TextInput
                    style={[styles.formInputMulti, { borderColor: borderDefault, color: textColor }]}
                    placeholder="Contoh: Sudah 2 hari lemas, tidak nafsu makan..."
                    placeholderTextColor={textSecondary}
                    value={bookingNotes}
                    onChangeText={setBookingNotes}
                    multiline
                    numberOfLines={3}
                  />
                </View>

                <Pressable
                  onPress={handleSubmit}
                  style={[styles.primaryActionBtn, { backgroundColor: clinic.color }]}
                >
                  <Text style={styles.primaryActionBtnText}>Konfirmasi Reservasi Sekarang</Text>
                  <Ionicons name="checkmark-done" size={18} color="#FFFFFF" />
                </Pressable>
              </View>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    maxHeight: SCREEN_HEIGHT * 0.85,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
  },
  modalHandleWrap: { alignItems: 'center', paddingVertical: 10 },
  modalHandleBar: { width: 44, height: 4, borderRadius: 2 },
  modalScroll: { paddingBottom: 24, gap: 16 },
  modalHeaderRow: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  modalAvatar: { width: 64, height: 64, borderRadius: 16, backgroundColor: '#E2E8F0' },
  modalTitle: { fontFamily: THEME.font.bold, fontSize: 16, letterSpacing: -0.2, flex: 1 },
  modalCloseBtn: { padding: 4 },
  modalTagline: { fontFamily: THEME.font.medium, fontSize: 11.5 },
  modalBadge: { paddingHorizontal: 8, paddingVertical: 2.5, borderRadius: 6 },
  modalBadgeText: { fontFamily: THEME.font.bold, fontSize: 10.5 },
  segmentWrap: { flexDirection: 'row', padding: 4, borderRadius: 12 },
  segmentBtn: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 9 },
  segmentBtnActive: {
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 4 },
      android: { elevation: 2 },
    }),
  },
  segmentText: { fontFamily: THEME.font.bold, fontSize: 12 },
  tabContent: { gap: 14 },
  infoCard: { padding: 12, borderRadius: 14, borderWidth: 1, gap: 8 },
  sectionHeading: { fontFamily: THEME.font.bold, fontSize: 13 },
  doctorItemRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  doctorAvatarBox: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  doctorItemName: { fontFamily: THEME.font.bold, fontSize: 12.5 },
  doctorItemSpeciality: { fontFamily: THEME.font.medium, fontSize: 10.5 },
  feeBox: { alignItems: 'flex-end' },
  feeLabel: { fontFamily: THEME.font.medium, fontSize: 9.5, color: '#64748B' },
  feeValue: { fontFamily: THEME.font.bold, fontSize: 12 },
  facilitiesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  facilityCard: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 9, paddingVertical: 5, borderRadius: 8 },
  facilityText: { fontFamily: THEME.font.medium, fontSize: 11 },
  addressFull: { fontFamily: THEME.font.medium, fontSize: 11.5, lineHeight: 16 },
  hoursFull: { fontFamily: THEME.font.bold, fontSize: 11.5 },
  primaryActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    borderRadius: 14,
    marginTop: 4,
  },
  primaryActionBtnText: { color: '#FFFFFF', fontFamily: THEME.font.bold, fontSize: 13 },
  formGroup: { gap: 6 },
  formLabel: { fontFamily: THEME.font.bold, fontSize: 12 },
  formInput: { height: 44, borderRadius: 12, borderWidth: 1.2, paddingHorizontal: 12, fontFamily: THEME.font.medium, fontSize: 12.5 },
  formInputMulti: { height: 72, borderRadius: 12, borderWidth: 1.2, paddingHorizontal: 12, paddingVertical: 8, fontFamily: THEME.font.medium, fontSize: 12.5, textAlignVertical: 'top' },
  serviceChipsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  serviceChip: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 10, paddingVertical: 7, borderRadius: 9, borderWidth: 1.2 },
  serviceChipText: { fontFamily: THEME.font.bold, fontSize: 11 },
  slotsScroll: { gap: 8, paddingVertical: 2 },
  timeSlotPill: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, borderWidth: 1.2 },
  timeSlotText: { fontFamily: THEME.font.bold, fontSize: 11.5 },
});
