import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PALETTE } from '@/constants/Colors';
import { THEME } from '@/constants/Theme';
import { BentoCard } from '@/components/ui';
import { Thread } from '../hooks/useCommunity';

interface ThreadCardProps {
  data: Thread;
}

export function ThreadCard({ data }: ThreadCardProps) {
  const isPinned = data.isPinned ?? false;

  return (
    <View style={styles.threadWrap}>
      <BentoCard 
        bg={isPinned ? PALETTE.card : PALETTE.paper} 
        shadowBg={isPinned ? PALETTE.coral : PALETTE.ink} 
        radius={16} 
        style={[styles.cardBase, isPinned ? styles.pinnedCard : undefined]}
      >
        <View style={styles.threadTop}>
          <View style={[styles.tagWrap, { backgroundColor: data.tagBg }]}>
            <Text style={[styles.tagText, { color: isPinned ? '#FFFFFF' : PALETTE.ink }]}>
              {data.tag}
            </Text>
          </View>
          <Text style={styles.timestamp}>{data.author} • {data.timeAgo}</Text>
        </View>

        <Text style={styles.threadTitle}>{data.title}</Text>
        
        {data.snippet && (
          <Text style={styles.threadSnippet} numberOfLines={2}>
            {data.snippet}
          </Text>
        )}
        
        <View style={styles.threadStats}>
          <View style={styles.statItem}>
            <Ionicons name="chatbox" size={14} color={PALETTE.ink} />
            <Text style={styles.statText}>{data.replies} REPLIES</Text>
          </View>
          
          {data.views && (
            <View style={styles.statItem}>
              <Ionicons name="eye" size={14} color={PALETTE.ink} />
              <Text style={styles.statText}>{data.views} VIEWS</Text>
            </View>
          )}

          {data.upvotes !== undefined && (
            <View style={styles.statItem}>
              <Ionicons name="arrow-up-circle" size={14} color={PALETTE.green} />
              <Text style={styles.statText}>+{data.upvotes} UPVOTES</Text>
            </View>
          )}
        </View>
      </BentoCard>
    </View>
  );
}

const styles = StyleSheet.create({
  threadWrap: { marginBottom: 16 },
  cardBase: { padding: 16 },
  pinnedCard: { borderWidth: 2, borderColor: PALETTE.coral },
  threadTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  tagWrap: { paddingHorizontal: 6, paddingVertical: 3, borderRadius: 4 },
  tagText: { fontFamily: THEME.font.monoBold, fontSize: 8, letterSpacing: 1 },
  timestamp: { fontFamily: THEME.font.monoBold, fontSize: 9, color: PALETTE.gray },
  threadTitle: { fontFamily: THEME.font.bold, fontSize: 16, color: PALETTE.ink, marginBottom: 8, lineHeight: 22 },
  threadSnippet: { fontFamily: THEME.font.monoBold, fontSize: 11, color: PALETTE.gray, lineHeight: 16, marginBottom: 16 },
  threadStats: { flexDirection: 'row', borderTopWidth: 1, borderColor: PALETTE.ink, paddingTop: 12, gap: 16 },
  statItem: { flexDirection: 'row', alignItems: 'center' },
  statText: { fontFamily: THEME.font.monoBold, fontSize: 10, color: PALETTE.ink, marginLeft: 6, letterSpacing: 0.5 },
});
