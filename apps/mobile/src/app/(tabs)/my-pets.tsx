import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  Pressable, 
  Modal, 
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

import RegisteredPetCard from '@/features/animal/components/RegisteredPetCard';
import AdoptionMatchCard from '@/features/animal/components/AdoptionMatchCard';
import CreatePetBottomSheet from '@/features/animal/components/CreatePetBottomSheet';
import AdoptionInquiryBottomSheet from '@/features/animal/components/AdoptionInquiryBottomSheet';
import { PetProfile, AdoptionListing, ThemeColors } from '@/features/animal/types';

export default function DashboardScreen() {
  const router = useRouter();
  const appBackground = useThemeColor({}, 'background');
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const primaryTint = useThemeColor({}, 'tint');
  const accentColor = useThemeColor({}, 'accent');
  const successColor = useThemeColor({}, 'success');
  const infoColor = useThemeColor({}, 'info');
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');
  const subtleBgInfo = useThemeColor({}, 'subtleBgInfo');

  const [isCreateModalVisible, setIsCreateModalVisible] = useState(false);
  const [selectedAdoptionForInquiry, setSelectedAdoptionForInquiry] = useState<AdoptionListing | null>(null);
  const [activeTab, setActiveTab] = useState<'My Pets' | 'Adoption' | 'Health Hub'>('My Pets');

  const themeColors: ThemeColors = {
    background: appBackground,
    text: textColor,
    textSecondary: textSecondary,
    cardBg: cardBg,
    border: borderDefault,
    primaryTint: primaryTint,
    primaryMint: primaryTint,
    accent: accentColor,
    success: successColor,
    info: infoColor,
    subtleBgPrimary: subtleBgPrimary,
    subtleBgSuccess: subtleBgSuccess,
    subtleBgAccent: subtleBgAccent,
    subtleBgInfo: subtleBgInfo,
  };

  const [pets, setPets] = useState<PetProfile[]>([
    {
      id: '1',
      name: 'Milo',
      species: 'DOG',
      breed: 'Golden Retriever',
      ownershipStatus: 'Registered',
      gender: 'Male',
      microchipNumber: '882-901-X',
      ageDisplay: '2 Years',
      photoUri: 'https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=300&auto=format&fit=crop',
      medicalRecord: {
        vaccinationStatus: 'Up-to-Date',
        weight: 28.5,
        nextVeterinaryVisit: 'Oct 12, 2026',
      },
    },
    {
      id: '2',
      name: 'Luna',
      species: 'CAT',
      breed: 'Persian Domestic',
      ownershipStatus: 'Registered',
      gender: 'Female',
      microchipNumber: '104-773-Y',
      ageDisplay: '1 Year',
      photoUri: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=300&auto=format&fit=crop',
      medicalRecord: {
        vaccinationStatus: 'Pending',
        weight: 4.2,
        nextVeterinaryVisit: 'Jul 24, 2026',
      },
    },
  ]);

  const [adoptions] = useState<AdoptionListing[]>([
    {
      id: 'a1',
      name: 'Rocky',
      species: 'DOG',
      breed: 'German Shepherd Mix',
      gender: 'Male',
      ageDisplay: '1.5 Years',
      isUrgentAdoption: true,
      compatibilityScore: 92,
      photoUri: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?q=80&w=300&auto=format&fit=crop',
      characteristics: ['Friendly', 'Energetic', 'Vaccinated'],
    },
  ]);

  const handleAddNewPet = (newPetData: any) => {
    const formattedPet: PetProfile = {
      id: String(Date.now()),
      name: newPetData.name || 'New Pet',
      species: (newPetData.species || 'DOG').toUpperCase(),
      breed: newPetData.breed || 'Mixed Breed',
      ownershipStatus: 'Registered',
      gender: newPetData.gender || 'Male',
      microchipNumber: newPetData.microchipId || '888-000-Z',
      ageDisplay: newPetData.age ? `${newPetData.age} Years` : '1 Year',
      photoUri: newPetData.photoUri || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=300&auto=format&fit=crop',
      medicalRecord: {
        vaccinationStatus: newPetData.vaccinationStatus || 'Pending',
        weight: parseFloat(newPetData.weight) || 5.0,
        nextVeterinaryVisit: newPetData.nextVetDate || 'N/A',
      },
    };
    setPets([formattedPet, ...pets]);
    setIsCreateModalVisible(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const scheduleReminder = (petName: string, dateString: string) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert(
      "Reminder Set", 
      `Pengingat untuk ${petName} pada tanggal ${dateString} berhasil dicatat!`
    );
  };

  const listData = activeTab === 'Adoption' ? adoptions : pets;

  const renderHeader = () => (
    <>
      <View style={styles.tabSelectorRow}>
        {[
          { key: 'My Pets', icon: 'paw' },
          { key: 'Adoption', icon: 'heart-outline' },
          { key: 'Health Hub', icon: 'pulse' },
        ].map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <Pressable
              key={tab.key}
              onPress={() => {
                Haptics.selectionAsync();
                setActiveTab(tab.key as any);
              }}
              style={[
                styles.tabItem,
                { backgroundColor: isActive ? primaryTint : cardBg, borderColor: borderDefault },
              ]}
            >
              <Ionicons 
                name={tab.icon as any} 
                size={14} 
                color={isActive ? '#FFFFFF' : textSecondary} 
              />
              <Text style={[styles.tabText, { color: isActive ? '#FFFFFF' : textSecondary }]}>
                {tab.key}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>
          {activeTab === 'My Pets' ? 'Registered Ecosystem' : activeTab === 'Adoption' ? 'Adoption Matches' : 'Health Hub & Telemetry'}
        </Text>
        <Text style={[styles.sectionCount, { color: textSecondary }]}>
          {listData.length} {activeTab === 'Adoption' ? 'Available' : 'Total'}
        </Text>
      </View>
    </>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
      
      {/* Top Header */}
      <View style={[styles.header, { borderBottomColor: borderDefault }]}>
        <View style={styles.headerTitleWrap}>
          <View style={styles.statusRow}>
            <View style={[styles.statusDotWrapper, { backgroundColor: themeColors.subtleBgSuccess }]}>
              <View style={[styles.statusDot, { backgroundColor: themeColors.success }]} />
            </View>
            <Text style={[styles.sysTag, { color: primaryTint }]}>ANIMA UNITY</Text>
          </View>
          <Text style={[styles.headerTitle, { color: textColor }]}>Dashboard</Text>
        </View>

        <Pressable 
          style={({ pressed }) => [
            styles.newPetButton,
            { backgroundColor: primaryTint },
            pressed && styles.controlPressed
          ]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            setIsCreateModalVisible(true);
          }}
        >
          <Ionicons name="add" size={16} color="#FFFFFF" />
          <Text style={styles.newPetButtonText}>New Pet</Text>
        </Pressable>
      </View>

      {/* FlatList — single column across all tabs, consistent with community's feed layout */}
      <FlatList
        data={listData}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={
          <Text style={[styles.emptyText, { color: textColor }]}>No profiles found in this category.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.feedCardSpacing}>
            {activeTab === 'My Pets' ? (
              <RegisteredPetCard 
                pet={item as PetProfile} 
                colors={themeColors} 
                onPress={() => {
                  Haptics.selectionAsync();
                  router.push(`/pet/${item.id}` as any);
                }}
              />
            ) : activeTab === 'Adoption' ? (
              <AdoptionMatchCard
                item={item as AdoptionListing}
                colors={themeColors}
                onPress={() => setSelectedAdoptionForInquiry(item as AdoptionListing)}
              />
            ) : (
              /* Health Hub Card — same avatarFrame + tagPill grammar as other pet cards */
              <View style={[styles.healthCard, { backgroundColor: cardBg, borderColor: borderDefault }]}>
                <View style={styles.healthTopRow}>
                  <View style={styles.healthIdentity}>
                    <View style={[styles.avatarFrame, { borderColor: borderDefault }]}>
                      <Image source={{ uri: (item as PetProfile).photoUri }} style={styles.avatarImg} />
                    </View>
                    <View style={styles.healthInfo}>
                      <Text style={[styles.healthPetName, { color: textColor }]}>{(item as PetProfile).name}</Text>
                      <Text style={[styles.healthDetail, { color: textSecondary }]}>
                        Next Vet: {(item as PetProfile).medicalRecord.nextVeterinaryVisit}
                      </Text>
                    </View>
                  </View>
                </View>
                <Pressable 
                  style={[styles.reminderBtn, { backgroundColor: subtleBgInfo }]}
                  onPress={() => scheduleReminder((item as PetProfile).name, (item as PetProfile).medicalRecord.nextVeterinaryVisit)}
                >
                  <Ionicons name="notifications-outline" size={15} color={infoColor} />
                  <Text style={[styles.reminderText, { color: infoColor }]}>Remind Me</Text>
                </Pressable>
              </View>
            )}
          </View>
        )}
      />

      {/* Modal Form Create Pet */}
      <Modal
        visible={isCreateModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsCreateModalVisible(false)}
      >
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
          style={styles.modalOverlay}
        >
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setIsCreateModalVisible(false)} />
          <CreatePetBottomSheet 
            onSubmit={handleAddNewPet} 
            onClose={() => setIsCreateModalVisible(false)} 
          />
        </KeyboardAvoidingView>
      </Modal>

      {/* Modal Adoption Inquiry */}
      <Modal
        visible={!!selectedAdoptionForInquiry}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectedAdoptionForInquiry(null)}
      >
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
          style={styles.modalOverlay}
        >
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setSelectedAdoptionForInquiry(null)} />
          {selectedAdoptionForInquiry && (
            <AdoptionInquiryBottomSheet 
              petName={selectedAdoptionForInquiry.name}
              petBreed={selectedAdoptionForInquiry.breed}
              petPhotoUri={selectedAdoptionForInquiry.photoUri}
              onClose={() => setSelectedAdoptionForInquiry(null)} 
            />
          )}
        </KeyboardAvoidingView>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingBottom: 130 }, 
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 24, 
    paddingTop: 8, 
    paddingBottom: 16, 
    borderBottomWidth: 1 
  },
  headerTitleWrap: { flex: 1 },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 2 },
  statusDotWrapper: {
    width: 14,
    height: 14,
    borderRadius: 7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  sysTag: { fontFamily: THEME.font.bold, fontSize: 11, letterSpacing: 0.1, textTransform: 'uppercase' },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 22, letterSpacing: -0.4 },
  
  newPetButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    height: 36, 
    paddingHorizontal: 16, 
    borderRadius: THEME.border.pillRadius, 
    gap: 4 
  },
  newPetButtonText: { color: '#FFFFFF', fontSize: 12, fontFamily: THEME.font.bold },
  controlPressed: { opacity: 0.7 },

  tabSelectorRow: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 8,
    marginVertical: 16,
  },
  tabItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: THEME.border.smallRadius + 2,
    borderWidth: 1,
  },
  tabText: { fontSize: 12, fontFamily: THEME.font.bold },
  
  sectionHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 12, 
    paddingHorizontal: 24 
  },
  sectionTitle: { fontFamily: THEME.font.bold, fontSize: 16, letterSpacing: -0.2 },
  sectionCount: { fontFamily: THEME.font.medium, fontSize: 12 },
  
  feedCardSpacing: { marginBottom: 12, paddingHorizontal: 24 },
  
  emptyText: { fontFamily: THEME.font.regular, fontSize: 14, opacity: 0.6, marginTop: 16, textAlign: 'center' },
  
  healthCard: {
    borderRadius: THEME.border.radius,
    borderWidth: 1,
    padding: 14,
    gap: 12,
  },
  healthTopRow: { flexDirection: 'row' },
  healthIdentity: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  avatarFrame: {
    width: 44,
    height: 44,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
  },
  avatarImg: { width: '100%', height: '100%' },
  healthInfo: { marginLeft: 10, flex: 1 },
  healthPetName: { fontSize: 15, fontFamily: THEME.font.bold, letterSpacing: -0.2 },
  healthDetail: { fontSize: 12, fontFamily: THEME.font.regular, marginTop: 2 },
  reminderBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 9,
    borderRadius: THEME.border.smallRadius,
    gap: 6,
  },
  reminderText: { fontSize: 12, fontFamily: THEME.font.bold },

  modalOverlay: { 
    flex: 1, 
    backgroundColor: 'rgba(0, 0, 0, 0.6)', 
    justifyContent: 'flex-end' 
  },
});
