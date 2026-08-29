// apps/mobile/src/app/(tabs)/profile.tsx
import React from 'react';
import { ScrollView, StyleSheet, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Hooks
import { useProfileScreen } from '@/features/profile/hooks/useProfileScreen';
import { useAvatarUpload } from '@/features/profile/hooks/useAvatarUpload';
import { usePets } from '@/features/animal/hooks/usePets';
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
  const bgColor = useThemeColor({}, 'background');
  const primaryTint = useThemeColor({}, 'tint');

  const {
    displayData,
    isFetchingMe,
    mfaEnabled,
    handleLogout,
    handleMfaMenuPress,
    handleSettingsPress,
    refetchMe,
  } = useProfileScreen();

  const { avatarUploading, handleAvatarPress } = useAvatarUpload();

  // Integrasi Hook Pets untuk Data Nyata Modul
  const { pets, refreshing: petsRefreshing, refresh: refreshPets } = usePets({
    isMyPetsOnly: true,
  });

  const registeredPetsCount = pets.filter((p) => !p.shelterId && p.status !== 'ADOPTED').length;
  const adoptedPetsCount = pets.filter((p) => Boolean(p.shelterId) || p.status === 'ADOPTED').length;

  const handleRefresh = async () => {
    await Promise.all([
      refetchMe ? refetchMe() : Promise.resolve(),
      refreshPets(),
    ]);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bgColor }]}>
      <ProfileHeader onSettingsPress={handleSettingsPress} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={isFetchingMe || petsRefreshing}
            onRefresh={handleRefresh}
            tintColor={primaryTint}
          />
        }
      >
        <ProfileHeroCard
          displayData={displayData}
          isFetchingMe={isFetchingMe}
          avatarUploading={avatarUploading}
          onAvatarPress={handleAvatarPress}
        />

        <ProfileAboutSection displayData={displayData} />

        {/* Telemetri Data Nyata Modul Hewan & Laporan */}
        <ProfileImpactSection
          myPetsCount={registeredPetsCount}
          adoptionCount={adoptedPetsCount}
          rescueReportsCount={0}
        />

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
    padding: THEME.spacing.md,
    paddingBottom: 140,
    gap: THEME.spacing.md + THEME.spacing.sm,
  },
});
