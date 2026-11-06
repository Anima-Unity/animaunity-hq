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

  // ✅ STATE BARU UNTUK PAGINATION (INFINITE SCROLL)
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const [isUpvoting, setIsUpvoting] = useState<Record<string, boolean>>({});
  const [isBookmarking, setIsBookmarking] = useState<Record<string, boolean>>({});

  const fetchPosts = useCallback(async (category: TopicFilter, pageNum = 0, isAppend = false, isSilent = false) => {
    if (!isSilent && pageNum === 0) setIsLoading(true);
    if (pageNum > 0) setIsLoadingMore(true);

    try {
      // Set size ke 10 agar efek infinite scroll terasa saat test
      const queryParams: Record<string, any> = { page: pageNum, size: 10 };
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
        isUpvotedByMe: p.isUpvotedByMe === true || p.upvotedByMe === true || p.isUpvoted === true,
        isBookmarkedByMe: p.isBookmarkedByMe === true || p.bookmarkedByMe === true || p.isBookmarked === true,
      }));

      // ✅ LOGIKA APPEND DATA UNTUK INFINITE SCROLL
      setPosts(prev => isAppend ? [...prev, ...formattedPosts] : formattedPosts);
      
      // ✅ Cek flag `last` dari Spring Boot Pageable
      setHasMore(!data.last); 
      setPage(pageNum);
    } catch (error: any) {
      console.error('Failed to fetch community posts:', error);
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchPosts(activeFilter, 0, false, true); // Reset ke page 0 saat refresh
    setRefreshing(false);
  }, [activeFilter, fetchPosts]);

  useFocusEffect(
    useCallback(() => {
      fetchPosts(activeFilter, 0, false, true); // Selalu reset ke page 0 saat fokus tab
    }, [activeFilter, fetchPosts])
  );

  // ✅ FUNGSI LOAD MORE UNTUK DIPANGGIL DI onEndReached
  const loadMore = useCallback(() => {
    if (isLoadingMore || !hasMore || isLoading) return;
    fetchPosts(activeFilter, page + 1, true, true);
  }, [isLoadingMore, hasMore, isLoading, activeFilter, page, fetchPosts]);

  // ✅ Modifikasi filter untuk me-reset page
  const handleFilterPress = (f: TopicFilter) => {
    setIsLoading(true);
    setActiveFilter(f);
    setPage(0);
    setHasMore(true);
    fetchPosts(f, 0, false, false);
  };

  const toggleUpvote = useCallback(async (postId: string) => {
    if (isUpvoting[postId]) return;
    setIsUpvoting(prev => ({ ...prev, [postId]: true }));
    try {
      const { data } = await api.post(`/community/posts/${postId}/upvote`);
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setPosts(prev => prev.map(p =>
        p.id === postId ? { ...p, isUpvotedByMe: data.isUpvoted, upvotes: data.upvoteCount } : p
      ));
    } catch (error: any) {
      console.error('Failed to toggle upvote:', error);
    } finally {
      setIsUpvoting(prev => ({ ...prev, [postId]: false }));
    }
  }, [isUpvoting]);

  const toggleBookmark = useCallback(async (postId: string) => {
    if (isBookmarking[postId]) return;
    setIsBookmarking(prev => ({ ...prev, [postId]: true }));
    try {
      const { data } = await api.post(`/community/posts/${postId}/bookmark`);
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setPosts(prev => prev.map(p =>
        p.id === postId ? { ...p, isBookmarkedByMe: data.isBookmarked } : p
      ));
    } catch (error: any) {
      console.error('Failed to toggle bookmark:', error);
    } finally {
      setIsBookmarking(prev => ({ ...prev, [postId]: false }));
    }
  }, [isBookmarking]);

  const pinnedThreads = posts.filter((post) => post.isPinned);
  const filteredFeeds = posts.filter((post) => !post.isPinned);

  return {
    activeFilter,
    pinnedThreads,
    filteredFeeds,
    isLoading,
    isLoadingMore, // ✅ Export status ini
    hasMore,       // ✅ Export status ini
    handleFilterPress,
    handleGuidelinesPress: () => console.log('Navigating Guidelines...'),
    handleCreatePostPress: () => router.push('/community/create'),
    refreshing,
    onRefresh,
    loadMore,      // ✅ Export fungsi ini
    toggleUpvote,
    toggleBookmark,
  };
}
