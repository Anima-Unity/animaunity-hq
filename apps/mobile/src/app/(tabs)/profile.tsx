import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Hooks
import { useProfileScreen } from '@/features/profile/hooks/useProfileScreen';
import { useAvatarUpload } from '@/features/profile/hooks/useAvatarUpload';
import { useThemeColor } from '@/hooks/useThemeColor'; // ✅ Tambahkan import ini

// Components
import { ProfileHeader } from '@/features/profile/components/ProfileHeader';
import { ProfileHeroCard } from '@/features/profile/components/ProfileHeroCard';
import { ProfileAboutSection } from '@/features/profile/components/ProfileAboutSection';
import { ProfileImpactSection } from '@/features/profile/components/ProfileImpactSection';
import { ProfileAdminSection } from '@/features/profile/components/ProfileAdminSection';
import { ProfileActivitySection } from '@/features/profile/components/ProfileActivitySection';
import { ProfileSignOutButton } from '@/features/profile/components/ProfileSignOutButton';

export default function ProfileScreen() {
  // ✅ Ambil warna background dinamis mengikuti tema
  const bgColor = useThemeColor({}, 'background');

  const { 
    displayData, 
    isFetchingMe, 
    mfaEnabled, 
    handleLogout, 
    handleMfaMenuPress, 
    handleSettingsPress 
  } = useProfileScreen();

  const { avatarUploading, handleAvatarPress } = useAvatarUpload();

  return (
    // ✅ Terapkan bgColor dinamis di sini
    <SafeAreaView style={[styles.container, { backgroundColor: bgColor }]}>
      <ProfileHeader onSettingsPress={handleSettingsPress} />
      
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent}
      >
        <ProfileHeroCard 
          displayData={displayData} 
          isFetchingMe={isFetchingMe} 
          avatarUploading={avatarUploading} 
          onAvatarPress={handleAvatarPress} 
        />
        
        <ProfileAboutSection displayData={displayData} />
        
        {/* Pastikan kode ProfileImpactSection yang baru sudah Anda save di file-nya */}
        <ProfileImpactSection />
        
        <ProfileAdminSection displayData={displayData} />
        
        <ProfileActivitySection 
          mfaEnabled={mfaEnabled} 
          onMfaPress={handleMfaMenuPress} 
        />
        
        <ProfileSignOutButton onLogout={handleLogout} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    // backgroundColor: PALETTE.paper  <-- ❌ Hapus warna statis ini
  },
  scrollContent: { 
    padding: 16, 
    paddingBottom: 140, 
    gap: 24, // ✅ Tambahkan ini: Memberikan jarak otomatis 24px antar setiap section agar tidak mepet!
  },
});
