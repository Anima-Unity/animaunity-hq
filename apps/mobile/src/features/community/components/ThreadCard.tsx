// features/community/components/ThreadCard.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/Theme';
import BentoCard from '@/components/ui/atoms/BentoCard';
import { useThemeColor } from '@/hooks/useThemeColor';

// 1. STRUKTUR DATA YANG LEBIH KOMPLEKS & REALISTIS
export interface ComplexThread {
  id: string;
  title: string;
  snippet?: string;
  tag: string;
  urgency?: 'normal' | 'urgent' | 'resolved';
  author: string;
  authorAvatar?: string;
  timeAgo: string;
  replies: number;
  views?: number;
  upvotes: number;
  mediaUrl?: string; // Lampiran foto opsional
  latestReply?: {    // Pratinjau komentar terakhir
    user: string;
    text: string;
  };
}

interface ThreadCardProps {
  data: ComplexThread;
  onPress?: () => void;
}

export function ThreadCard({ data, onPress }: ThreadCardProps) {
  // Master Adaptive Design Tokens (Light/Dark Mode Aware)
  const textColor = useThemeColor({}, 'text');
  const textSecondary = useThemeColor({}, 'textSecondary');
  const cardBg = useThemeColor({}, 'card');
  const borderDefault = useThemeColor({}, 'border');
  const paperBg = useThemeColor({}, 'background');
  
  const primaryTint = useThemeColor({}, 'tint');       // Forest Green
  const accentColor = useThemeColor({}, 'accent');       // Soft Red State
  const successColor = useThemeColor({}, 'success');     // Calm Green
  const warningColor = useThemeColor({}, 'warning');     // Gentle Amber
  
  const subtleBgPrimary = useThemeColor({}, 'subtleBgPrimary');
  const subtleBgAccent = useThemeColor({}, 'subtleBgAccent');
  const subtleBgSuccess = useThemeColor({}, 'subtleBgSuccess');

  // State Lokal untuk Simulasi Interaksi Mikro
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  // Resolusi Warna Status Urgensi
  const getUrgencyStyles = () => {
    if (data.urgency === 'urgent') return { bg: subtleBgAccent, text: accentColor, label: 'Urgent SOS' };
    if (data.urgency === 'resolved') return { bg: subtleBgSuccess, text: successColor, label: 'Resolved' };
    return { bg: borderDefault + '30', text: textSecondary, label: 'Discussion' };
  };

  const urgency = getUrgencyStyles();

  return (
    <View style={styles.threadWrap}>
      <Pressable onPress={onPress} style={styles.pressableTarget}>
        <BentoCard 
          bg={cardBg} 
          borderColor={borderDefault}
          radius={THEME.border.radius} 
          noShadow={false}
          style={styles.cardBase}
        >
          
          {/* ================= TOP BAR: AUTHOR PROFILE & STATUS ================= */}
          <View style={styles.threadTop}>
            <View style={styles.authorRow}>
              <View style={[styles.avatarFrame, { borderColor: borderDefault }]}>
                <Image 
                  source={{ uri: data.authorAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80' }} 
                  style={styles.avatarImg} 
                />
              </View>
              <View style={styles.authorMeta}>
                <Text style={[styles.authorName, { color: textColor }]} numberOfLines={1}>{data.author}</Text>
                <Text style={[styles.timestamp, { color: textSecondary }]}>{data.timeAgo}</Text>
              </View>
            </View>

            {/* Bookmark Action Trigger */}
            <Pressable onPress={() => setBookmarked(!bookmarked)} hitSlop={8}>
              <Ionicons 
                name={bookmarked ? "bookmark" : "bookmark-outline"} 
                size={18} 
                color={bookmarked ? primaryTint : textSecondary} 
              />
            </Pressable>
          </View>

          {/* ================= MIDDLE BAR: TEXT CONTENT ================= */}
          <Text style={[styles.threadTitle, { color: textColor }]} numberOfLines={2}>{data.title}</Text>
          
          {data.snippet && (
            <Text style={[styles.threadSnippet, { color: textSecondary }]} numberOfLines={2}>
              {data.snippet}
            </Text>
          )}

          {/* ================= MEDIA ATTACHMENT BLOCK (CONDITIONAL) ================= */}
          {data.mediaUrl && (
            <View style={[styles.mediaWrapper, { borderColor: borderDefault }]}>
              <Image source={{ uri: data.mediaUrl }} style={styles.mediaImg} />
            </View>
          )}

          {/* ================= BADGES ROW ================= */}
          <View style={styles.badgeRow}>
            <View style={[styles.tagPill, { backgroundColor: subtleBgPrimary }]}>
              <Text style={[styles.tagText, { color: primaryTint }]}>#{data.tag}</Text>
            </View>
            <View style={[styles.tagPill, { backgroundColor: urgency.bg }]}>
              <Text style={[styles.tagText, { color: urgency.text }]}>{urgency.label}</Text>
            </View>
          </View>

          {/* ================= NESTED INTERACTION: LATEST REPLY PREVIEW ================= */}
          {data.latestReply && (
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

          {/* ================= BOTTOM BAR: ACTIONS & ENGAGEMENT MATRIX ================= */}
          <View style={[styles.threadStats, { borderTopColor: borderDefault + '40' }]}>
            
            {/* Left Actions Matrix */}
            <View style={styles.actionGroup}>
              {/* Upvote Button */}
              <Pressable 
                style={[styles.interactiveStatItem, liked && { backgroundColor: subtleBgSuccess }]} 
                onPress={() => setLiked(!liked)}
              >
                <Ionicons 
                  name={liked ? "arrow-up-circle" : "arrow-up-circle-outline"} 
                  size={16} 
                  color={liked ? successColor : textSecondary} 
                />
                <Text style={[styles.statText, { color: liked ? successColor : textSecondary }]}>
                  {liked ? data.upvotes + 1 : data.upvotes}
                </Text>
              </Pressable>

              {/* Replies Counter */}
              <View style={styles.interactiveStatItem}>
                <Ionicons name="chatbubbles-outline" size={15} color={textSecondary} />
                <Text style={[styles.statText, { color: textSecondary }]}>{data.replies}</Text>
              </View>
            </View>

            {/* Right Meta (Views counter) */}
            {data.views && (
              <View style={styles.viewMeta}>
                <Ionicons name="eye-outline" size={13} color={textSecondary} style={{ opacity: 0.7 }} />
                <Text style={[styles.viewText, { color: textSecondary }]}>{data.views} views</Text>
              </View>
            )}

          </View>

        </BentoCard>
      </Pressable>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STYLES - ZERO CLIPPING MODERN LUXURY ARCHITECTURE
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  threadWrap: { 
    width: '100%' 
  },
  pressableTarget: { 
    width: '100%' 
  },
  cardBase: { 
    padding: 16 
  },
  
  // --- AUTHOR INFRASTRUCTURE ---
  threadTop: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 12 
  },
  authorRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    flex: 1, 
    marginRight: 12 
  },
  avatarFrame: { 
    width: 32, 
    height: 32, 
    borderRadius: 16, 
    overflow: 'hidden', 
    borderWidth: 1 
  },
  avatarImg: { 
    width: '100%', 
    height: '100%' 
  },
  authorMeta: { 
    marginLeft: 8, 
    flex: 1 
  },
  authorName: { 
    fontFamily: THEME.font.bold, 
    fontSize: 13, 
    letterSpacing: -0.1 
  },
  timestamp: { 
    fontFamily: THEME.font.regular, 
    fontSize: 11, 
    marginTop: 1 
  },

  // --- MAIN TEXT HIERARCHY ---
  threadTitle: { 
    fontFamily: THEME.font.bold, 
    fontSize: 16, 
    lineHeight: 22, 
    letterSpacing: -0.2, 
    marginBottom: 4 
  },
  threadSnippet: { 
    fontFamily: THEME.font.regular, 
    fontSize: 13, 
    lineHeight: 18, 
    marginBottom: 12 
  },

  // --- PREMIUM MEDIA PREVIEW FRAME ---
  mediaWrapper: { 
    width: '100%', 
    height: 150, 
    borderRadius: 12, 
    overflow: 'hidden', 
    borderWidth: 1, 
    marginBottom: 12 
  },
  mediaImg: { 
    width: '100%', 
    height: '100%', 
    resizeMode: 'cover' 
  },

  // --- MULTI-CHIPS BADGES ---
  badgeRow: { 
    flexDirection: 'row', 
    gap: 6, 
    marginBottom: 12, 
    flexWrap: 'wrap' 
  },
  tagPill: { 
    paddingHorizontal: 8, 
    paddingVertical: 2, 
    borderRadius: 99 
  },
  tagText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 10, 
    letterSpacing: -0.1 
  },

  // --- NESTED PREVIEW BOX (COMPLEX COMPONENT NESTING) ---
  replyPreviewBlock: { 
    paddingHorizontal: 10, 
    paddingVertical: 8, 
    borderRadius: 8, 
    marginBottom: 14, 
    gap: 1 
  },
  replyHeaderRow: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  replyTurnIcon: { 
    transform: [{ scaleX: -1 }], 
    marginRight: 4, 
    opacity: 0.6 
  },
  replyUser: { 
    fontFamily: THEME.font.bold, 
    fontSize: 11, 
    opacity: 0.85 
  },
  replyText: { 
    fontFamily: THEME.font.regular, 
    fontSize: 12, 
    paddingLeft: 16 
  },

  // --- ACTION CONTROLS FOOTER BAR ---
  threadStats: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    borderTopWidth: 1, 
    paddingTop: 10 
  },
  actionGroup: { 
    flexDirection: 'row', 
    gap: 8 
  },
  interactiveStatItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 8, 
    paddingVertical: 4, 
    borderRadius: 99, 
    gap: 4 
  },
  statText: { 
    fontFamily: THEME.font.bold, 
    fontSize: 12 
  },
  viewMeta: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 4, 
    paddingRight: 4 
  },
  viewText: { 
    fontFamily: THEME.font.regular, 
    fontSize: 11 
  }
});
