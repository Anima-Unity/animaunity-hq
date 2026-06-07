import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Hooks
import { useProfileScreen } from '@/features/profile/hooks/useProfileScreen';
import { useAvatarUpload } from '@/features/profile/hooks/useAvatarUpload';
import { useThemeColor } from '@/hooks/useThemeColor';

// Constants
import { THEME } from '@/constants/Theme';

// Components
import { ProfileHeader } from '@/features/profile/components/ProfileHeader';
import { ProfileHeroCard } from '@/features/profile/components/ProfileHeroCard';
import { ProfileAboutSection } from '@/features/profile/components/ProfileAboutSection';
import { ProfileImpactSection } from '@/features/profile/components/ProfileImpactSection';
import { ProfileAdminSection } from '@/features/profile/components/ProfileAdminSection';
import { ProfileActivitySection } from '@/features/profile/components/ProfileActivitySection';
import { ProfileSignOutButton } from '@/features/profile/components/ProfileSignOutButton';

export default function ProfileScreen() {
  // ===== CENTRALIZED CANVAS BACKGROUND INJECTION =====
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
  },
  scrollContent: { 
    padding: THEME.spacing.md, // Diselaraskan menggunakan 16px grid standard terpusat
    paddingBottom: 140, 
    // [ADR] Mengganti nilai hardcoded 24px dengan perhitungan responsif berbasis kelipatan grid 4pt token THEME
    gap: THEME.spacing.md + THEME.spacing.sm, // 16px (md) + 8px (sm) = 24px presisi sesuai grid token!
  },
});
