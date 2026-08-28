import React, { useState, useCallback, useMemo } from 'react';
import { StyleSheet, View, Text, ScrollView, Modal, KeyboardAvoidingView, Platform, RefreshControl, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

// -- Import Components yang baru dibuat --
import MyPetsHeader from '@/features/animal/components/MyPetsHeader';
import PetStatsCard from '@/features/animal/components/PetStatsCard';
import PetSearchAndFilter, { FilterTab } from '@/features/animal/components/PetSearchAndFilter';
import PetEmptyState from '@/features/animal/components/PetEmptyState';

import UserPetCard from '@/features/animal/components/UserPetCard';
import AdoptedPetCard from '@/features/animal/components/AdoptedPetCard';
import CreatePetBottomSheet from '@/features/animal/components/CreatePetBottomSheet';
import { ThemeColors } from '@/features/animal/types';

export default function MyPetsScreen() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<FilterTab>('ALL');
  const [isCreateModalVisible, setIsCreateModalVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // ── Theme Tokens ─────────────────────────────────────────────
  const cardShadow = useThemeColor({}, 'text') && {
    shadowColor: THEME.shadow.lightColor,
    shadowOffset: THEME.shadow.iosOffset,
    shadowOpacity: THEME.shadow.opacity,
    shadowRadius: THEME.shadow.radius,
    elevation: THEME.shadow.amount,
  };

  const themeColors: ThemeColors = {
    background: useThemeColor({}, 'background'),
    text: useThemeColor({}, 'text'),
    textSecondary: useThemeColor({}, 'textSecondary'),
    cardBg: useThemeColor({}, 'card'),
    border: useThemeColor({}, 'border'),
    divider: useThemeColor({}, 'divider'),
    primaryTint: useThemeColor({}, 'tint'),
    primaryMint: useThemeColor({}, 'tint'), // alias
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

  // Mock Data
  const [registeredPets] = useState([
    { id: 'r1', userId: 'u1', name: 'Milo', species: 'DOG', breed: 'Golden Retriever', ageMonths: 28, gender: 'MALE' as const, status: 'REGISTERED' as const, weightKg: 24.5, microchipId: '985141000123456', vaccinationStatus: 'UP_TO_DATE' as const, nextVetVisit: '12 Oct', medicalAlert: 'Seafood allergy', photoPath: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&q=80', createdAt: '', updatedAt: '' }
  ]);
  const [adoptedPets] = useState([
    { id: 'a1', userId: 'u1', shelterId: 's1', name: 'Luna', species: 'CAT', breed: 'Persian Domestic', ageMonths: 14, gender: 'FEMALE' as const, status: 'ADOPTED' as const, shelterName: 'Jakarta Pet Rescue', adoptionCertId: 'CERT-2023-9901', adoptionDate: '14 Nov 2023', isNeutered: true, microchipId: '985141000777888', passportActive: true, photoPath: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300&q=80', createdAt: '', updatedAt: '' },
    { id: 'a2', userId: 'u1', shelterId: 's2', name: 'Rocky', species: 'DOG', breed: 'German Shepherd Mix', ageMonths: 22, gender: 'MALE' as const, status: 'ADOPTED' as const, shelterName: 'Hope Animal Rescue', adoptionCertId: 'CERT-2024-0012', adoptionDate: '02 Feb 2024', isNeutered: true, microchipId: '985141000333222', passportActive: true, photoPath: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=300&q=80', createdAt: '', updatedAt: '' }
  ]);

  const filteredReg = useMemo(() => registeredPets.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())), [registeredPets, searchQuery]);
  const filteredAdo = useMemo(() => adoptedPets.filter(a => a.name.toLowerCase().includes(searchQuery.toLowerCase())), [adoptedPets, searchQuery]);

  const totalPets = registeredPets.length + adoptedPets.length;

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]} edges={['top', 'left', 'right']}>
      
      <MyPetsHeader colors={themeColors} onAddPress={() => setIsCreateModalVisible(true)} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={themeColors.primaryTint} />}>
        
        <PetStatsCard totalPets={totalPets} registeredPetsCount={registeredPets.length} adoptedPetsCount={adoptedPets.length} colors={themeColors} cardShadow={cardShadow} />

        <PetSearchAndFilter searchQuery={searchQuery} onSearchChange={setSearchQuery} activeTab={activeTab} onTabChange={setActiveTab} colors={themeColors} cardShadow={cardShadow} />

        {/* ── Section: Self Registered ────────────────── */}
        {(activeTab === 'ALL' || activeTab === 'REGISTERED') && filteredReg.length > 0 && (
          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: themeColors.text }]}>My Registered Pets</Text>
              <View style={[styles.sectionBadge, { backgroundColor: themeColors.subtleBgPrimary }]}>
                <Text style={[styles.sectionBadgeText, { color: themeColors.primaryTint }]}>{filteredReg.length}</Text>
              </View>
            </View>
            {filteredReg.map((pet) => (
              <UserPetCard key={pet.id} pet={pet} colors={themeColors} onPress={() => router.push(`/pet/${pet.id}` as any)} onQuickLog={() => {}} />
            ))}
          </View>
        )}

        {/* ── Section: Adopted Pets ────────────────────────── */}
        {(activeTab === 'ALL' || activeTab === 'ADOPTED') && filteredAdo.length > 0 && (
          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: themeColors.text }]}>Adopted Companions</Text>
              <View style={[styles.sectionBadge, { backgroundColor: themeColors.subtleBgInfo }]}>
                <Text style={[styles.sectionBadgeText, { color: themeColors.subtleTextInfo }]}>{filteredAdo.length}</Text>
              </View>
            </View>
            {filteredAdo.map((pet) => (
              <AdoptedPetCard key={pet.id} pet={pet} colors={themeColors} onPress={() => router.push(`/pet/${pet.id}` as any)} onViewCertPress={() => {}} />
            ))}
          </View>
        )}

        {/* ── Empty states ──────────────────────────────────── */}
        {searchQuery.length > 0 && filteredReg.length === 0 && filteredAdo.length === 0 && (
          <PetEmptyState type="not-found" colors={themeColors} />
        )}
        {totalPets === 0 && searchQuery.length === 0 && (
          <PetEmptyState type="no-pets" colors={themeColors} />
        )}

      </ScrollView>

      {/* ── Modal Bottom Sheet Form ──────────────────────────── */}
      <Modal visible={isCreateModalVisible} animationType="slide" transparent={true}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalOverlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setIsCreateModalVisible(false)} />
          <CreatePetBottomSheet colors={themeColors} onClose={() => setIsCreateModalVisible(false)} />
        </KeyboardAvoidingView>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingTop: THEME.spacing.xs, paddingBottom: 100 },
  sectionContainer: { paddingHorizontal: THEME.container.padding, marginTop: THEME.spacing.lg },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: THEME.spacing.sm + THEME.spacing.xs },
  sectionTitle: { fontFamily: THEME.font.bold, fontSize: 15, letterSpacing: -0.2 },
  sectionBadge: { minWidth: 22, paddingHorizontal: 6, paddingVertical: 2, borderRadius: THEME.border.pillRadius, alignItems: 'center' },
  sectionBadgeText: { fontFamily: THEME.font.bold, fontSize: 11 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end', zIndex: 9999 },
});
