import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PALETTE } from '@/constants/Colors';

// hooks
import { useHomeUser } from '@/features/home/hooks/useHomeUser';
import { useNotification } from '@/features/home/hooks/useNotification';

// components
import { HeaderBar } from '@/features/home/components/HeaderBar';
import { NotifDropdown } from '@/features/home/components/NotifDropdown';
import { StatsRow } from '@/features/home/components/StatsRow';
import { NearbyIncidentCard } from '@/features/home/components/NearbyIncidentCard';
import { QuickAccessGrid } from '@/features/home/components/QuickAccessGrid';
import { AreaScanner } from '@/features/home/components/AreaScanner';

export default function HomeScreen() {
  const { activeUser, avatarUri } = useHomeUser();

  const {
    notifVisible,
    notifAnim,
    unreadCount,
    toggleNotif,
    closeNotif,
    handleViewAll,
    notifications,
  } = useNotification();

  const [headerBottom, setHeaderBottom] = useState(100);

  return (
    <SafeAreaView style={styles.container}>
      <HeaderBar
        activeUser={activeUser}
        avatarUri={avatarUri}
        notifVisible={notifVisible}
        unreadCount={unreadCount}
        onToggleNotif={toggleNotif}
        onLayout={(y: number, height: number) => setHeaderBottom(y + height)}
      />

      <NotifDropdown
        visible={notifVisible}
        notifications={notifications}
        onClose={closeNotif}
        onViewAll={handleViewAll}
        animValue={notifAnim}
        topOffset={headerBottom}
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.section}>
          <StatsRow />
        </View>

        <View style={styles.section}>
          <NearbyIncidentCard />
        </View>

        <View style={styles.section}>
          <QuickAccessGrid />
        </View>

        <View style={styles.section}>
          <AreaScanner />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PALETTE.paper },
  scrollContent: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 160 },
  section: { marginBottom: 32 },
});
