// apps/mobile/src/app/(tabs)/my-pets.tsx
import React, { useState, useCallback, useMemo } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Modal,
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useAuthStore } from '@/store/useAuthStore';
import { useAlertStore } from '@/store/useAlertStore';

// -- Feature Components --
import MyPetsHeader from '@/features/animal/components/MyPetsHeader';
import PetStatsCard from '@/features/animal/components/PetStatsCard';
import PetSearchAndFilter, { FilterTab } from '@/features/animal/components/PetSearchAndFilter';
import PetEmptyState from '@/features/animal/components/PetEmptyState';
import AdoptedEmptyState from '@/features/animal/components/AdoptedEmptyState';

import UserPetCard from '@/features/animal/components/UserPetCard';
import AdoptedPetCard from '@/features/animal/components/AdoptedPetCard';
import CreatePetBottomSheet from '@/features/animal/components/CreatePetBottomSheet';
import { ThemeColors, PetProfile } from '@/features/animal/types';
import { usePets } from '@/features/animal/hooks/usePets';
import { animalApi } from '@/features/animal/services/animalApi';

export default function MyPetsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const user = useAuthStore((state) => state.user);
  const showAlert = useAlertStore((state) => state.showAlert);
  const hideAlert = useAlertStore((state) => state.hideAlert);

  const [activeTab, setActiveTab] = useState<FilterTab>('ALL');
  const [isCreateModalVisible, setIsCreateModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // ── Hook My Pets: Ambil data hewan & status loading ──────────
  const { pets, loading, refreshing, refresh, createPetWithPhotos } = usePets({
    isMyPetsOnly: true,
    search: searchQuery.trim().length > 0 ? searchQuery.trim() : undefined,
  });

  // ── Theme Tokens ─────────────────────────────────────────────
  const cardShadow = {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  };

  const themeColors: ThemeColors = {
    background: useThemeColor({}, 'background'),
    text: useThemeColor({}, 'text'),
    textSecondary: useThemeColor({}, 'textSecondary'),
    cardBg: useThemeColor({}, 'card'),
    border: useThemeColor({}, 'border'),
    borderDefault: useThemeColor({}, 'border'),
    divider: useThemeColor({}, 'divider'),
    primaryTint: useThemeColor({}, 'tint'),
    primaryMint: useThemeColor({}, 'tint'),
    accent: useThemeColor({}, 'accent'),
    success: useThemeColor({}, 'success'),
    info: useThemeColor({}, 'info'),
    genderMale: useThemeColor({}, 'genderMale'),
    genderFemale: useThemeColor({}, 'genderFemale'),
    subtleBgPrimary: useThemeColor({}, 'subtleBgPrimary'),
    subtleBgSuccess: useThemeColor({}, 'subtleBgSuccess'),
    subtleBgWarning: useThemeColor({}, 'subtleBgWarning'),
    subtleBgAccent: useThemeColor({}, 'subtleBgAccent'),
    subtleBgInfo: useThemeColor({}, 'subtleBgInfo'),
    subtleTextAccent: useThemeColor({}, 'subtleTextAccent'),
    subtleTextSuccess: useThemeColor({}, 'subtleTextSuccess'),
    subtleTextWarning: useThemeColor({}, 'warning'),
    subtleTextInfo: useThemeColor({}, 'subtleTextInfo'),
  };

  // ── Pemisahan Hewan Berdasarkan Status ────────────────────────
  const registeredPets = useMemo(() => {
    return pets.filter((p) => !p.shelterId && p.status !== 'ADOPTED');
  }, [pets]);

  const adoptedPets = useMemo(() => {
    return pets.filter((p) => Boolean(p.shelterId) || p.status === 'ADOPTED');
  }, [pets]);

  const filteredReg = useMemo(() => {
    return registeredPets.filter(
      (p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.breed?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.microchipId?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [registeredPets, searchQuery]);

  const filteredAdo = useMemo(() => {
    return adoptedPets.filter(
      (a) =>
        a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.breed?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [adoptedPets, searchQuery]);

  const totalPetsCount = registeredPets.length + adoptedPets.length;

  const handleCreatePetSubmit = useCallback(
    async (formData: any) => {
      try {
        const { images, ...payload } = formData;
        await createPetWithPhotos(payload, images || []);
        setIsCreateModalVisible(false);
      } catch (error) {
        console.error('Failed to submit pet listing:', error);
      }
    },
    [createPetWithPhotos]
  );

  const confirmDeletePet = (pet: PetProfile) => {
    showAlert({
      type: 'warning',
      title: 'HAPUS PROFIL',
      message: `Apakah Anda yakin ingin menghapus profil paspor ${pet.name}? Data yang dihapus tidak dapat dipulihkan.`,
      buttons: [
        {
          text: 'Ya, Hapus',
          variant: 'danger',
          onPress: async () => {
            hideAlert();
            try {
              await animalApi.deletePet(pet.id);
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              refresh();
            } catch (err: any) {
              showAlert({
                type: 'error',
                title: 'GAGAL MENGHAPUS',
                message: err?.response?.data?.message || 'Gagal menghapus profil hewan.',
                buttons: [{ text: 'OK', variant: 'primary', onPress: hideAlert }],
              });
            }
          },
        },
        {
          text: 'Batal',
          variant: 'cancel',
          onPress: hideAlert,
        },
      ],
    });
  };

  const handleOptionsPress = (pet: PetProfile) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    showAlert({
      type: 'info',
      title: pet.name.toUpperCase(),
      message: `Pilih aksi kelola untuk profil ${pet.name}:`,
      buttons: [
        {
          text: 'Lihat Paspor Lengkap',
          variant: 'primary',
          onPress: () => {
            hideAlert();
            router.push(`/pet/${pet.id}/passport` as any);
          },
        },
        {
          text: 'Rekam Medis & Vaksin',
          variant: 'secondary',
          onPress: () => {
            hideAlert();
            router.push(`/pet/${pet.id}/medical-log` as any);
          },
        },
        {
          text: 'Edit Informasi',
          variant: 'secondary',
          onPress: () => {
            hideAlert();
            router.push(`/pet/${pet.id}/edit` as any);
          },
        },
        {
          text: 'Hapus Profil Hewan',
          variant: 'danger',
          onPress: () => {
            hideAlert();
            confirmDeletePet(pet);
          },
        },
        {
          text: 'Tutup',
          variant: 'cancel',
          onPress: hideAlert,
        },
      ],
    });
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: themeColors.background }]}
      edges={['top', 'left', 'right']}
    >
      {/* ── Top Header Bar ── */}
      <MyPetsHeader
        colors={themeColors}
        onAddPress={() => {
          Haptics.selectionAsync();
          setIsCreateModalVisible(true);
        }}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 100 }]}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor={themeColors.primaryTint}
          />
        }
      >
        {/* ── Visual Analytics & Metric Cards ── */}
        <PetStatsCard
          totalPets={totalPetsCount}
          registeredPetsCount={registeredPets.length}
          adoptedPetsCount={adoptedPets.length}
          colors={themeColors}
          cardShadow={cardShadow}
          onPressCard={(type) => {
            Haptics.selectionAsync();
            setActiveTab(type);
          }}
        />

        {/* ── Search & Modern Segmented Control ── */}
        <PetSearchAndFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeTab={activeTab}
          onTabChange={(tab) => {
            Haptics.selectionAsync();
            setActiveTab(tab);
          }}
          colors={themeColors}
          cardShadow={cardShadow}
        />

        {/* ── Loading Skeleton / Indicator State ── */}
        {loading && !refreshing ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={themeColors.primaryTint} />
            <Text style={[styles.loadingText, { color: themeColors.textSecondary }]}>
              Menyelaraskan paspor anabul...
            </Text>
          </View>
        ) : (
          <>
            {/* ── Section: Registered Pets ── */}
            {(activeTab === 'ALL' || activeTab === 'REGISTERED') && filteredReg.length > 0 && (
              <View style={styles.sectionContainer}>
                <View style={styles.sectionHeader}>
                  <View style={styles.sectionTitleRow}>
                    <Ionicons name="paw" size={16} color={themeColors.primaryTint} />
                    <Text style={[styles.sectionTitle, { color: themeColors.text }]}>
                      Hewan Peliharaan Saya
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.sectionBadge,
                      { backgroundColor: themeColors.subtleBgPrimary },
                    ]}
                  >
                    <Text style={[styles.sectionBadgeText, { color: themeColors.primaryTint }]}>
                      {filteredReg.length} Paspor
                    </Text>
                  </View>
                </View>

                {filteredReg.map((pet) => (
                  <UserPetCard
                    key={pet.id}
                    pet={pet}
                    colors={themeColors}
                    onPress={() => router.push(`/pet/${pet.id}` as any)}
                    onQuickLog={() => router.push(`/pet/${pet.id}/medical-log` as any)}
                    onMorePress={() => handleOptionsPress(pet)}
                  />
                ))}
              </View>
            )}

            {/* ── Section: Adopted Pets ── */}
            {(activeTab === 'ALL' || activeTab === 'ADOPTED') && filteredAdo.length > 0 && (
              <View style={styles.sectionContainer}>
                <View style={styles.sectionHeader}>
                  <View style={styles.sectionTitleRow}>
                    <Ionicons name="heart" size={16} color={themeColors.info} />
                    <Text style={[styles.sectionTitle, { color: themeColors.text }]}>
                      Teman Adopsi
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.sectionBadge,
                      { backgroundColor: themeColors.subtleBgInfo },
                    ]}
                  >
                    <Text style={[styles.sectionBadgeText, { color: themeColors.subtleTextInfo }]}>
                      {filteredAdo.length} Adopsi
                    </Text>
                  </View>
                </View>

                {filteredAdo.map((pet) => (
                  <AdoptedPetCard
                    key={pet.id}
                    pet={{
                      ...pet,
                      shelterName: pet.shelterName || 'Shelter Mitra',
                      adoptionCertId: `#${pet.id.slice(0, 8).toUpperCase()}`,
                      adoptionDate: new Date(pet.createdAt).toLocaleDateString('id-ID'),
                      isNeutered: false,
                      passportActive: true,
                    }}
                    colors={themeColors}
                    onPress={() => router.push(`/pet/${pet.id}` as any)}
                    onViewCertPress={() => router.push(`/pet/${pet.id}/passport` as any)}
                  />
                ))}
              </View>
            )}

            {/* ── Fallback Khusus: Tab Adopsi Kosong ── */}
            {activeTab === 'ADOPTED' && filteredAdo.length === 0 && searchQuery.length === 0 && (
              <View style={styles.emptyContainer}>
                <AdoptedEmptyState colors={themeColors} />
              </View>
            )}

            {/* ── Fallback Khusus: Tab Registered Kosong ── */}
            {activeTab === 'REGISTERED' && filteredReg.length === 0 && searchQuery.length === 0 && (
              <View style={styles.emptyContainer}>
                <PetEmptyState type="no-pets" colors={themeColors} />
              </View>
            )}

            {/* ── Fallback: Pencarian Tidak Ditemukan ── */}
            {searchQuery.length > 0 &&
              filteredReg.length === 0 &&
              filteredAdo.length === 0 && (
                <View style={styles.emptyContainer}>
                  <PetEmptyState type="not-found" colors={themeColors} />
                </View>
              )}

            {/* ── Fallback: Belum Ada Hewan Sama Sekali di Tab ALL ── */}
            {activeTab === 'ALL' && totalPetsCount === 0 && searchQuery.length === 0 && (
              <View style={styles.emptyContainer}>
                <PetEmptyState type="no-pets" colors={themeColors} />
              </View>
            )}
          </>
        )}
      </ScrollView>

      {/* ── Modal Add / Register Pet Bottom Sheet ── */}
      <Modal visible={isCreateModalVisible} animationType="slide" transparent={true}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.modalOverlay}
        >
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={() => setIsCreateModalVisible(false)}
          />
          <CreatePetBottomSheet
            onSubmit={handleCreatePetSubmit}
            onClose={() => setIsCreateModalVisible(false)}
          />
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 4,
  },
  loadingContainer: {
    paddingVertical: 60,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    fontFamily: THEME.font.medium,
    fontSize: 13,
  },
  sectionContainer: {
    paddingHorizontal: THEME.container.padding,
    marginTop: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  sectionTitle: {
    fontFamily: THEME.font.bold,
    fontSize: 16,
    letterSpacing: -0.3,
  },
  sectionBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: THEME.border.pillRadius,
    alignItems: 'center',
  },
  sectionBadgeText: {
    fontFamily: THEME.font.bold,
    fontSize: 11,
  },
  emptyContainer: {
    paddingHorizontal: THEME.container.padding,
    marginTop: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    justifyContent: 'flex-end',
    zIndex: 9999,
  },
});
