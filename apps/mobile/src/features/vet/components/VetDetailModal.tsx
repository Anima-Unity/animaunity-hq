import React, { useState, useEffect, useMemo } from 'react';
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
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { usePets } from '@/features/animal/hooks/usePets';
import { useAuthStore } from '@/store/useAuthStore';
import { vetApi } from '../services/vetApi';
import { ProcessedVetSpot, BookingSubmissionData, VetReviewEntity, AppointmentResponse, DoctorProfileEntity } from '../types';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');


const DAY_NAMES_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const DAY_NAMES_EN = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];

function getAvailableDates(days = 7) {
  const dates = [];
  const now = new Date();
  for (let i = 0; i < days; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const dateStr = `${yyyy}-${mm}-${dd}`;
    const dayOfWeekIdx = d.getDay();
    dates.push({
      dateStr,
      dayLabel: i === 0 ? 'Hari Ini' : (i === 1 ? 'Besok' : DAY_NAMES_ID[dayOfWeekIdx]),
      dayOfWeekEn: DAY_NAMES_EN[dayOfWeekIdx],
      dateFormatted: `${d.getDate()} ${['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'][d.getMonth()]}`
    });
  }
  return dates;
}

const TIME_SLOTS = [
  { label: '09:00 - 10:00 WIB', start: '09:00', end: '10:00' },
  { label: '10:30 - 11:30 WIB', start: '10:30', end: '11:30' },
  { label: '13:00 - 14:00 WIB', start: '13:00', end: '14:00' },
  { label: '15:00 - 16:00 WIB', start: '15:00', end: '16:00' },
  { label: '16:30 - 17:30 WIB', start: '16:30', end: '17:30' },
  { label: '19:00 - 20:00 WIB', start: '19:00', end: '20:00' },
  { label: '20:30 - 21:30 WIB', start: '20:30', end: '21:30' },
];

const SERVICE_TYPES = [
  { id: 'gen', label: 'Pemeriksaan Umum', icon: 'stethoscope' },
  { id: 'vac', label: 'Vaksinasi / Imunisasi', icon: 'needle' },
  { id: 'surg', label: 'Konsultasi Bedah/Steril', icon: 'scissors-cutting' },
  { id: 'skin', label: 'Penyakit Kulit & Bulu', icon: 'paw' },
  { id: 'dental', label: 'Scaling Gigi', icon: 'tooth-outline' },
];

function resolvePetPhotoUrl(pet: any): string | null {
  if (!pet) return null;
  if (Array.isArray(pet.photos) && pet.photos.length > 0) {
    const first = pet.photos[0];
    if (typeof first === 'string') return first;
    if (typeof first === 'object' && first !== null) {
      return first.photoUrl || first.url || first.uri || null;
    }
  }
  if (typeof pet.photoUrl === 'string') return pet.photoUrl;
  if (typeof pet.photo === 'string') return pet.photo;
  if (typeof pet.image === 'string') return pet.image;
  return null;
}

interface VetDetailModalProps {
  clinic: ProcessedVetSpot | null;
  initialTab?: 'info' | 'booking' | 'reviews';
  onClose: () => void;
  onConfirmBooking: (data: BookingSubmissionData) => void;
}

export function VetDetailModal({
  clinic,
  initialTab = 'info',
  onClose,
  onConfirmBooking,
}: VetDetailModalProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const user = useAuthStore((s) => s.user);

  const { pets, loading: loadingPets, refresh } = usePets({ isMyPetsOnly: true });

  const [activeTab, setActiveTab] = useState<'info' | 'booking' | 'reviews'>(initialTab);
  const [selectedPetId, setSelectedPetId] = useState<string>('');
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('');
  const [selectedService, setSelectedService] = useState(SERVICE_TYPES[0].id);
  const availableDates = useMemo(() => getAvailableDates(7), []);
  const [selectedDateStr, setSelectedDateStr] = useState<string>(() => availableDates[0].dateStr);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(TIME_SLOTS[0]);
  const [bookingNotes, setBookingNotes] = useState('');

  const [reviews, setReviews] = useState<VetReviewEntity[]>([]);
  const [doctors, setDoctors] = useState<DoctorProfileEntity[]>([]);
  const [loadingDoctors, setLoadingDoctors] = useState<boolean>(false);
  const [loadingReviews, setLoadingReviews] = useState(false);
  const [eligibleAppointment, setEligibleAppointment] = useState<AppointmentResponse | null>(null);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');

  useEffect(() => {
    if (clinic) {
      refresh();
      // Ambil ulasan riil klinik dari backend
      setLoadingReviews(true);
      Promise.all([
        vetApi.getClinicReviews(clinic.id).catch(() => []),
        vetApi.getDoctorsByClinic(clinic.id).catch(() => []),
        vetApi.getMyAppointments().catch(() => [])
      ]).then(([clinicReviews, clinicDoctors, myAppts]: any) => {
        if (clinicDoctors && clinicDoctors.length > 0) {
          setDoctors(clinicDoctors);
          setSelectedDoctorId(clinicDoctors[0].id);
        }
        setReviews(clinicReviews);
        
        // Aturan ketat: Jika user sudah pernah review klinik ini, blokir total form ulasan
        const userHasReviewed = clinicReviews.some(
          (r: VetReviewEntity) => (user?.id && r.userId === user.id) || (user?.name && r.reviewerName === user.name)
        );

        if (userHasReviewed) {
          setEligibleAppointment(null);
          return;
        }

        const reviewedAppointmentIds = new Set(clinicReviews.map((r: VetReviewEntity) => r.appointmentId));
        const found = (myAppts as AppointmentResponse[]).find(
          (a) => a.status === 'COMPLETED' && (!a.clinicId || a.clinicId === clinic.id) && !reviewedAppointmentIds.has(a.id)
        );
        setEligibleAppointment(found || null);
      }).finally(() => setLoadingReviews(false));
    }
  }, [clinic]);

  
  // Sinkronisasi tanggal saat dokter dipilih
  useEffect(() => {
    if (!selectedDoctorId || doctors.length === 0) return;
    const doc = doctors.find((d) => d.id === selectedDoctorId);
    if (!doc || !doc.schedules || doc.schedules.length === 0) return;

    // Cek apakah tanggal saat ini sesuai dengan hari praktik dokter
    const currentSelectedObj = availableDates.find((d) => d.dateStr === selectedDateStr);
    const isDocActiveCurrentDay = currentSelectedObj && doc.schedules.some(
      (s) => s.dayOfWeek.toUpperCase() === currentSelectedObj.dayOfWeekEn
    );

    if (!isDocActiveCurrentDay) {
      // Cari tanggal paling awal di mana dokter aktif
      const firstAvailableDate = availableDates.find((ad) =>
        doc.schedules.some((s) => s.dayOfWeek.toUpperCase() === ad.dayOfWeekEn)
      );
      if (firstAvailableDate) {
        setSelectedDateStr(firstAvailableDate.dateStr);
      }
    }
  }, [selectedDoctorId, doctors]);

  useEffect(() => {
    if (pets && pets.length > 0) {
      if (!selectedPetId || !pets.some((p) => p.id === selectedPetId)) {
        setSelectedPetId(pets[0].id);
      }
    }
  }, [pets, selectedPetId]);

  if (!clinic) return null;

  const handleReviewSubmit = async () => {
    if (!eligibleAppointment || !clinic) return;
    setSubmittingReview(true);
    try {
      await vetApi.createReview({
        appointmentId: eligibleAppointment.id,
        rating: newRating,
        comment: newComment.trim() || undefined,
      });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setEligibleAppointment(null);
      setNewComment('');
      const updated = await vetApi.getClinicReviews(clinic.id);
      setReviews(updated);
    } catch (e: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleSubmit = () => {
    const chosenPet = pets?.find((p) => p.id === selectedPetId);
    const srv = SERVICE_TYPES.find((s) => s.id === selectedService)?.label || 'Pemeriksaan Umum';
    const photoUrl = resolvePetPhotoUrl(chosenPet);
    const todayStr = new Date().toISOString().split('T')[0];

    onConfirmBooking({
      clinic,
      doctorProfileId: selectedDoctorId || clinic.leadDoctorId,
      petId: selectedPetId || 'unregistered',
      petName: chosenPet?.name || 'Hewan Peliharaan',
      petBreed: (chosenPet?.breed || chosenPet?.species) ?? undefined,
      petPhoto: photoUrl || undefined,
      serviceName: srv,
      appointmentDate: selectedDateStr,
      timeSlot: `${selectedTimeSlot.start} - ${selectedTimeSlot.end}`,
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
            {/* Header Profil Klinik */}
            <View style={styles.modalHeaderRow}>
              {clinic.imageUrl ? (
                <Image source={{ uri: clinic.imageUrl }} style={styles.modalAvatar} />
              ) : (
                <View style={[styles.modalAvatar, { backgroundColor: `${clinic.color}20`, alignItems: 'center', justifyContent: 'center' }]}>
                  <Ionicons name="business" size={28} color={clinic.color} />
                </View>
              )}
              <View style={{ flex: 1, gap: 3 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Text style={[styles.modalTitle, { color: textColor }]} numberOfLines={1}>
                    {clinic.name}
                  </Text>
                  <Pressable onPress={onClose} hitSlop={10} style={styles.modalCloseBtn}>
                    <Ionicons name="close" size={20} color={textSecondary} />
                  </Pressable>
                </View>
                {clinic.tagline ? (
                  <Text style={[styles.modalTagline, { color: textSecondary }]} numberOfLines={1}>
                    {clinic.tagline}
                  </Text>
                ) : null}
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 }}>
                  <View style={[styles.modalBadge, { backgroundColor: `${clinic.color}15` }]}>
                    <Text style={[styles.modalBadgeText, { color: clinic.color }]}>
                      ⭐ {clinic.rating?.toFixed(1) ?? '5.0'} ({clinic.totalReviews ?? 0} ulasan)
                    </Text>
                  </View>
                  <View style={[styles.modalBadge, { backgroundColor: '#F1F5F9' }]}>
                    <Text style={[styles.modalBadgeText, { color: '#475569' }]}>
                      📍 {clinic.distanceStr || 'Terdekat'}
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Segmented Tab (Info, Booking, Ulasan) */}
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
                  Informasi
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
                  Reservasi
                </Text>
              </Pressable>

              <Pressable
                onPress={() => {
                  Haptics.selectionAsync();
                  setActiveTab('reviews');
                }}
                style={[
                  styles.segmentBtn,
                  activeTab === 'reviews' && { backgroundColor: cardBg, ...styles.segmentBtnActive },
                ]}
              >
                <Text
                  style={[
                    styles.segmentText,
                    { color: activeTab === 'reviews' ? textColor : textSecondary },
                  ]}
                >
                  Ulasan ({reviews.length})
                </Text>
              </Pressable>
            </View>

            {activeTab === 'info' && (
              <View style={styles.tabContent}>
                <View style={[styles.infoCard, { borderColor: borderDefault }]}>
                  <Text style={[styles.sectionHeading, { color: textColor }]}>
                    Dokter Bertugas{doctors.length > 1 ? " (" + doctors.length + ")" : ""}
                  </Text>
                  {loadingDoctors ? (
                    <ActivityIndicator size="small" color={clinic.color} style={{ marginVertical: 12 }} />
                  ) : doctors.length > 0 ? (
                    <View style={{ gap: 12 }}>
                      {doctors.map((doc, idx) => (
                        <View
                          key={doc.id || idx}
                          style={[
                            styles.doctorItemRow,
                            idx > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: borderDefault, paddingTop: 10 },
                          ]}
                        >
                          <View style={[styles.doctorAvatarBox, { backgroundColor: clinic.color + "20" }]}>
                            {doc.photoUrl ? (
                              <Image source={{ uri: doc.photoUrl }} style={{ width: 36, height: 36, borderRadius: 18 }} />
                            ) : (
                              <Ionicons name="medkit" size={20} color={clinic.color} />
                            )}
                          </View>
                          <View style={{ flex: 1, gap: 2 }}>
                            <Text style={[styles.doctorItemName, { color: textColor }]}>
                              {doc.fullName}
                            </Text>
                            <Text style={[styles.doctorItemSpeciality, { color: textSecondary }]}>
                              {doc.specialization || doc.title || (doc.licenseNumber ? "SIP: " + doc.licenseNumber : "Dokter Hewan")}
                            </Text>
                          </View>
                          <View style={styles.feeBox}>
                            <Text style={styles.feeLabel}>Biaya Konsultasi</Text>
                            <Text style={[styles.feeValue, { color: clinic.color }]}>
                              {clinic.consultationFee || "Rp100.000"}
                            </Text>
                          </View>
                        </View>
                      ))}
                    </View>
                  ) : (
                    <View style={styles.doctorItemRow}>
                      <View style={[styles.doctorAvatarBox, { backgroundColor: clinic.color + "20" }]}>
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
                          {clinic.consultationFee || "Rp100.000"}
                        </Text>
                      </View>
                    </View>
                  )}
                </View>

                <View style={[styles.infoCard, { borderColor: borderDefault }]}>
                  <Text style={[styles.sectionHeading, { color: textColor }]}>Fasilitas & Layanan</Text>
                  <View style={styles.facilitiesGrid}>
                    {clinic.facilities && clinic.facilities.length > 0 ? (
                      clinic.facilities.map((fac, idx) => (
                        <View key={idx} style={[styles.facilityCard, { backgroundColor: `${clinic.color}10` }]}>
                          <Ionicons name="checkmark-circle" size={15} color={clinic.color} />
                          <Text style={[styles.facilityText, { color: textColor }]}>{fac}</Text>
                        </View>
                      ))
                    ) : (
                      <Text style={[styles.facilityText, { color: textSecondary }]}>Fasilitas standar fasyankes hewan</Text>
                    )}
                  </View>
                </View>

                <View style={[styles.infoCard, { borderColor: borderDefault }]}>
                  <Text style={[styles.sectionHeading, { color: textColor }]}>Lokasi & Kontak</Text>
                  <Text style={[styles.addressFull, { color: textSecondary }]}>
                    {clinic.address}, {clinic.city}
                  </Text>
                  <Text style={[styles.hoursFull, { color: textColor }]}>
                    🕒 {clinic.operatingHours || '08:00 - 20:00 WIB'}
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
            )}

            {activeTab === 'booking' && (
              <View style={styles.tabContent}>
                {/* PILIH HEWAN */}
                <View style={styles.formGroup}>
                  <View style={styles.formGroupHeaderRow}>
                    <Text style={[styles.formLabel, { color: textColor }]}>Pilih Hewan Peliharaan *</Text>
                    <Pressable
                      onPress={() => {
                        onClose();
                        router.push('/(tabs)/my-pets');
                      }}
                    >
                      <Text style={[styles.addPetLink, { color: clinic.color }]}>+ Tambah Hewan</Text>
                    </Pressable>
                  </View>

                  {loadingPets && (!pets || pets.length === 0) ? (
                    <ActivityIndicator size="small" color={clinic.color} style={{ marginVertical: 12 }} />
                  ) : pets && pets.length > 0 ? (
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.petPickerScroll}>
                      {pets.map((pet) => {
                        const isSelected = selectedPetId === pet.id;
                        const photoUrl = resolvePetPhotoUrl(pet);

                        return (
                          <Pressable
                            key={pet.id}
                            onPress={() => {
                              Haptics.selectionAsync();
                              setSelectedPetId(pet.id);
                            }}
                            style={[
                              styles.petSelectCard,
                              {
                                backgroundColor: isSelected ? `${clinic.color}15` : cardBg,
                                borderColor: isSelected ? clinic.color : borderDefault,
                              },
                            ]}
                          >
                            {photoUrl ? (
                              <Image source={{ uri: photoUrl }} style={styles.petSelectAvatar} />
                            ) : (
                              <View style={[styles.petSelectAvatarFallback, { backgroundColor: `${clinic.color}25` }]}>
                                <Ionicons name="paw" size={18} color={clinic.color} />
                              </View>
                            )}

                            <View style={styles.petSelectInfo}>
                              <Text style={[styles.petSelectName, { color: textColor }]} numberOfLines={1}>
                                {pet.name}
                              </Text>
                              <Text style={[styles.petSelectBreed, { color: textSecondary }]} numberOfLines={1}>
                                {pet.breed || pet.species || 'Peliharaan'}
                              </Text>
                            </View>

                            {isSelected && (
                              <View style={[styles.petCheckBadge, { backgroundColor: clinic.color }]}>
                                <Ionicons name="checkmark" size={12} color="#FFFFFF" />
                              </View>
                            )}
                          </Pressable>
                        );
                      })}
                    </ScrollView>
                  ) : (
                    <View style={[styles.noPetWarningBox, { borderColor: borderDefault }]}>
                      <Ionicons name="paw-outline" size={20} color={textSecondary} />
                      <Text style={[styles.noPetWarningText, { color: textSecondary }]}>
                        Belum ada hewan peliharaan terdaftar di akun Anda.
                      </Text>
                      <Pressable
                        onPress={() => {
                          onClose();
                          router.push('/(tabs)/my-pets');
                        }}
                        style={[styles.createPetBtn, { backgroundColor: clinic.color }]}
                      >
                        <Text style={styles.createPetBtnText}>Daftarkan Hewan Sekarang</Text>
                      </Pressable>
                    </View>
                  )}
                </View>

                                {/* PILIH DOKTER */}
                {doctors && doctors.length > 0 && (
                  <View style={styles.formGroup}>
                    <Text style={[styles.formLabel, { color: textColor }]}>Pilih Dokter Hewan *</Text>
                    <View style={{ gap: 8 }}>
                      {doctors.map((doc) => {
                        const isSelected = selectedDoctorId === doc.id;
                        return (
                          <Pressable
                            key={doc.id}
                            onPress={() => {
                              Haptics.selectionAsync();
                              setSelectedDoctorId(doc.id);
                            }}
                            style={[
                              styles.doctorItemRow,
                              {
                                borderWidth: 1.5,
                                borderColor: isSelected ? clinic.color : borderDefault,
                                borderRadius: 12,
                                padding: 10,
                                backgroundColor: isSelected ? clinic.color + '0e' : cardBg,
                              },
                            ]}
                          >
                            <View style={[styles.doctorAvatarBox, { backgroundColor: clinic.color + '20' }]}>
                              {doc.photoUrl ? (
                                <Image source={{ uri: doc.photoUrl }} style={{ width: 36, height: 36, borderRadius: 18 }} />
                              ) : (
                                <Ionicons name="medkit" size={20} color={clinic.color} />
                              )}
                            </View>
                            <View style={{ flex: 1, gap: 2 }}>
                              <Text style={[styles.doctorItemName, { color: textColor }]}>
                                {doc.fullName}
                              </Text>
                              <Text style={[styles.doctorItemSpeciality, { color: textSecondary }]}>
                                {doc.specialization || doc.title || (doc.licenseNumber ? 'SIP: ' + doc.licenseNumber : 'Dokter Hewan')}
                              </Text>
                            </View>
                            <View style={{ paddingLeft: 8 }}>
                              <Ionicons
                                name={isSelected ? 'radio-button-on' : 'radio-button-off'}
                                size={20}
                                color={isSelected ? clinic.color : textSecondary}
                              />
                            </View>
                          </Pressable>
                        );
                      })}
                    </View>
                  </View>
                )}

                {/* PILIH LAYANAN */}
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

                                {/* PILIH TANGGAL */}
                <View style={styles.formGroup}>
                  <View style={styles.formGroupHeaderRow}>
                    <Text style={[styles.formLabel, { color: textColor }]}>Pilih Tanggal Kunjungan *</Text>
                    {(() => {
                      const doc = doctors.find((d) => d.id === selectedDoctorId);
                      if (!doc || !doc.schedules || doc.schedules.length === 0) return null;
                      const activeDaysId = doc.schedules.map((s) => {
                        const idx = DAY_NAMES_EN.indexOf(s.dayOfWeek.toUpperCase());
                        return idx !== -1 ? DAY_NAMES_ID[idx] : s.dayOfWeek;
                      }).join(', ');
                      return (
                        <Text style={{ fontSize: 11, color: clinic.color, fontWeight: '600' }}>
                          Praktik: {activeDaysId}
                        </Text>
                      );
                    })()}
                  </View>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.slotsScroll}>
                    {availableDates.map((item) => {
                      const doc = doctors.find((d) => d.id === selectedDoctorId);
                      const isDoctorWorking = !doc || !doc.schedules || doc.schedules.length === 0 || doc.schedules.some(
                        (s) => s.dayOfWeek.toUpperCase() === item.dayOfWeekEn
                      );
                      const isSelected = selectedDateStr === item.dateStr;

                      return (
                        <Pressable
                          key={item.dateStr}
                          disabled={!isDoctorWorking}
                          onPress={() => {
                            Haptics.selectionAsync();
                            setSelectedDateStr(item.dateStr);
                          }}
                          style={[
                            styles.slotChip,
                            { minWidth: 78, alignItems: 'center', paddingVertical: 8 },
                            isSelected && { backgroundColor: clinic.color, borderColor: clinic.color },
                            !isDoctorWorking && { opacity: 0.35, backgroundColor: '#f0f0f0' }
                          ]}
                        >
                          <Text
                            style={[
                              styles.slotText,
                              { fontSize: 11, fontWeight: '600', textTransform: 'capitalize' },
                              isSelected && { color: '#ffffff', fontWeight: 'bold' },
                              !isDoctorWorking && { color: textSecondary }
                            ]}
                          >
                            {item.dayLabel}
                          </Text>
                          <Text
                            style={[
                              styles.slotText,
                              { fontSize: 12, marginTop: 2 },
                              isSelected && { color: '#ffffff', fontWeight: 'bold' },
                              !isDoctorWorking && { color: textSecondary }
                            ]}
                          >
                            {item.dateFormatted}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </ScrollView>
                </View>

                {/* PILIH SESI JAM */}
                <View style={styles.formGroup}>
                  <Text style={[styles.formLabel, { color: textColor }]}>Pilih Sesi Jam Konsultasi</Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.slotsScroll}>
                    {TIME_SLOTS.map((slot, idx) => {
                      const isSelected = selectedTimeSlot.start === slot.start;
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
                            {slot.label}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </ScrollView>
                </View>

                {/* CATATAN KELUHAN */}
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

                {/* SUBMIT BUTTON */}
                <Pressable
                  onPress={handleSubmit}
                  style={[styles.primaryActionBtn, { backgroundColor: clinic.color }]}
                >
                  <Text style={styles.primaryActionBtnText}>Konfirmasi Reservasi Sekarang</Text>
                  <Ionicons name="checkmark-done" size={18} color="#FFFFFF" />
                </Pressable>
              </View>
            )}

            {/* TAB ULASAN KOMUNITAS */}
            {activeTab === 'reviews' && (
              <View style={styles.tabContent}>
                {eligibleAppointment && (
                  <View style={[styles.reviewFormBox, { borderColor: clinic.color, backgroundColor: cardBg }]}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                      <Ionicons name="sparkles" size={16} color={clinic.color} />
                      <Text style={[styles.reviewFormTitle, { color: textColor }]}>Beri Ulasan Kunjungan</Text>
                    </View>
                    <Text style={[styles.reviewFormSubtitle, { color: textSecondary }]}>
                      Sesi pemeriksaan untuk {eligibleAppointment.petName} telah selesai.
                    </Text>

                    <View style={{ flexDirection: 'row', gap: 8, marginVertical: 10 }}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Pressable key={star} onPress={() => { Haptics.selectionAsync(); setNewRating(star); }}>
                          <Ionicons
                            name={star <= newRating ? 'star' : 'star-outline'}
                            size={28}
                            color="#EAB308"
                          />
                        </Pressable>
                      ))}
                    </View>

                    <TextInput
                      value={newComment}
                      onChangeText={setNewComment}
                      placeholder="Ceritakan pengalaman pemeriksaan hewan Anda..."
                      placeholderTextColor={textSecondary}
                      multiline
                      numberOfLines={3}
                      style={[styles.reviewInput, { borderColor: borderDefault, color: textColor }]}
                    />

                    <Pressable
                      onPress={handleReviewSubmit}
                      disabled={submittingReview}
                      style={[styles.submitReviewBtn, { backgroundColor: clinic.color }]}
                    >
                      {submittingReview ? (
                        <ActivityIndicator size="small" color="#fff" />
                      ) : (
                        <Text style={styles.submitReviewText}>Kirim Ulasan</Text>
                      )}
                    </Pressable>
                  </View>
                )}
                {loadingReviews ? (
                  <ActivityIndicator size="small" color={clinic.color} style={{ marginVertical: 20 }} />
                ) : reviews.length > 0 ? (
                  <View style={{ gap: 10 }}>
                    {reviews.map((rev) => (
                      <View key={rev.id} style={[styles.reviewCard, { borderColor: borderDefault }]}>
                        <View style={styles.reviewCardHeader}>
                          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                            <View style={[styles.reviewAvatar, { backgroundColor: `${clinic.color}20` }]}>
                              <Text style={[styles.reviewAvatarText, { color: clinic.color }]}>
                                {rev.reviewerName.charAt(0).toUpperCase()}
                              </Text>
                            </View>
                            <View>
                              <Text style={[styles.reviewerName, { color: textColor }]}>{rev.reviewerName}</Text>
                              <Text style={[styles.reviewDate, { color: textSecondary }]}>
                                {new Date(rev.createdAt).toLocaleDateString('id-ID', {
                                  day: 'numeric',
                                  month: 'short',
                                  year: 'numeric',
                                })}
                              </Text>
                            </View>
                          </View>
                          <View style={styles.reviewStarsWrap}>
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Ionicons
                                key={i}
                                name={i < rev.rating ? 'star' : 'star-outline'}
                                size={13}
                                color="#EAB308"
                              />
                            ))}
                          </View>
                        </View>
                        {rev.comment ? (
                          <Text style={[styles.reviewComment, { color: textColor }]}>{rev.comment}</Text>
                        ) : null}
                        {rev.doctorReply ? (
                          <View style={{
                            marginTop: 8,
                            padding: 10,
                            borderRadius: 8,
                            backgroundColor: `${clinic.color}15`,
                            borderLeftWidth: 3,
                            borderLeftColor: clinic.color,
                          }}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                              <Text style={{ fontSize: 11, fontWeight: '700', color: clinic.color }}>
                                Tanggapan Fasyankes
                              </Text>
                              {rev.doctorRepliedAt ? (
                                <Text style={{ fontSize: 10, color: textSecondary }}>
                                  {new Date(rev.doctorRepliedAt).toLocaleDateString('id-ID', {
                                    day: 'numeric',
                                    month: 'short',
                                    year: 'numeric',
                                  })}
                                </Text>
                              ) : null}
                            </View>
                            <Text style={{ fontSize: 12, color: textColor, lineHeight: 16 }}>
                              {rev.doctorReply}
                            </Text>
                          </View>
                        ) : null}
                      </View>
                    ))}
                  </View>
                ) : (
                  <View style={[styles.emptyReviewBox, { borderColor: borderDefault }]}>
                    <Ionicons name="chatbubbles-outline" size={28} color={textSecondary} />
                    <Text style={[styles.emptyReviewText, { color: textSecondary }]}>
                      Belum ada ulasan untuk klinik ini.
                    </Text>
                  </View>
                )}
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
  formGroupHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  formLabel: { fontFamily: THEME.font.bold, fontSize: 12 },
  addPetLink: { fontFamily: THEME.font.bold, fontSize: 11.5 },
  petPickerScroll: { gap: 10, paddingVertical: 4 },
  petSelectCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    paddingRight: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    gap: 10,
  },
  petSelectAvatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#E2E8F0' },
  petSelectAvatarFallback: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  petSelectInfo: { gap: 2 },
  petSelectName: { fontFamily: THEME.font.bold, fontSize: 12.5 },
  petSelectBreed: { fontFamily: THEME.font.medium, fontSize: 10.5 },
  petCheckBadge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 4,
  },
  noPetWarningBox: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  noPetWarningText: { fontFamily: THEME.font.medium, fontSize: 11.5, textAlign: 'center' },
  createPetBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, marginTop: 4 },
  createPetBtnText: { color: '#FFFFFF', fontFamily: THEME.font.bold, fontSize: 11 },
  formInputMulti: {
    height: 72,
    borderRadius: 12,
    borderWidth: 1.2,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontFamily: THEME.font.medium,
    fontSize: 12.5,
    textAlignVertical: 'top',
  },
  serviceChipsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  serviceChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 9,
    borderWidth: 1.2,
  },
  serviceChipText: { fontFamily: THEME.font.bold, fontSize: 11 },
  slotsScroll: { gap: 8, paddingVertical: 2 },
  timeSlotPill: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, borderWidth: 1.2 },
  timeSlotText: { fontFamily: THEME.font.bold, fontSize: 11.5 },
  reviewFormBox: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    marginBottom: 14,
  },
  reviewFormTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
  },
  reviewFormSubtitle: {
    fontFamily: THEME.font.medium,
    fontSize: 11,
  },
  reviewInput: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    fontSize: 12,
    fontFamily: THEME.font.medium,
    minHeight: 65,
    textAlignVertical: 'top',
    marginBottom: 10,
  },
  submitReviewBtn: {
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitReviewText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 12,
  },
  reviewCard: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
  },
  reviewCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reviewAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewAvatarText: {
    fontFamily: THEME.font.bold,
    fontSize: 13,
  },
  reviewerName: {
    fontFamily: THEME.font.bold,
    fontSize: 12,
  },
  reviewDate: {
    fontFamily: THEME.font.medium,
    fontSize: 10,
  },
  reviewStarsWrap: {
    flexDirection: 'row',
    gap: 2,
  },
  reviewComment: {
    fontFamily: THEME.font.medium,
    fontSize: 11.5,
    lineHeight: 16,
  },
  emptyReviewBox: {
    padding: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  emptyReviewText: {
    fontFamily: THEME.font.medium,
    fontSize: 12,
  },
});
