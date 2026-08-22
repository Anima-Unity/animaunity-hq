// features/community/components/ThreadCard.tsx
import React, { useRef } from 'react';
import { View, Text, StyleSheet, Image, Pressable, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics'; // ✅ Import Haptics untuk getaran halus
import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard';
import { useThemeColor } from '@/hooks/useThemeColor';

export interface ComplexThread {
  id: string;
  title: string;
  snippet?: string;
  body?: string;
  tag: string;
  tagBg?: string;
  urgency?: 'normal' | 'urgent' | 'resolved';
  author: string;
  avatarUrl?: string;
  timeAgo: string;
  replies: number;
  views?: string | number;
  upvotes?: number;
  isPinned?: boolean;
  isUpvotedByMe?: boolean;
  isBookmarkedByMe?: boolean;
  mediaUrl?: string;
  latestReply?: {
    user: string;
    text: string;
  };
}

interface ThreadCardProps {
  data: ComplexThread;
  onPress?: () => void;
  onUpvote?: () => void;
  onBookmark?: () => void;
  isDetail?: boolean;
}

export function ThreadCard({ data, onPress, onUpvote, onBookmark, isDetail = false }: ThreadCardProps) {
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const cardBg = useThemeColor({}, 'card');
  const borderDefault = useThemeColor({}, 'border');
  const paperBg = useThemeColor({}, 'background');

  const primaryTint = useThemeColor({}, 'tint');
  const accentColor = useThemeColor({}, 'accent');
  const successColor = useThemeColor({}, 'success');

  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');

  const scaleValue = useRef(new Animated.Value(1)).current;
  
  // ✅ ANIMASI BARU: Ikon Upvote Bouncing
  const upvoteIconScale = useRef(new Animated.Value(1)).current;

  const animateScale = (toValue: number) => {
    Animated.spring(scaleValue, {
      toValue,
      useNativeDriver: true,
      tension: 140,
      friction: 14,
    }).start();
  };

  // ✅ Fungsi Trigger Bouncing Effect
  const triggerUpvotePop = () => {
    Animated.sequence([
      Animated.timing(upvoteIconScale, { toValue: 1.3, duration: 120, useNativeDriver: true }),
      Animated.spring(upvoteIconScale, { toValue: 1, tension: 180, friction: 8, useNativeDriver: true }),
    ]).start();
  };

  const getUrgencyStyles = () => {
    if (data.urgency === 'urgent') return { bg: subtleBgAccent, text: accentColor, label: 'Urgent SOS' };
    if (data.urgency === 'resolved') return { bg: subtleBgSuccess, text: successColor, label: 'Resolved' };
    return { bg: borderDefault + '30', text: textSecondary, label: 'Discussion' };
  };

  const urgency = getUrgencyStyles();

  return (
    <View style={styles.threadWrap}>
      <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
        <Pressable
          onPress={onPress}
          onPressIn={() => {
            if (onPress) animateScale(0.97);
          }}
          onPressOut={() => {
            if (onPress) animateScale(1);
          }}
          style={styles.pressableTarget}
          disabled={!onPress}
        >
          <BentoCard
            bg={cardBg}
            borderColor={borderDefault}
            radius={THEME.border.radius}
            noShadow={false}
            style={styles.cardBase}
          >

            <View style={styles.threadTop}>
              <View style={styles.authorRow}>
                <View style={[styles.avatarFrame, { borderColor: borderDefault }]}>
                  <Image
                    source={{ uri: data.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80' }}
                    style={styles.avatarImg}
                  />
                </View>
                <View style={styles.authorMeta}>
                  <Text style={[styles.authorName, { color: textColor }]} numberOfLines={1}>{data.author}</Text>
                  <Text style={[styles.timestamp, { color: textSecondary }]}>{data.timeAgo}</Text>
                </View>
              </View>

              <Pressable
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  if (onBookmark) onBookmark();
                }}
                disabled={!onBookmark}
                hitSlop={8}
              >
                <Ionicons
                  name={data.isBookmarkedByMe ? "bookmark" : "bookmark-outline"}
                  size={18}
                  color={data.isBookmarkedByMe ? primaryTint : textSecondary}
                />
              </Pressable>
            </View>

            <Text style={[styles.threadTitle, { color: textColor }]} numberOfLines={isDetail ? undefined : 2}>{data.title}</Text>

            {(data.body || data.snippet) && (
              <Text
                style={[styles.threadSnippet, { color: textSecondary }]}
                numberOfLines={isDetail ? undefined : 2}
              >
                {isDetail ? (data.body || data.snippet) : data.snippet}
              </Text>
            )}

            {data.mediaUrl && (
              <View style={[styles.mediaWrapper, { borderColor: borderDefault }]}>
                <Image source={{ uri: data.mediaUrl }} style={styles.mediaImg} />
              </View>
            )}

            <View style={styles.badgeRow}>
              <View style={[styles.tagPill, { backgroundColor: data.tagBg || subtleBgPrimary }]}>
                <Text style={[styles.tagText, { color: data.tagBg ? '#FFF' : primaryTint }]}>#{data.tag}</Text>
              </View>
              <View style={[styles.tagPill, { backgroundColor: urgency.bg }]}>
                <Text style={[styles.tagText, { color: urgency.text }]}>{urgency.label}</Text>
              </View>
            </View>

            {data.latestReply && !isDetail && (
              <View style={[styles.replyPreviewBlock, { backgroundColor: paperBg }]}>
                <View style={styles.replyHeaderRow}>
                  <Ionicons name="arrow-turn-down-outline" size={12} color={textSecondary} style={styles.replyTurnIcon} />
                  <Text style={[styles.replyUser, { color: textColor }]}>{data.latestReply.user}</Text>
                </View>
                <Text style={[styles.replyText, { color: textSecondary }]} numberOfLines={1}>
                  {data.latestReply.text}
                </Text>
              </View>
            )}

            <View style={[styles.threadStats, { borderTopColor: borderDefault + '40' }]}>

              <View style={styles.actionGroup}>
                <Pressable
                  style={({ pressed }) => [
                    styles.interactiveStatItem, 
                    data.isUpvotedByMe && { backgroundColor: subtleBgSuccess },
                    pressed && { opacity: 0.6 } // ✅ Efek visual sentuhan
                  ]}
                  onPress={() => {
                    triggerUpvotePop(); // ✅ Jalankan efek mantul
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); // ✅ Getaran ringan
                    if (onUpvote) onUpvote();
                  }}
                  disabled={!onUpvote}
                  hitSlop={6}
                >
                  <Animated.View style={{ transform: [{ scale: upvoteIconScale }] }}>
                    <Ionicons
                      name={data.isUpvotedByMe ? "arrow-up-circle" : "arrow-up-circle-outline"}
                      size={16}
                      color={data.isUpvotedByMe ? successColor : textSecondary}
                    />
                  </Animated.View>
                  <Text style={[styles.statText, { color: data.isUpvotedByMe ? successColor : textSecondary }]}>
                    {data.upvotes || 0}
                  </Text>
                </Pressable>

                <View style={styles.interactiveStatItem}>
                  <Ionicons name="chatbubbles-outline" size={15} color={textSecondary} />
                  <Text style={[styles.statText, { color: textSecondary }]}>{data.replies || 0}</Text>
                </View>
              </View>

              {data.views !== undefined && (
                <View style={styles.viewMeta}>
                  <Ionicons name="eye-outline" size={13} color={textSecondary} style={{ opacity: 0.7 }} />
                  <Text style={[styles.viewText, { color: textSecondary }]}>{data.views} views</Text>
                </View>
              )}

            </View>

          </BentoCard>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  threadWrap: { width: '100%' },
  pressableTarget: { width: '100%' },
  cardBase: { padding: 16 },

  threadTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  authorRow: { flexDirection: 'row', alignItems: 'center', flex: 1, marginRight: 12 },
  avatarFrame: { width: 32, height: 32, borderRadius: 16, overflow: 'hidden', borderWidth: 1 },
  avatarImg: { width: '100%', height: '100%' },
  authorMeta: { marginLeft: 8, flex: 1 },
  authorName: { fontFamily: THEME.font.bold, fontSize: 13, letterSpacing: -0.1 },
  timestamp: { fontFamily: THEME.font.regular, fontSize: 11, marginTop: 1 },

  threadTitle: { fontFamily: THEME.font.bold, fontSize: 16, lineHeight: 22, letterSpacing: -0.2, marginBottom: 4 },
  threadSnippet: { fontFamily: THEME.font.regular, fontSize: 13, lineHeight: 18, marginBottom: 12 },

  mediaWrapper: { width: '100%', height: 150, borderRadius: 12, overflow: 'hidden', borderWidth: 1, marginBottom: 12 },
  mediaImg: { width: '100%', height: '100%', resizeMode: 'cover' },

  badgeRow: { flexDirection: 'row', gap: 6, marginBottom: 12, flexWrap: 'wrap' },
  tagPill: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 99 },
  tagText: { fontFamily: THEME.font.bold, fontSize: 10, letterSpacing: -0.1 },

  replyPreviewBlock: { paddingHorizontal: 10, paddingVertical: 8, borderRadius: 8, marginBottom: 14, gap: 1 },
  replyHeaderRow: { flexDirection: 'row', alignItems: 'center' },
  replyTurnIcon: { transform: [{ scaleX: -1 }], marginRight: 4, opacity: 0.6 },
  replyUser: { fontFamily: THEME.font.bold, fontSize: 11, opacity: 0.85 },
  replyText: { fontFamily: THEME.font.regular, fontSize: 12, paddingLeft: 16 },

  threadStats: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, paddingTop: 10 },
  actionGroup: { flexDirection: 'row', gap: 8 },
  interactiveStatItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 99, gap: 4 },
  statText: { fontFamily: THEME.font.bold, fontSize: 12 },
  viewMeta: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingRight: 4 },
  viewText: { fontFamily: THEME.font.regular, fontSize: 11 }
});