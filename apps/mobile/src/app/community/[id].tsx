// apps/mobile/src/app/community/[id].tsx
import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, FlatList, TextInput,
  KeyboardAvoidingView, Platform, ActivityIndicator, Pressable, Image,
  Animated
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { THEME } from '@/constants/Theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { ThreadCard, ComplexThread } from '@/features/community/components/ThreadCard';
import { usePostDetail, Reply } from '@/features/community/hooks/usePostDetail';
import { useAuthStore } from '@/store/useAuthStore';

export default function PostDetailScreen() {
  const router = useRouter();
  const { user } = useAuthStore();

  const { id, postData, highlight, highlightReplyId } = useLocalSearchParams<{
    id: string;
    postData: string;
    highlight?: string;
    highlightReplyId?: string;
  }>();
  
  const parsedPost: ComplexThread | null = postData ? JSON.parse(postData as string) : null;              
  
  // ✅ FIX: Parameter highlightReplyId dilempar ke hook usePostDetail
  const {
    fullPost, replies, rawReplies, isLoading, isSubmitting, sendReply,
    isRefreshing, handleRefresh, toggleCollapse, expandAncestorsOf, toggleUpvote,
    toggleBookmark, deletePost, deleteReply
  } = usePostDetail(id as string, highlightReplyId as string);                                                                        
  
  const [inputText, setInputText] = useState('');
  const [replyingTo, setReplyingTo] = useState<{ id: string, name: string } | null>(null);
  const [highlightedReplyId, setHighlightedReplyId] = useState<string | null>(null);

  const insets = useSafeAreaInsets();                                                                     
  const appBackground = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const borderDefault = useThemeColor({}, 'border');
  const primaryTint = useThemeColor({}, 'tint');
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');

  const listRef = useRef<FlatList>(null);
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (highlight === 'true' && !highlightReplyId) {
      Animated.sequence([
        Animated.timing(glowAnim, { toValue: 1, duration: 600, useNativeDriver: false }),
        Animated.timing(glowAnim, { toValue: 0, duration: 1200, useNativeDriver: false }),
      ]).start();
    }
  }, [highlight, highlightReplyId]);

  const glowBg = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(0,0,0,0)', primaryTint + '20']
  });

  useEffect(() => {
    setHighlightedReplyId(highlightReplyId ?? null);
  }, [highlightReplyId]);

  useEffect(() => {
    if (highlightReplyId && rawReplies.length > 0) {
      const exists = rawReplies.some((r) => r.id === highlightReplyId);
      if (exists) {
        expandAncestorsOf(highlightReplyId);
      }
    }
  }, [highlightReplyId, rawReplies]);

  useEffect(() => {
    if (highlightReplyId && replies.length > 0) {
      const index = replies.findIndex((r) => r.id === highlightReplyId);
      if (index !== -1) {
        const scrollTimer = setTimeout(() => {
          listRef.current?.scrollToIndex({ index, animated: true, viewPosition: 0.3 });
        }, 300);

        const clearTimer = setTimeout(() => setHighlightedReplyId(null), 2500);

        return () => {
          clearTimeout(scrollTimer);
          clearTimeout(clearTimer);
        };
      }
    }
  }, [highlightReplyId, replies]);

  const handleSend = async () => {
    if (!inputText.trim()) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    const success = await sendReply(inputText, replyingTo?.id);
    if (success) {
      setInputText('');
      setReplyingTo(null);
    }
  };

  const renderReply = ({ item }: { item: Reply }) => {
    const level = item.level || 0;
    const dynamicIndent = { paddingLeft: 24 + (level * 24) };
    const isHighlighted = item.id === highlightedReplyId;

    const isMyReply = user?.id === item.authorId;

    return (
      <View style={[
        styles.replyCard,
        { borderBottomColor: borderDefault + '40' },
        dynamicIndent,
        isHighlighted && { backgroundColor: subtleBgPrimary }
      ]}>

        {item.replyToUsername && (
          <View style={styles.replyBadgeRow}>
            <Ionicons name="return-down-forward" size={14} color={textSecondary} />
            <Text style={[styles.replyBadgeText, { color: textSecondary }]}>
              Replying to <Text style={{ color: primaryTint }}>@{item.replyToUsername}</Text>
            </Text>
          </View>
        )}

        <View style={styles.replyHeader}>
          {/* Sisi Kiri: Avatar & Nama */}
          <View style={styles.replyHeaderLeft}>
            <Image
              source={{ uri: item.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80' }}
              style={[styles.replyAvatar, { borderColor: borderDefault }]}
            />
            <View>
              <Text style={[styles.replyAuthor, { color: textColor }]}>{item.author}</Text>
              <Text style={[styles.replyTime, { color: textSecondary }]}>{item.timeAgo}</Text>
            </View>
          </View>

          {/* Sisi Kanan: Ellipsis Menu (Hanya untuk Author) */}
          {isMyReply && (
            <Pressable
              onPress={() => deleteReply(item.id)}
              hitSlop={12}
              style={{ padding: 4 }}
            >
              <Ionicons name="ellipsis-horizontal" size={16} color={textSecondary} />
            </Pressable>
          )}
        </View>

        <Text style={[styles.replyBody, { color: textColor, opacity: item.isCollapsed ? 0.6 : 1 }]}>
          {item.body}
        </Text>

        <View style={styles.replyFooter}>
          <Pressable
            style={styles.actionBtn}
            onPress={() => setReplyingTo({ id: item.id, name: item.author })}
            hitSlop={8}
          >
            <Ionicons name="chatbubble-outline" size={14} color={textSecondary} />
            <Text style={[styles.actionText, { color: textSecondary }]}>Reply</Text>
          </Pressable>

          {(item.childCount ?? 0) > 0 && (
            <Pressable
              style={[styles.actionBtn, { marginLeft: 8 }]}
              onPress={() => toggleCollapse(item.id)}
              hitSlop={8}
            >
              <Ionicons
                name={item.isCollapsed ? "chevron-down-outline" : "chevron-up-outline"}
                size={14}
                color={item.isCollapsed ? primaryTint : textSecondary}
              />
              <Text style={[styles.actionText, { color: item.isCollapsed ? primaryTint : textSecondary }]}>
                {item.isCollapsed ? `Show ${item.childCount} replies` : 'Hide replies'}
              </Text>
            </Pressable>
          )}
        </View>

      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: appBackground, paddingTop: insets.top }]}>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={[styles.header, { borderBottomColor: borderDefault }]}>
          <Pressable onPress={() => router.back()} style={styles.backBtn} hitSlop={10}>
            <Ionicons name="arrow-back" size={24} color={textColor} />
          </Pressable>
          <Text style={[styles.headerTitle, { color: textColor }]}>Discussion</Text>

          <View style={{ width: 40, alignItems: 'flex-end' }}>
            {/* Ellipsis Menu untuk Post Utama */}
            {fullPost?.authorId === user?.id && (
              <Pressable onPress={deletePost} hitSlop={10} style={{ padding: 4 }}>
                <Ionicons name="ellipsis-horizontal" size={24} color={textColor} />
              </Pressable>
            )}
          </View>
        </View>

        <FlatList
          ref={listRef}
          data={replies}
          keyExtractor={(item) => item.id}
          renderItem={renderReply}
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets={true}
          refreshing={isRefreshing}
          onRefresh={handleRefresh}
          onScrollToIndexFailed={(info) => {
            setTimeout(() => {
              listRef.current?.scrollToIndex({ index: info.index, animated: true, viewPosition: 0.3 });
            }, 100);
          }}

          ListHeaderComponent={() => {
            const displayData = fullPost || parsedPost;
            return (
              <Animated.View style={{ backgroundColor: glowBg, borderRadius: 12 }}>
                <View style={styles.originalPostWrap}>
                  {displayData ? (
                    <ThreadCard
                      data={{ ...displayData, replies: isLoading ? displayData.replies : replies.length }}
                      isDetail={true}
                      onUpvote={toggleUpvote}
                      onBookmark={toggleBookmark}
                    />
                  ) : null}
                  <View style={styles.replyDivider}>
                    <Text style={[styles.replyCountLabel, { color: textSecondary }]}>
                      {replies.length} Replies
                    </Text>
                  </View>
                </View>
              </Animated.View>
            );
          }}
          ListEmptyComponent={() => (
            isLoading ? (
              <ActivityIndicator size="large" color={primaryTint} style={{ marginTop: 40 }} />
            ) : (
              <Text style={[styles.emptyText, { color: textSecondary }]}>
                No replies yet. Be the first to join the discussion!
              </Text>
            )
          )}
        />

        {replyingTo && (
          <View style={[styles.replyingBanner, { backgroundColor: subtleBgPrimary, borderTopColor: borderDefault }]}>
            <Text style={[styles.replyingBannerText, { color: primaryTint }]}>
              Replying to @{replyingTo.name}
            </Text>
            <Pressable onPress={() => setReplyingTo(null)} hitSlop={10}>
              <Ionicons name="close-circle" size={18} color={primaryTint} />
            </Pressable>
          </View>
        )}

        <View style={[styles.inputBar, { backgroundColor: appBackground, borderTopColor: borderDefault, paddingBottom: Platform.OS === 'ios' ? insets.bottom : Math.max(insets.bottom, 12) }]}>
          <TextInput
            style={[styles.textInput, { backgroundColor: borderDefault + '30', color: textColor }]}
            placeholder={replyingTo ? `Reply to ${replyingTo.name}...` : "Write a reply..."}
            placeholderTextColor={textSecondary}
            value={inputText}
            onChangeText={setInputText}
            multiline
            maxLength={500}
          />
          <Pressable
            style={[styles.sendBtn, { backgroundColor: inputText.trim() ? primaryTint : borderDefault + '50' }]}
            onPress={handleSend}
            disabled={!inputText.trim() || isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator size="small" color="#FFF" />
            ) : (
              <Ionicons name="send" size={16} color="#FFF" style={{ marginLeft: 2 }} />
            )}
          </Pressable>
        </View>
      </KeyboardAvoidingView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1 },
  backBtn: { padding: 4 },
  headerTitle: { fontFamily: THEME.font.bold, fontSize: 18, letterSpacing: -0.2 },
  listContent: { paddingBottom: 24 },
  originalPostWrap: { padding: 16, paddingBottom: 8 },
  replyDivider: { marginTop: 16, paddingHorizontal: 8, paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: 'transparent' },
  replyCountLabel: { fontFamily: THEME.font.bold, fontSize: 14 },

  replyCard: { paddingVertical: 16, paddingRight: 24, borderBottomWidth: 1 },

  replyBadgeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6, gap: 4, marginLeft: 38 },
  replyBadgeText: { fontFamily: THEME.font.bold, fontSize: 11 },

  replyHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  replyHeaderLeft: { flexDirection: 'row', alignItems: 'center' },

  replyAvatar: { width: 28, height: 28, borderRadius: 14, borderWidth: 1, marginRight: 10 },
  replyAuthor: { fontFamily: THEME.font.bold, fontSize: 13 },
  replyTime: { fontFamily: THEME.font.regular, fontSize: 11, marginTop: 1 },
  replyBody: { fontFamily: THEME.font.regular, fontSize: 14, lineHeight: 20, marginLeft: 38 },

  replyFooter: { flexDirection: 'row', alignItems: 'center', marginTop: 10, marginLeft: 38 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: 4, paddingRight: 12 },
  actionText: { fontFamily: THEME.font.bold, fontSize: 12 },

  emptyText: { textAlign: 'center', marginTop: 40, fontFamily: THEME.font.regular, fontSize: 14 },

  replyingBanner: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, borderTopWidth: 1 },
  replyingBannerText: { fontFamily: THEME.font.bold, fontSize: 13 },

  inputBar: { flexDirection: 'row', alignItems: 'flex-end', paddingHorizontal: 16, paddingTop: 12, borderTopWidth: 1, gap: 12 },
  textInput: { flex: 1, minHeight: 40, maxHeight: 120, borderRadius: 20, paddingHorizontal: 16, paddingTop: 10, paddingBottom: 10, fontFamily: THEME.font.regular, fontSize: 14 },
  sendBtn: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginBottom: 2 }
});
