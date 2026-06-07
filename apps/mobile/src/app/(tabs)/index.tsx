import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Constants & Tokens
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

// Hooks
import { useHomeUser } from '@/features/home/hooks/useHomeUser';
import { useNotification } from '@/features/home/hooks/useNotification';

// Components
import { HeaderBar } from '@/features/home/components/HeaderBar';
import { NotifDropdown } from '@/features/home/components/NotifDropdown';
import { StatsRow } from '@/features/home/components/StatsRow';
import { NearbyIncidentCard } from '@/features/home/components/NearbyIncidentCard';
import { QuickAccessGrid } from '@/features/home/components/QuickAccessGrid';
import { AreaScanner } from '@/features/home/components/AreaScanner';

export default function HomeScreen() {
  // ===== CENTRALIZED CANVAS BACKGROUND INJECTION =====
  const bgColor = useThemeColor({}, 'background'); // Menggantikan PALETTE.paper statis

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
    <SafeAreaView style={[styles.container, { backgroundColor: bgColor }]}>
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

// ─────────────────────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    // [REMOVED] backgroundColor statis keras telah dibersihkan total dari lembar gaya
  },
  scrollContent: { 
    paddingHorizontal: THEME.spacing.md, // Diselaraskan ke token grid 16px murni
    paddingTop: THEME.spacing.sm,        // Diselaraskan ke token grid 8px murni
    paddingBottom: 160,                  // Spacing pengaman khusus untuk Floating Tab Bar area
  },
  section: { 
    marginBottom: THEME.spacing.xl,      // [ADR] Mengganti nilai hardcoded 32px ke token semantik xl
  },
});
