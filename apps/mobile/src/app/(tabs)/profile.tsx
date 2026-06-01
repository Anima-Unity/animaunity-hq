import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Constants
import { PALETTE } from '@/constants/Colors';

// Hooks
import { useProfileScreen } from '@/features/profile/hooks/useProfileScreen';
import { useAvatarUpload } from '@/features/profile/hooks/useAvatarUpload';

// Components
import { ProfileHeader } from '@/features/profile/components/ProfileHeader';
import { ProfileHeroCard } from '@/features/profile/components/ProfileHeroCard';
import { ProfileAboutSection } from '@/features/profile/components/ProfileAboutSection';
import { ProfileImpactSection } from '@/features/profile/components/ProfileImpactSection';
import { ProfileAdminSection } from '@/features/profile/components/ProfileAdminSection';
import { ProfileActivitySection } from '@/features/profile/components/ProfileActivitySection';
import { ProfileSignOutButton } from '@/features/profile/components/ProfileSignOutButton';

export default function ProfileScreen() {
  // 1. Ekstrak state dan actions dari custom hooks
  const { 
    displayData, 
    isFetchingMe, 
    mfaEnabled, 
    handleLogout, 
    handleMfaMenuPress, 
    handleSettingsPress 
  } = useProfileScreen();

  const { avatarUploading, handleAvatarPress } = useAvatarUpload();

  // 2. Render UI dengan komposisi komponen
  return (
    <SafeAreaView style={styles.container}>
      {/* Header dengan tombol Settings */}
      <ProfileHeader onSettingsPress={handleSettingsPress} />
      
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent}
      >
        {/* Kartu Profil Utama + Avatar Upload */}
        <ProfileHeroCard 
          displayData={displayData} 
          isFetchingMe={isFetchingMe} 
          avatarUploading={avatarUploading} 
          onAvatarPress={handleAvatarPress} 
        />
        
        {/* Tentang Saya (Bio, Phone, Gender, dll) */}
        <ProfileAboutSection displayData={displayData} />
        
        {/* Statistik Dampak (Rescues, Adoptions, Donated) */}
        <ProfileImpactSection />
        
        {/* Panel Admin (Hanya muncul jika role === 'admin' di dalam komponen) */}
        <ProfileAdminSection displayData={displayData} />
        
        {/* Aktivitas (MFA, Appointments, Donations, Terms) */}
        <ProfileActivitySection 
          mfaEnabled={mfaEnabled} 
          onMfaPress={handleMfaMenuPress} 
        />
        
        {/* Tombol Sign Out */}
        <ProfileSignOutButton onLogout={handleLogout} />
      </ScrollView>
    </SafeAreaView>
  );
}

// Styles khusus untuk wrapper Screen
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: PALETTE.paper 
  },
  scrollContent: { 
    padding: 16, 
    paddingBottom: 140 // Memberi ruang untuk Floating Tab Bar di bawah
  },
});