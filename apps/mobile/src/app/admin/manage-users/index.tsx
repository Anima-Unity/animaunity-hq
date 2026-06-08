// src/app/admin/manage-users/index.tsx
import React, { useCallback, memo, useRef, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
  SafeAreaView,
  Pressable,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { useManageUsers } from '@/features/admin/hooks/useManageUsers';
import { UserResponse } from '@/features/admin/types';
import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { BentoCard } from '@/components/ui';

// ─── UserCard ─────────────────────────────────────────────────────────────────
interface UserCardProps {
  item:               UserResponse;
  onPress:            (name: string, role: string) => void;
  cardBg:             string;
  borderColor:        string;
  textColor:          string;
  textSecondaryColor: string;
  paperBg:            string;
  subtleBgSuccess:    string;
  subtleBgAccent:     string;
  textSuccessColor:   string;
  textSubtleAccent:   string;
}

const UserCard = memo(({
  item, onPress,
  cardBg, borderColor, textColor, textSecondaryColor, paperBg,
  subtleBgSuccess, subtleBgAccent, textSuccessColor, textSubtleAccent,
}: UserCardProps) => {
  const isAdminRole   = item.role?.toUpperCase() === 'ADMIN';
  const badgeColorBg  = isAdminRole ? subtleBgAccent   : subtleBgSuccess;
  const badgeColorTxt = isAdminRole ? textSubtleAccent : textSuccessColor;

  return (
    <Pressable
      onPress={() => onPress(item.name || 'User', item.role)}
      style={({ pressed }) => [pressed && styles.cardPressedEffect]}
    >
      <BentoCard
        bg={cardBg}
        shadowBg={borderColor}
        radius={THEME.border.radius}
        style={[styles.userCard, { borderWidth: THEME.border.width, borderColor }]}
      >
        <View style={styles.userInfo}>
          <Text style={[styles.userName, { color: textColor }]} numberOfLines={1}>
            {item.name || 'UNNAMED NODE'}
          </Text>
          <Text style={[styles.userEmail, { color: textSecondaryColor }]} numberOfLines={1}>
            {item.email}
          </Text>
          <View style={[styles.cellIdBadge, { backgroundColor: paperBg, borderColor }]}>
            <Text style={[styles.userId, { color: textColor }]}>
              UUID: {item.id ? item.id.substring(0, 8).toUpperCase() : 'NULL'}
            </Text>
          </View>
        </View>

        <View style={styles.badgeContainer}>
          <View style={[styles.roleBadge, { backgroundColor: badgeColorBg, borderColor: badgeColorTxt }]}>
            <Text style={[styles.roleBadgeText, { color: badgeColorTxt }]}>
              {item.role ? item.role.toUpperCase() : 'USER'}
            </Text>
          </View>
          {item.emailVerified ? (
            <View style={[styles.statusBadge, { backgroundColor: subtleBgSuccess, borderColor: textSuccessColor }]}>
              <Text style={[styles.verifiedText, { color: textSuccessColor }]}>✓ Verified</Text>
            </View>
          ) : (
            <View style={[styles.statusBadge, { backgroundColor: subtleBgAccent, borderColor: textSubtleAccent }]}>
              <Text style={[styles.unverifiedText, { color: textSubtleAccent }]}>Pending</Text>
            </View>
          )}
        </View>
      </BentoCard>
    </Pressable>
  );
});

// ─── Debug Overlay ────────────────────────────────────────────────────────────
function DebugOverlay({
  totalLoaded, loading, loadingMore, hasMore,
  apiCallCount, currentPage, totalElements, error,
}: {
  totalLoaded: number; loading: boolean; loadingMore: boolean;
  hasMore: boolean; apiCallCount: number; currentPage: number;
  totalElements: number; error: string | null;
}) {
  const [expanded, setExpanded] = React.useState(true);
  const allLoaded     = !hasMore && totalLoaded > 0;
  const fetchOverload = totalElements > 0 && apiCallCount > Math.ceil(totalElements / 10) + 2;

  return (
    <Pressable onPress={() => setExpanded(p => !p)} style={styles.debugContainer}>
      <View style={styles.debugHeader}>
        <Text style={styles.debugTitle}>🛠 DEBUG PANEL</Text>
        <Text style={styles.debugTitle}>{expanded ? '▲' : '▼'}</Text>
      </View>
      {expanded && (
        <View style={styles.debugBody}>
          <DebugRow label="Users loaded"  value={`${totalLoaded} / ${totalElements}`} ok={totalElements > 0 && totalLoaded === totalElements} />
          <DebugRow label="Current page"  value={`${currentPage}`} />
          <DebugRow label="API calls"     value={`${apiCallCount}`} ok={!fetchOverload} warn={fetchOverload} />
          <DebugRow label="Has more"      value={hasMore ? 'YES' : 'NO'} ok={allLoaded} />
          <DebugRow label="Loading"       value={`${loading}`} ok={!loading} />
          <DebugRow label="Loading more"  value={`${loadingMore}`} ok={!loadingMore} />
          {error && <DebugRow label="Error" value={error} ok={false} />}
          <View style={styles.debugDivider} />
          {loading && <Text style={styles.debugInfo}>⟳ Fetching page 0...</Text>}
          {loadingMore && <Text style={styles.debugInfo}>⟳ Fetching page {currentPage + 1}...</Text>}
          {totalElements > 0 && totalLoaded === totalElements && (
            <Text style={styles.debugOk}>✓ All {totalElements} records loaded correctly</Text>
          )}
          {fetchOverload && (
            <Text style={styles.debugWarn}>⚠ {apiCallCount} API calls — onEndReached over-firing</Text>
          )}
          {!loading && !loadingMore && !hasMore && totalLoaded < totalElements && (
            <Text style={styles.debugError}>✗ Missing {totalElements - totalLoaded} records — check pagination</Text>
          )}
        </View>
      )}
    </Pressable>
  );
}

function DebugRow({ label, value, ok, warn }: { label: string; value: string; ok?: boolean; warn?: boolean }) {
  return (
    <View style={styles.debugRow}>
      <Text style={styles.debugLabel}>{label}</Text>
      <Text style={[
        styles.debugValue,
        ok === true && !warn && styles.debugValueOk,
        ok === false && styles.debugValueError,
        warn && styles.debugValueWarn,
      ]}>{value}</Text>
    </View>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────
export default function ManageUsersScreen() {
  const textColor           = useThemeColor({}, 'text');
  const cardBg              = useThemeColor({}, 'card');
  const borderColor         = useThemeColor({}, 'border');
  const paperBg             = useThemeColor({}, 'background');
  const accentColor         = useThemeColor({}, 'accent');
  const textSecondaryColor  = useThemeColor({}, 'textSecondary');
  const textSubtleAccent    = useThemeColor({}, 'subtleTextAccent');
  const subtleBgSuccess     = useThemeColor({}, 'subtleBgSuccess');
  const subtleBgAccent      = useThemeColor({}, 'subtleBgAccent');
  const textSuccessColor    = useThemeColor({}, 'subtleTextSuccess');

  const {
    users, loading, loadingMore, error,
    hasMore, totalElements, loadMore, refetch,
  } = useManageUsers();

  // ── Debug tracking ──────────────────────────────────────────────────────────
  const apiCallCountRef                     = useRef(1);
  const [apiCallCount, setApiCallCount]     = React.useState(1);
  const [currentPage, setCurrentPage]       = React.useState(0);

  // ✅ Log final state setelah semua data selesai di-fetch
  useEffect(() => {
    if (!loading && !loadingMore && !hasMore && users.length > 0) {
      console.log('[FINAL] total users in state:', users.length);
      console.log('[FINAL] totalElements from meta:', totalElements);
      console.log('[FINAL] match:', users.length === totalElements ? '✅ COMPLETE' : `❌ MISSING ${totalElements - users.length}`);
    }
  }, [loading, loadingMore, hasMore, users.length, totalElements]);

  const handleLoadMore = useCallback(() => {
    if (!hasMore || loadingMore) return;
    apiCallCountRef.current += 1;
    setApiCallCount(apiCallCountRef.current);
    setCurrentPage(p => p + 1);
    loadMore();
  }, [hasMore, loadingMore, loadMore]);

  const handleRefetch = useCallback(() => {
    apiCallCountRef.current = 1;
    setApiCallCount(1);
    setCurrentPage(0);
    refetch();
  }, [refetch]);

  const handleUserPress = useCallback((userName: string, currentRole: string) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Alert.alert(
      'MANAGE_NODE_AUTHORITY',
      `Pilih tindakan manajemen untuk akun: ${userName}`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: currentRole === 'ADMIN' ? 'Demote to User' : 'Promote to Admin',
          onPress: () => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            Alert.alert('SUCCESS', 'Status berhasil diubah (Mock Mutate).');
          },
        },
        {
          text: 'Suspend Account',
          style: 'destructive',
          onPress: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error),
        },
      ]
    );
  }, []);

  const renderItem = useCallback(({ item }: { item: UserResponse }) => (
    <UserCard
      item={item}
      onPress={handleUserPress}
      cardBg={cardBg}
      borderColor={borderColor}
      textColor={textColor}
      textSecondaryColor={textSecondaryColor}
      paperBg={paperBg}
      subtleBgSuccess={subtleBgSuccess}
      subtleBgAccent={subtleBgAccent}
      textSuccessColor={textSuccessColor}
      textSubtleAccent={textSubtleAccent}
    />
  ), [
    handleUserPress, cardBg, borderColor, textColor,
    textSecondaryColor, paperBg, subtleBgSuccess,
    subtleBgAccent, textSuccessColor, textSubtleAccent,
  ]);

  const keyExtractor  = useCallback((item: UserResponse) => item.id, []);
  const ItemSeparator = useCallback(() => <View style={{ height: THEME.spacing.sm }} />, []);

  if (loading && users.length === 0) {
    return (
      <View style={[styles.center, { backgroundColor: paperBg }]}>
        <ActivityIndicator size="large" color={textColor} />
        <Text style={[styles.loadingText, { color: textSecondaryColor }]}>
          SYNCHRONIZING WITH NODE DATABASE...
        </Text>
      </View>
    );
  }

  if (error && users.length === 0) {
    return (
      <View style={[styles.center, { backgroundColor: paperBg }]}>
        <Ionicons name="alert-circle-sharp" size={44} color={accentColor} style={{ marginBottom: 12 }} />
        <Text style={[styles.errorText, { color: textColor }]}>INTEGRATION_ERROR</Text>
        <Text style={[styles.errorDetail, { color: textSecondaryColor }]}>{error}</Text>
        <Pressable
          onPress={handleRefetch}
          style={[styles.retryButton, { borderColor, backgroundColor: cardBg }]}
        >
          <Ionicons name="refresh-sharp" size={14} color={textColor} />
          <Text style={[styles.retryText, { color: textColor }]}>RETRY</Text>
        </Pressable>
      </View>
    );
  }

  const ListFooter = () => {
    if (loadingMore) {
      return (
        <View style={styles.footerLoader}>
          <ActivityIndicator size="small" color={textSecondaryColor} />
          <Text style={[styles.footerText, { color: textSecondaryColor }]}>
            LOADING MORE NODES...
          </Text>
        </View>
      );
    }
    if (!hasMore && users.length > 0) {
      return (
        <View style={styles.footerEnd}>
          <Text style={[styles.footerText, { color: textSecondaryColor }]}>
            ── END OF DATABASE · {totalElements} RECORDS ──
          </Text>
        </View>
      );
    }
    if (error && users.length > 0) {
      return (
        <Pressable onPress={handleLoadMore} style={styles.footerError}>
          <Text style={[styles.footerText, { color: accentColor }]}>
            ✗ Load failed — tap to retry
          </Text>
        </Pressable>
      );
    }
    return null;
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: paperBg }]}
      edges={['left', 'right', 'bottom']}
    >
      {/* ── DEBUG — TODO: hapus sebelum production ── */}
      <DebugOverlay
        totalLoaded={users.length}
        loading={loading}
        loadingMore={loadingMore}
        hasMore={hasMore}
        apiCallCount={apiCallCount}
        currentPage={currentPage}
        totalElements={totalElements}
        error={error}
      />

      <FlatList
        data={users}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.1}
        ListFooterComponent={<ListFooter />}
        ItemSeparatorComponent={ItemSeparator}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={10}
        initialNumToRender={10}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={handleRefetch}
            tintColor={textColor}
            colors={[borderColor]}
          />
        }
        ListEmptyComponent={
          <View style={[styles.emptyStateContainer, { backgroundColor: cardBg, borderColor, borderWidth: THEME.border.width }]}>
            <Ionicons name="alert-circle-sharp" size={44} color={accentColor} />
            <Text style={[styles.emptyText, { color: textColor }]}>NO DATABASE RECORDS</Text>
            <Text style={[styles.emptySubText, { color: textSecondaryColor }]}>
              Server data array returned empty or authorization link dropped.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  loadingText: { fontFamily: THEME.font.monoBold, fontSize: 11, letterSpacing: 0.2, marginTop: 12 },
  errorText: { fontFamily: THEME.font.bold, fontSize: 18, letterSpacing: -0.3, marginBottom: 4 },
  errorDetail: { fontFamily: THEME.font.mono, fontSize: 12, textAlign: 'center', marginBottom: 16 },
  retryButton: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8, borderWidth: 1.5, marginTop: 8 },
  retryText: { fontFamily: THEME.font.monoBold, fontSize: 11, letterSpacing: 0.5 },

  listContainer: {
    paddingHorizontal: THEME.spacing.md,
    paddingTop: THEME.spacing.md,
    paddingBottom: 100,
    paddingRight: THEME.spacing.md + THEME.shadow.offset,
  },

  userCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: THEME.spacing.md, paddingVertical: THEME.spacing.sm + 2 },
  cardPressedEffect: { opacity: 0.85, transform: [{ scale: 0.985 }] },
  userInfo: { flex: 1, marginRight: 12, gap: 3, justifyContent: 'center' },
  userName: { fontFamily: THEME.font.bold, fontSize: 15, letterSpacing: -0.3 },
  userEmail: { fontFamily: THEME.font.mono, fontSize: 11 },
  cellIdBadge: { alignSelf: 'flex-start', paddingHorizontal: 5, paddingVertical: 2, borderWidth: 1, borderRadius: 3, marginTop: 2 },
  userId: { fontFamily: THEME.font.monoBold, fontSize: 9 },
  badgeContainer: { width: 80, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', gap: 5 },
  roleBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, borderWidth: 1.5, width: 76, alignItems: 'center' },
  roleBadgeText: { fontFamily: THEME.font.bold, fontSize: 10, letterSpacing: 0.5 },
  statusBadge: { paddingHorizontal: 6, paddingVertical: 4, borderRadius: 6, borderWidth: 1, width: 76, alignItems: 'center' },
  verifiedText: { fontFamily: THEME.font.bold, fontSize: 10 },
  unverifiedText: { fontFamily: THEME.font.bold, fontSize: 10 },

  emptyStateContainer: { paddingVertical: THEME.spacing.xl, paddingHorizontal: THEME.spacing.md, borderRadius: THEME.border.radius, alignItems: 'center', justifyContent: 'center', gap: THEME.spacing.sm },
  emptyText: { fontFamily: THEME.font.bold, fontSize: 14, letterSpacing: 0.2, marginTop: 4 },
  emptySubText: { fontFamily: THEME.font.mono, fontSize: 10, lineHeight: 14, textAlign: 'center', maxWidth: '80%' },

  footerLoader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: THEME.spacing.md },
  footerEnd: { alignItems: 'center', paddingVertical: THEME.spacing.md },
  footerError: { alignItems: 'center', paddingVertical: THEME.spacing.md },
  footerText: { fontFamily: THEME.font.monoBold, fontSize: 10, letterSpacing: 0.8 },

  // Debug
  debugContainer: { position: 'absolute', bottom: 110, right: 16, zIndex: 999, backgroundColor: 'rgba(0,0,0,0.88)', borderRadius: 10, minWidth: 240, overflow: 'hidden' },
  debugHeader: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 12, paddingVertical: 7, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.1)' },
  debugTitle: { color: '#FFD700', fontFamily: 'monospace', fontSize: 11, fontWeight: 'bold' },
  debugBody: { paddingHorizontal: 12, paddingVertical: 8, gap: 4 },
  debugRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 16 },
  debugLabel: { color: 'rgba(255,255,255,0.5)', fontFamily: 'monospace', fontSize: 10 },
  debugValue: { color: '#ffffff', fontFamily: 'monospace', fontSize: 10, fontWeight: 'bold' },
  debugValueOk: { color: '#4ade80' },
  debugValueError: { color: '#f87171' },
  debugValueWarn: { color: '#fbbf24' },
  debugDivider: { height: 1, backgroundColor: 'rgba(255,255,255,0.1)', marginVertical: 4 },
  debugInfo: { color: '#93c5fd', fontFamily: 'monospace', fontSize: 10 },
  debugOk: { color: '#4ade80', fontFamily: 'monospace', fontSize: 10 },
  debugWarn: { color: '#fbbf24', fontFamily: 'monospace', fontSize: 10 },
  debugError: { color: '#f87171', fontFamily: 'monospace', fontSize: 10 },
});
