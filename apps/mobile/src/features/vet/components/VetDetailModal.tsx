import React, { useState, useEffect, useMemo } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  Modal,
  Keyboard,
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
import BentoCard from '@/components/ui/atoms/BentoCard';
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
  const [kbHeight, setKbHeight] = useState(0);

  useEffect(() => {
    const show = Keyboard.addListener(Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow", (e) => setKbHeight(e.endCoordinates.height));
    const hide = Keyboard.addListener(Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide", () => setKbHeight(0));
    return () => { show.remove(); hide.remove(); };
  }, []);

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

  // Master Theme Tokens (SaaS 2026)
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');

  useEffect(() => {
    if (clinic) {
      refresh();
      setLoadingReviews(true);
      setLoadingDoctors(true);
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
      }).finally(() => {
        setLoadingReviews(false);
        setLoadingDoctors(false);
      });
    }
  }, [clinic]);

  useEffect(() => {
    if (!selectedDoctorId || doctors.length === 0) return;
    const doc = doctors.find((d) => d.id === selectedDoctorId);
    if (!doc || !doc.schedules || doc.schedules.length === 0) return;

    const currentSelectedObj = availableDates.find((d) => d.dateStr === selectedDateStr);
    const isDocActiveCurrentDay = currentSelectedObj && doc.schedules.some(
      (s) => String(s.dayOfWeek).toUpperCase() === currentSelectedObj.dayOfWeekEn
    );

    if (!isDocActiveCurrentDay) {
      const firstAvailableDate = availableDates.find((ad) =>
        doc.schedules.some((s) => String(s.dayOfWeek).toUpperCase() === ad.dayOfWeekEn)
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

    onConfirmBooking({
      clinic,
      doctorProfileId: selectedDoctorId || clinic.leadDoctorId,
      petId: selectedPetId ? selectedPetId : undefined,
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
        <View style={[styles.modalSheet, { backgroundColor: cardBg, paddingBottom: kbHeight > 0 ? kbHeight : insets.bottom + 16 }]}>
          <View style={styles.modalHandleWrap}>
            <View style={[styles.modalHandleBar, { backgroundColor: borderDefault }]} />
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.modalScroll}>
            {/* Header Profil Klinik */}
            <View style={styles.modalHeaderRow}>
              {clinic.imageUrl ? (
                <Image source={{ uri: clinic.imageUrl }} style={styles.modalAvatar} />
              ) : (
                <View style={[styles.modalAvatar, { backgroundColor: `${clinic.color}18`, alignItems: 'center', justifyContent: 'center' }]}>
                  <Ionicons name="business" size={28} color={clinic.color} />
                </View>
              )}
              <View style={{ flex: 1, gap: 4 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Text style={[styles.modalTitle, { color: textColor }]} numberOfLines={1}>
                    {clinic.name}
                  </Text>
                  <Pressable onPress={onClose} hitSlop={10} style={styles.modalCloseBtn}>
                    <Ionicons name="close-circle" size={24} color={textSecondary} />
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
                  <View style={[styles.modalBadge, { backgroundColor: borderDefault + '30' }]}>
                    <Text style={[styles.modalBadgeText, { color: textSecondary }]}>
                      📍 {clinic.distanceStr || 'Terdekat'}
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Segmented Tab */}
            <View style={[styles.segmentWrap, { backgroundColor: subtleBgPrimary || '#F1F5F9' }]}>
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
                <Text style={[styles.segmentText, { color: activeTab === 'info' ? textColor : textSecondary }]}>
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
                <Text style={[styles.segmentText, { color: activeTab === 'booking' ? textColor : textSecondary }]}>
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
                <Text style={[styles.segmentText, { color: activeTab === 'reviews' ? textColor : textSecondary }]}>
                  Ulasan ({reviews.length})
                </Text>
              </Pressable>
            </View>

            {/* TAB INFORMASI */}
            {activeTab === 'info' && (
              <View style={styles.tabContent}>
                <BentoCard bg={cardBg} borderColor={borderDefault} radius={20} noShadow style={styles.bentoSection}>
                  <Text style={[styles.sectionHeading, { color: textColor }]}>
                    Dokter Bertugas{doctors.length > 1 ? ` (${doctors.length})` : ''}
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
                          <View style={[styles.doctorAvatarBox, { backgroundColor: `${clinic.color}18` }]}>
                            {doc.photoUrl ? (
                              <Image source={{ uri: doc.photoUrl }} style={{ width: 38, height: 38, borderRadius: 19 }} />
                            ) : (
                              <Ionicons name="medkit" size={20} color={clinic.color} />
                            )}
                          </View>
                          <View style={{ flex: 1, gap: 2 }}>
                            <Text style={[styles.doctorItemName, { color: textColor }]}>
                              {doc.fullName}
                            </Text>
                            <Text style={[styles.doctorItemSpeciality, { color: textSecondary }]}>
                              {doc.specialization || doc.title || (doc.licenseNumber ? `SIP: ${doc.licenseNumber}` : 'Dokter Hewan')}
                            </Text>
                          </View>
                          <View style={styles.feeBox}>
                            <Text style={styles.feeLabel}>Biaya Konsultasi</Text>
                            <Text style={[styles.feeValue, { color: clinic.color }]}>
                              {clinic.consultationFee || 'Rp100.000'}
                            </Text>
                          </View>
                        </View>
                      ))}
                    </View>
                  ) : (
                    <View style={styles.doctorItemRow}>
                      <View style={[styles.doctorAvatarBox, { backgroundColor: `${clinic.color}18` }]}>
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
                          {clinic.consultationFee || 'Rp100.000'}
                        </Text>
                      </View>
                    </View>
                  )}
                </BentoCard>

                <BentoCard bg={cardBg} borderColor={borderDefault} radius={20} noShadow style={styles.bentoSection}>
                  <Text style={[styles.sectionHeading, { color: textColor }]}>Fasilitas & Layanan</Text>
                  <View style={styles.facilitiesGrid}>
                    {clinic.facilities && clinic.facilities.length > 0 ? (
                      clinic.facilities.map((fac, idx) => (
                        <View key={idx} style={[styles.facilityCard, { backgroundColor: `${clinic.color}12` }]}>
                          <Ionicons name="checkmark-circle" size={15} color={clinic.color} />
                          <Text style={[styles.facilityText, { color: textColor }]}>{fac}</Text>
                        </View>
                      ))
                    ) : (
                      <Text style={[styles.facilityText, { color: textSecondary }]}>Fasilitas standar fasyankes hewan</Text>
                    )}
                  </View>
                </BentoCard>

                <BentoCard bg={cardBg} borderColor={borderDefault} radius={20} noShadow style={styles.bentoSection}>
                  <Text style={[styles.sectionHeading, { color: textColor }]}>Lokasi & Kontak</Text>
                  <Text style={[styles.addressFull, { color: textSecondary }]}>
                    {clinic.address}, {clinic.city}
                  </Text>
                  <Text style={[styles.hoursFull, { color: textColor }]}>
                    🕒 {clinic.operatingHours || '08:00 - 20:00 WIB'}
                  </Text>
                </BentoCard>

                <Pressable
                  onPress={() => setActiveTab('booking')}
                  style={({ pressed }) => [
                    styles.primaryActionBtn,
                    { backgroundColor: clinic.color },
                    pressed && { opacity: 0.9 }
                  ]}
                >
                  <Text style={styles.primaryActionBtnText}>Lanjut ke Form Reservasi</Text>
                  <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
                </Pressable>
              </View>
            )}

            {/* TAB RESERVASI */}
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
                                borderRadius: 16,
                                padding: 12,
                                backgroundColor: isSelected ? `${clinic.color}10` : cardBg,
                              },
                            ]}
                          >
                            <View style={[styles.doctorAvatarBox, { backgroundColor: `${clinic.color}20` }]}>
                              {doc.photoUrl ? (
                                <Image source={{ uri: doc.photoUrl }} style={{ width: 38, height: 38, borderRadius: 19 }} />
                              ) : (
                                <Ionicons name="medkit" size={20} color={clinic.color} />
                              )}
                            </View>
                            <View style={{ flex: 1, gap: 2 }}>
                              <Text style={[styles.doctorItemName, { color: textColor }]}>
                                {doc.fullName}
                              </Text>
                              <Text style={[styles.doctorItemSpeciality, { color: textSecondary }]}>
                                {doc.specialization || doc.title || (doc.licenseNumber ? `SIP: ${doc.licenseNumber}` : 'Dokter Hewan')}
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

                {/* PILIH TANGGAL (FIXED VISIBILITY & CONTEXT) */}
                <View style={styles.formGroup}>
                  <View style={styles.formGroupHeaderRow}>
                    <Text style={[styles.formLabel, { color: textColor }]}>Pilih Tanggal Kunjungan *</Text>
                    {(() => {
                      const doc = doctors.find((d) => d.id === selectedDoctorId);
                      if (!doc || !doc.schedules || doc.schedules.length === 0) return null;
                      const activeDaysId = doc.schedules.map((s) => {
                        const idx = DAY_NAMES_EN.indexOf(String(s.dayOfWeek).toUpperCase());
                        return idx !== -1 ? DAY_NAMES_ID[idx] : s.dayOfWeek;
                      }).join(', ');
                      return (
                        <Text style={{ fontSize: 11, color: clinic.color, fontFamily: THEME.font.bold }}>
                          Praktik: {activeDaysId}
                        </Text>
                      );
                    })()}
                  </View>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.slotsScroll}>
                    {availableDates.map((item) => {
                      const doc = doctors.find((d) => d.id === selectedDoctorId);
                      const isDoctorWorking = !doc || !doc.schedules || doc.schedules.length === 0 || doc.schedules.some((s) => {
                        const scheduleDay = String(s.dayOfWeek).toUpperCase();
                        return scheduleDay === item.dayOfWeekEn || scheduleDay === item.dayLabel.toUpperCase();
                      });

                      const isSelected = selectedDateStr === item.dateStr;

                      let cardBgColor = cardBg;
                      let cardBorderColor = borderDefault;

                      if (isSelected) {
                        cardBgColor = clinic.color;
                        cardBorderColor = clinic.color;
                      } else if (!isDoctorWorking) {
                        cardBgColor = borderDefault + '20';
                        cardBorderColor = borderDefault + '40';
                      }

                      let textColorForSlot = textColor;
                      if (isSelected) {
                        textColorForSlot = '#FFFFFF';
                      } else if (!isDoctorWorking) {
                        textColorForSlot = textSecondary;
                      }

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
                            {
                              minWidth: 82,
                              paddingVertical: 10,
                              paddingHorizontal: 8,
                              borderRadius: 14,
                              borderWidth: 1,
                              backgroundColor: cardBgColor,
                              borderColor: cardBorderColor,
                              opacity: !isDoctorWorking ? 0.6 : 1,
                            },
                          ]}
                        >
                          <Text
                            style={[
                              styles.slotText,
                              {
                                fontSize: 11,
                                fontFamily: THEME.font.bold,
                                color: textColorForSlot,
                              },
                            ]}
                          >
                            {item.dayLabel}
                          </Text>
                          <Text
                            style={[
                              styles.slotText,
                              {
                                fontSize: 12,
                                marginTop: 2,
                                fontFamily: isSelected ? THEME.font.bold : THEME.font.medium,
                                color: textColorForSlot,
                              },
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
                    style={[styles.formInputMulti, { borderColor: borderDefault, color: textColor, backgroundColor: cardBg }]}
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
                  style={({ pressed }) => [
                    styles.primaryActionBtn,
                    { backgroundColor: clinic.color },
                    pressed && { opacity: 0.9 }
                  ]}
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
                  <BentoCard bg={cardBg} borderColor={clinic.color} radius={20} noShadow style={styles.reviewFormBox}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                      <Ionicons name="sparkles" size={16} color={clinic.color} />
                      <Text style={[styles.reviewFormTitle, { color: textColor }]}>Beri Ulasan Kunjungan</Text>
                    </View>
                    <Text style={[styles.reviewFormSubtitle, { color: textSecondary }]}>
                      Sesi pemeriksaan untuk {eligibleAppointment.petName} telah selesai.
                    </Text>

                    <View style={{ flexDirection: 'row', gap: 8, marginVertical: 12 }}>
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
                      style={({ pressed }) => [
                        styles.submitReviewBtn,
                        { backgroundColor: clinic.color },
                        (pressed || submittingReview) && { opacity: 0.9 }
                      ]}
                    >
                      {submittingReview ? (
                        <ActivityIndicator size="small" color="#FFFFFF" />
                      ) : (
                        <Text style={styles.submitReviewText}>Kirim Ulasan</Text>
                      )}
                    </Pressable>
                  </BentoCard>
                )}

                {loadingReviews ? (
                  <ActivityIndicator size="small" color={clinic.color} style={{ marginVertical: 20 }} />
                ) : reviews.length > 0 ? (
                  <View style={{ gap: 12 }}>
                    {reviews.map((rev) => (
                      <BentoCard key={rev.id} bg={cardBg} borderColor={borderDefault} radius={16} noShadow style={styles.reviewCard}>
                        <View style={styles.reviewCardHeader}>
                          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                            <View style={[styles.reviewAvatar, { backgroundColor: `${clinic.color}18` }]}>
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
                          <View style={[styles.doctorReplyBox, { backgroundColor: `${clinic.color}12`, borderLeftColor: clinic.color }]}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                              <Text style={{ fontSize: 11, fontFamily: THEME.font.bold, color: clinic.color }}>
                                Tanggapan Fasyankes
                              </Text>
                              {rev.doctorRepliedAt ? (
                                <Text style={{ fontSize: 10, color: textSecondary, fontFamily: THEME.font.regular }}>
                                  {new Date(rev.doctorRepliedAt).toLocaleDateString('id-ID', {
                                    day: 'numeric',
                                    month: 'short',
                                    year: 'numeric',
                                  })}
                                </Text>
                              ) : null}
                            </View>
                            <Text style={{ fontSize: 12, color: textColor, lineHeight: 16, fontFamily: THEME.font.regular }}>
                              {rev.doctorReply}
                            </Text>
                          </View>
                        ) : null}
                      </BentoCard>
                    ))}
                  </View>
                ) : (
                  <View style={[styles.emptyReviewBox, { borderColor: borderDefault }]}>
                    <Ionicons name="chatbubbles-outline" size={32} color={textSecondary} />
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
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    maxHeight: SCREEN_HEIGHT * 0.88,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
  },
  modalHandleWrap: { alignItems: 'center', paddingVertical: 12 },
  modalHandleBar: { width: 40, height: 4, borderRadius: 2 },
  modalScroll: { paddingBottom: 56, gap: 16 },
  modalHeaderRow: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  modalAvatar: { width: 60, height: 60, borderRadius: 18, backgroundColor: '#E2E8F0' },
  modalTitle: { fontFamily: THEME.font.bold, fontSize: 18, letterSpacing: -0.3, flex: 1 },
  modalCloseBtn: { padding: 2 },
  modalTagline: { fontFamily: THEME.font.medium, fontSize: 12 },
  modalBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  modalBadgeText: { fontFamily: THEME.font.bold, fontSize: 11 },
  segmentWrap: { flexDirection: 'row', padding: 4, borderRadius: 14 },
  segmentBtn: { flex: 1, paddingVertical: 9, alignItems: 'center', borderRadius: 10 },
  segmentBtnActive: {
    ...Platform.select({
      ios: { shadowColor: '#0F172A', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4 },
      android: { elevation: 2 },
    }),
  },
  segmentText: { fontFamily: THEME.font.bold, fontSize: 12.5 },
  tabContent: { gap: 16 },
  bentoSection: { padding: 16, gap: 10 },
  sectionHeading: { fontFamily: THEME.font.bold, fontSize: 14, letterSpacing: -0.2 },
  doctorItemRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  doctorAvatarBox: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  doctorItemName: { fontFamily: THEME.font.bold, fontSize: 13 },
  doctorItemSpeciality: { fontFamily: THEME.font.medium, fontSize: 11 },
  feeBox: { alignItems: 'flex-end' },
  feeLabel: { fontFamily: THEME.font.medium, fontSize: 10, color: '#64748B' },
  feeValue: { fontFamily: THEME.font.bold, fontSize: 13 },
  facilitiesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  facilityCard: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10 },
  facilityText: { fontFamily: THEME.font.medium, fontSize: 11.5 },
  addressFull: { fontFamily: THEME.font.medium, fontSize: 12, lineHeight: 18 },
  hoursFull: { fontFamily: THEME.font.bold, fontSize: 12 },
  primaryActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 48,
    borderRadius: 14,
    marginTop: 4,
  },
  primaryActionBtnText: { color: '#FFFFFF', fontFamily: THEME.font.bold, fontSize: 14 },
  formGroup: { gap: 8 },
  formGroupHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  formLabel: { fontFamily: THEME.font.bold, fontSize: 13, letterSpacing: -0.1 },
  addPetLink: { fontFamily: THEME.font.bold, fontSize: 12 },
  petPickerScroll: { gap: 10, paddingVertical: 4 },
  petSelectCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    paddingRight: 16,
    borderRadius: 16,
    borderWidth: 1.5,
    gap: 10,
  },
  petSelectAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#E2E8F0' },
  petSelectAvatarFallback: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  petSelectInfo: { gap: 2 },
  petSelectName: { fontFamily: THEME.font.bold, fontSize: 13 },
  petSelectBreed: { fontFamily: THEME.font.medium, fontSize: 11 },
  petCheckBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 4,
  },
  noPetWarningBox: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  noPetWarningText: { fontFamily: THEME.font.medium, fontSize: 12, textAlign: 'center' },
  createPetBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, marginTop: 4 },
  createPetBtnText: { color: '#FFFFFF', fontFamily: THEME.font.bold, fontSize: 11.5 },
  formInputMulti: {
    height: 80,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontFamily: THEME.font.medium,
    fontSize: 13,
    textAlignVertical: 'top',
  },
  serviceChipsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  serviceChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  serviceChipText: { fontFamily: THEME.font.bold, fontSize: 11.5 },
  slotsScroll: { gap: 8, paddingVertical: 2 },
  slotChip: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  slotText: {
    textAlign: 'center',
  },
  timeSlotPill: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, borderWidth: 1 },
  timeSlotText: { fontFamily: THEME.font.bold, fontSize: 12 },
  reviewFormBox: {
    padding: 16,
  },
  reviewFormTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 14,
  },
  reviewFormSubtitle: {
    fontFamily: THEME.font.medium,
    fontSize: 11.5,
  },
  reviewInput: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    fontSize: 12.5,
    fontFamily: THEME.font.medium,
    minHeight: 70,
    textAlignVertical: 'top',
    marginBottom: 12,
  },
  submitReviewBtn: {
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitReviewText: {
    color: '#FFFFFF',
    fontFamily: THEME.font.bold,
    fontSize: 13,
  },
  reviewCard: {
    padding: 14,
    gap: 8,
  },
  reviewCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reviewAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewAvatarText: {
    fontFamily: THEME.font.bold,
    fontSize: 14,
  },
  reviewerName: {
    fontFamily: THEME.font.bold,
    fontSize: 12.5,
  },
  reviewDate: {
    fontFamily: THEME.font.medium,
    fontSize: 10.5,
  },
  reviewStarsWrap: {
    flexDirection: 'row',
    gap: 2,
  },
  reviewComment: {
    fontFamily: THEME.font.regular,
    fontSize: 12,
    lineHeight: 18,
  },
  doctorReplyBox: {
    marginTop: 8,
    padding: 12,
    borderRadius: 10,
    borderLeftWidth: 3,
  },
  emptyReviewBox: {
    padding: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  emptyReviewText: {
    fontFamily: THEME.font.medium,
    fontSize: 12.5,
  },
});
