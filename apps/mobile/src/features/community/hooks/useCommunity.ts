// apps/mobile/src/features/community/hooks/useCommunity.ts
import { useState, useCallback } from 'react';
import { LayoutAnimation, Platform, UIManager } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { api } from '@/services/api/client';
import { router } from 'expo-router';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export type TopicFilter = 'ALL' | 'RESCUE_LOGS' | 'VET_ADVICE' | 'URGENT_SOS' | 'ANNOUNCEMENT';

export interface Thread {
  id: string;
  tag: string;
  tagBg: string;
  author: string;
  avatarUrl?: string;
  timeAgo: string;
  title: string;
  snippet?: string;
  body?: string;
  replies: number;
  views?: string;
  upvotes?: number;
  isPinned?: boolean;
  isUpvotedByMe?: boolean;
  isBookmarkedByMe?: boolean;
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

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'ANNOUNCEMENT': return '#ff4757';
    case 'VET_ADVICE': return '#f1c40f';
    case 'RESCUE_LOGS': return '#2ecc71';
    case 'URGENT_SOS': return '#e74c3c';
    default: return '#3498db';
  }
};

export function useCommunity() {
  const [activeFilter, setActiveFilter] = useState<TopicFilter>('ALL');
  const [posts, setPosts] = useState<Thread[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  
  // State untuk mengunci tombol upvote per post saat API sedang loading
  const [isUpvoting, setIsUpvoting] = useState<Record<string, boolean>>({});

  const fetchPosts = useCallback(async (category: TopicFilter, isSilent = false) => {
    if (!isSilent) setIsLoading(true);

    try {
      const queryParams: Record<string, any> = { page: 0, size: 20 };
      if (category !== 'ALL') queryParams.category = category;

      const { data } = await api.get('/community/posts', { params: queryParams });

      const formattedPosts: Thread[] = data.content.map((p: any) => ({
        id: p.id,
        tag: p.category,
        tagBg: getCategoryColor(p.category),
        author: p.author.name,
        avatarUrl: p.author.avatarUrl || undefined,
        timeAgo: formatTimeAgo(p.createdAt),
        title: p.title,
        snippet: p.bodySnippet,
        body: p.body,
        replies: Number(p.replyCount) || 0,
        views: (p.viewCount > 1000 ? (p.viewCount/1000).toFixed(1) + 'K' : p.viewCount.toString()),
        upvotes: Number(p.upvoteCount) || 0,
        isPinned: p.isPinned,
        isUpvotedByMe: p.isUpvotedByMe === true,
        isBookmarkedByMe: p.isBookmarkedByMe === true,
      }));

      setPosts(formattedPosts);
    } catch (error: any) {
      console.error('Failed to fetch community posts:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchPosts(activeFilter, true);
    setRefreshing(false);
  }, [activeFilter, fetchPosts]);

  useFocusEffect(
    useCallback(() => {
      fetchPosts(activeFilter, true);
    }, [activeFilter, fetchPosts])
  );

  const toggleUpvote = useCallback(async (postId: string) => {
    // 1. Guard Clause: Jangan lakukan apa-apa kalau tombol ini sedang diproses (mencegah spam click)
    if (isUpvoting[postId]) return;

    // 2. Lock UI: Tandai bahwa API sedang berjalan
    setIsUpvoting(prev => ({ ...prev, [postId]: true }));

    try {
      // 3. Tembak API
      const { data } = await api.post(`/community/posts/${postId}/upvote`);
      
      // Animasi halus agar pergantian warna/angka tidak kaku
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      
      // 4. Source of Truth: Timpa data lokal SEPENUHNYA dengan respons dari backend
      setPosts(prev => prev.map(p =>
        p.id === postId
          ? { ...p, isUpvotedByMe: data.isUpvoted, upvotes: data.upvoteCount }
          : p
      ));
    } catch (error: any) {
      console.error('Failed to toggle upvote:', error);
      // Jika error, tidak perlu rollback karena kita tidak mengubah state lokal sebelumnya
    } finally {
      // 5. Unlock UI
      setIsUpvoting(prev => ({ ...prev, [postId]: false }));
    }
  }, [isUpvoting]);

  const pinnedThreads = posts.filter((post) => post.isPinned);
  const filteredFeeds = posts.filter((post) => !post.isPinned);

  return {
    activeFilter,
    pinnedThreads,
    filteredFeeds,
    isLoading,
    handleFilterPress: (f: TopicFilter) => { setIsLoading(true); setActiveFilter(f); },
    handleGuidelinesPress: () => console.log('Navigating Guidelines...'),
    handleCreatePostPress: () => router.push('/community/create'),
    refreshing,
    onRefresh,
    toggleUpvote,
  };
}
