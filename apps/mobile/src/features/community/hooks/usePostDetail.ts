import { useState, useCallback } from 'react';
import { useFocusEffect } from 'expo-router';
import { api } from '@/services/api/client';
import { ComplexThread } from '../components/ThreadCard';

export interface Reply {
  id: string;
  author: string;
  avatarUrl?: string;
  body: string;
  timeAgo: string;
}

const formatTimeAgo = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return `${diffInSeconds}S AGO`;
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes}M AGO`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}H AGO`;
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays}D AGO`;
};

// Helper untuk warna kategori senada dengan useCommunity.ts
const getCategoryColor = (category: string) => {
  switch (category) {
    case 'ANNOUNCEMENT': return '#ff4757';
    case 'VET_ADVICE': return '#f1c40f';
    case 'RESCUE_LOGS': return '#2ecc71';
    case 'URGENT_SOS': return '#e74c3c';
    default: return '#3498db';
  }
};

export function usePostDetail(postId: string) {
  const [fullPost, setFullPost] = useState<ComplexThread | null>(null);
  const [replies, setReplies] = useState<Reply[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch Data (Post & Replies in parallel)
  const fetchDetailAndReplies = useCallback(async () => {
    if (!postId) return;
    setIsLoading(true);
    try {
      const [postRes, replyRes] = await Promise.all([
        api.get(`/community/posts/${postId}`),
        api.get(`/community/posts/${postId}/replies`)
      ]);

      // 1. Map Post Detail
      const p = postRes.data;
      setFullPost({
        id: p.id,
        tag: p.category,
        tagBg: getCategoryColor(p.category),
        author: p.author.name,
        avatarUrl: p.author.avatarUrl || undefined,
        timeAgo: formatTimeAgo(p.createdAt),
        title: p.title,
        snippet: p.bodySnippet,
        body: p.body, // ✅ Full text payload from backend
        replies: p.replyCount,
        views: p.viewCount,
        upvotes: p.upvoteCount,
        isPinned: p.isPinned,
        isUpvotedByMe: p.isUpvotedByMe,
        isBookmarkedByMe: p.isBookmarkedByMe,
      });

      // 2. Map Replies
      const formattedReplies: Reply[] = replyRes.data.map((r: any) => ({
        id: r.id,
        author: r.author.name,
        avatarUrl: r.author.avatarUrl || undefined,
        body: r.body,
        timeAgo: formatTimeAgo(r.createdAt),
      }));
      setReplies(formattedReplies);

    } catch (error) {
      console.error('Failed to fetch post detail or replies:', error);
    } finally {
      setIsLoading(false);
    }
  }, [postId]);

  useFocusEffect(
    useCallback(() => {
      fetchDetailAndReplies();
    }, [fetchDetailAndReplies])
  );

  // POST NEW REPLY
  const sendReply = async (body: string) => {
    if (!body.trim() || !postId) return false;
    setIsSubmitting(true);
    try {
      await api.post(`/community/posts/${postId}/replies`, { body });
      await fetchDetailAndReplies(); // Refresh komentar dan statistik replyCount
      return true;
    } catch (error) {
      console.error('Failed to send reply:', error);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return { fullPost, replies, isLoading, isSubmitting, sendReply, fetchDetailAndReplies };
}
