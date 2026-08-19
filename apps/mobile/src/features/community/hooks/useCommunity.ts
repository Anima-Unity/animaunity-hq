import { useState, useCallback, useEffect } from 'react';
import { api } from '@/services/api/client';

export type TopicFilter = 'ALL' | 'RESCUE_LOGS' | 'VET_ADVICE' | 'URGENT_SOS' | 'ANNOUNCEMENT';

export interface Thread {
  id: string;
  tag: string;
  tagBg: string;
  author: string;
  avatarUrl?: string; // Tambahan untuk mencegah error ReactImageView
  timeAgo: string;
  title: string;
  snippet?: string;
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

  const fetchPosts = useCallback(async (category: TopicFilter) => {
    setIsLoading(true);
    try {
      // Gunakan object params agar Axios yang merakit URL-nya dengan aman
      const queryParams: Record<string, any> = {
        page: 0,
        size: 20
      };

      if (category !== 'ALL') {
        queryParams.category = category;
      }

      // Hapus '/api/v1' di awal karena sudah ter-cover di baseURL client.ts
      const { data } = await api.get('/community/posts', {
        params: queryParams
      });

      const formattedPosts: Thread[] = data.content.map((p: any) => ({
        id: p.id,
        tag: p.category,
        tagBg: getCategoryColor(p.category),
        author: p.author.name,
        avatarUrl: p.author.avatarUrl || undefined, // Ubah null jadi undefined
        timeAgo: formatTimeAgo(p.createdAt),
        title: p.title,
        snippet: p.bodySnippet,
        replies: p.replyCount,
        views: (p.viewCount > 1000 ? (p.viewCount/1000).toFixed(1) + 'K' : p.viewCount.toString()),
        upvotes: p.upvoteCount,
        isPinned: p.isPinned,
        isUpvotedByMe: p.isUpvotedByMe,
        isBookmarkedByMe: p.isBookmarkedByMe,
      }));

      setPosts(formattedPosts);
    } catch (error: any) {
      console.error('Failed to fetch community posts:', error);
      // Log spesifik jika backend menolak request
      if (error.response) {
        console.error('SERVER RESPONSE DATA:', error.response.data);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts(activeFilter);
  }, [activeFilter, fetchPosts]);

  const pinnedThreads = posts.filter((post) => post.isPinned);
  const filteredFeeds = posts.filter((post) => !post.isPinned);

  const handleFilterPress = (filter: TopicFilter) => {
    setActiveFilter(filter);
  };

  const handleGuidelinesPress = () => {
    console.log('Navigating to Community Guidelines Module...');
  };

  const handleCreatePostPress = () => {
    console.log('Initializing New Signal Transmission Form...');
  };

  return {
    activeFilter,
    pinnedThreads,
    filteredFeeds,
    isLoading,
    handleFilterPress,
    handleGuidelinesPress,
    handleCreatePostPress
  };
}
