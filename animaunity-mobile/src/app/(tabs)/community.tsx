import React, { useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated, Pressable, ActivityIndicator, Image, RefreshControl, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';

import { useCommunity, TopicFilter } from '@/features/community/hooks/useCommunity';
import { TopicFilterPill } from '@/features/community/components/TopicFilterPill';
import { ThreadCard } from '@/features/community/components/ThreadCard';
import { router } from 'expo-router';
import { useAuthStore } from '@/store/useAuthStore';

export default function CommunityScreen() {
  const { user } = useAuthStore();

  const {
    activeFilter,
    pinnedThreads,
    filteredFeeds,
    isLoading,
    isLoadingMore,
    hasMore,
    handleFilterPress,
    handleGuidelinesPress,
    handleCreatePostPress,
    refreshing,
    onRefresh,
    loadMore,
    toggleUpvote,
    toggleBookmark,
  } = useCommunity();

  const appBackground = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const cardBg = useThemeColor({}, 'card');
  const borderDefault = useThemeColor({}, 'border');
  const primaryTint = useThemeColor({}, 'tint');
  const accentColor = useThemeColor({}, 'accent');

  const rulesBtnScale = useRef(new Animated.Value(1)).current;

  const createPressAnimation = (animatedValue: Animated.Value, toValue: number) => {
    return Animated.spring(animatedValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    });
  };

  const filterOptions: { type: TopicFilter; label: string }[] = [
    { type: 'ALL',         label: 'All Topics' },
    { type: 'ANNOUNCEMENT',label: 'Announcements' },
    { type: 'RESCUE_LOGS', label: 'Rescue Logs' },
    { type: 'VET_ADVICE',  label: 'Vet Advice' },
    { type: 'URGENT_SOS',  label: 'Urgent SOS' },
  ];

  // ✅ Header untuk FlatList
  const renderHeader = () => (
    <>
      <View style={[styles.composeWrap, { backgroundColor: cardBg, borderColor: borderDefault }]}>
        <Image
          source={{ uri: user?.avatarUrl || user?.avatar_url || `https://ui-avatars.com/api/?name=${user?.name || 'U'}&background=1A4D33&color=fff` }}
          style={[styles.composeAvatar, { borderColor: borderDefault }]}
        />
        <Pressable
          style={({ pressed }) => [
            styles.composeInputBox,
            { backgroundColor: appBackground, borderColor: borderDefault },
            pressed && { opacity: 0.7 }
          ]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            handleCreatePostPress();
          }}
        >
          <Text style={[styles.composePlaceholder, { color: textColor, opacity: 0.5 }]}>
            Start a new discussion...
          </Text>
          <Ionicons name="images-outline" size={20} color={primaryTint} />
        </Pressable>
      </View>

      <View style={styles.filterScrollWrap}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll} contentContainerStyle={styles.filterScrollContent}>
          {filterOptions.map((opt) => (
            <TopicFilterPill
              key={opt.type}
              type={opt.type}
              label={opt.label}
              shadowColor={borderDefault}
              isSelected={activeFilter === opt.type}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                handleFilterPress(opt.type);
              }}
            />
          ))}
        </ScrollView>
      </View>

      {activeFilter === 'ALL' && pinnedThreads.length > 0 && (
        <View style={styles.threadBlockWrap}>
          <View style={styles.sectionHeader}>
            <View style={styles.titleRow}>
              <Ionicons name="pin" size={14} color={accentColor} style={{ marginRight: 6 }} />
              <Text style={[styles.sectionTitle, { color: textColor }]}>Pinned Announcements</Text>
            </View>
          </View>
          {pinnedThreads.map((pinned) => (
            <View key={pinned.id} style={styles.feedCardSpacing}>
              <ThreadCard
                data={pinned}
                onPress={() => router.push({
                  pathname: `/community/${pinned.id}` as any,
                  params: { postData: JSON.stringify(pinned) }
                })}
                onUpvote={() => toggleUpvote(pinned.id)}
                onBookmark={() => toggleBookmark(pinned.id)}
              />
            </View>
          ))}
        </View>
      )}

      {/* Bagian ini selalu nempel di atas list "Recent Discussions" */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleRow}>
          <Ionicons name="chatbubbles" size={14} color={primaryTint} style={{ marginRight: 6 }} />
          <Text style={[styles.sectionTitle, { color: textColor }]}>Recent Discussions</Text>
        </View>
      </View>
    </>
  );

  // ✅ Footer Loading Spinner dengan penyesuaian spacer
  const renderFooter = () => {
    if (!isLoadingMore) return <View style={{ height: 20 }} />; 
    return (
      <View style={styles.loadingFooter}>
        <ActivityIndicator size="small" color={primaryTint} />
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: appBackground }]} edges={['top', 'left', 'right']}>
      <View style={[styles.header, { borderBottomColor: borderDefault }]}>
        <View style={styles.headerTitleWrap}>
          <Text style={[styles.sysTag, { color: primaryTint }]}>Unity Hub</Text>
          <Text style={[styles.headerTitle, { color: textColor }]}>Community Forum</Text>
        </View>

        <Animated.View style={{ transform: [{ scale: rulesBtnScale }] }}>
          <Pressable
            style={({ pressed }) => [
              styles.rulesBtn,
              { borderColor: borderDefault, borderWidth: THEME.border.width, backgroundColor: cardBg },
              pressed && styles.controlPressed
            ]}
            onPressIn={() => createPressAnimation(rulesBtnScale, 0.95).start()}
            onPressOut={() => createPressAnimation(rulesBtnScale, 1).start()}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              handleGuidelinesPress();
            }}
          >
            <Ionicons name="shield-checkmark-outline" size={15} color={primaryTint} />
            <Text style={[styles.rulesText, { color: primaryTint }]}>Guidelines</Text>
          </Pressable>
        </Animated.View>
      </View>

      {isLoading ? (
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={primaryTint} />
          <Text style={[styles.loadingText, { color: textColor }]}>Syncing communications...</Text>
        </View>
      ) : (
        <FlatList
          data={filteredFeeds}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          // Header & Footer
          ListHeaderComponent={renderHeader}
          ListFooterComponent={renderFooter}
          ListEmptyComponent={<Text style={[styles.emptyText, { color: textColor }]}>No topics found for this category.</Text>}
          // Render Konten
          renderItem={({ item }) => (
            <View style={styles.feedCardSpacing}>
              <ThreadCard
                data={item}
                onPress={() => router.push({
                  pathname: `/community/${item.id}` as any,
                  params: { postData: JSON.stringify(item) }
                })}
                onUpvote={() => toggleUpvote(item.id)}
                onBookmark={() => toggleBookmark(item.id)}
              />
            </View>
          )}
          // 🔄 Pull to refresh
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={primaryTint}
              colors={[primaryTint]}
            />
          }
          // 🔄 Infinite Scrolling
          onEndReached={loadMore}
          onEndReachedThreshold={0.5} 
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  // ✅ Padding Bottom dinaikkan jadi 130 untuk melewati tab bar
  scrollContent: { paddingBottom: 130 }, 
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingTop: 8, paddingBottom: 16, borderBottomWidth: 1 },
  headerTitleWrap: { flex: 1 },
  sysTag: { fontFamily: THEME.font.bold, fontSize: 11, letterSpacing: 0.1, marginBottom: 2, textTransform: 'uppercase' },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 22, letterSpacing: -0.4 },
  rulesBtn: { flexDirection: 'row', alignItems: 'center', height: 36, paddingHorizontal: 12, borderRadius: 99, gap: 4 },
  rulesText: { fontFamily: THEME.font.bold, fontSize: 12 },

  composeWrap: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 16, borderBottomWidth: 1 },
  composeAvatar: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, marginRight: 12 },
  composeInputBox: { flex: 1, height: 44, borderRadius: 22, borderWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16 },
  composePlaceholder: { fontFamily: THEME.font.medium, fontSize: 14 },

  filterScrollWrap: { marginBottom: 16, marginTop: 16 },
  filterScroll: { overflow: 'visible' },
  filterScrollContent: { gap: 8, paddingHorizontal: 24 },
  sectionHeader: { marginBottom: 12, paddingHorizontal: 24 },
  titleRow: { flexDirection: 'row', alignItems: 'center' },
  sectionTitle: { fontFamily: THEME.font.bold, fontSize: 16, letterSpacing: -0.2 },
  threadBlockWrap: { marginBottom: 20, width: '100%' },
  feedCardSpacing: { marginBottom: 12, paddingHorizontal: 24 },
  controlPressed: { opacity: 0.6 },
  loadingWrap: { paddingVertical: 40, alignItems: 'center', justifyContent: 'center' },
  loadingText: { marginTop: 12, fontFamily: THEME.font.medium, fontSize: 14, opacity: 0.6 },
  loadingFooter: { paddingVertical: 20, alignItems: 'center' },
  emptyText: { fontFamily: THEME.font.regular, fontSize: 14, opacity: 0.6, marginTop: 8, textAlign: 'center' }
});
