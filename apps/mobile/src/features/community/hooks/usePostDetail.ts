// apps/mobile/src/features/community/hooks/usePostDetail.ts
import { useState, useCallback, useMemo, useRef } from 'react';
import { useFocusEffect } from 'expo-router';
import { api } from '@/services/api/client';
import { ComplexThread } from '../components/ThreadCard';

export interface Reply {
  id: string;
  author: string;
  avatarUrl?: string;
  body: string;
  timeAgo: string;
  parentId?: string;
  replyToUsername?: string;
  level?: number; 
  childCount?: number;     
  isCollapsed?: boolean;   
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

const countDeepChildren = (node: any): number => {
  let count = node.children.length;
  node.children.forEach((child: any) => {
    count += countDeepChildren(child);
  });
  return count;
};

const buildThreadedReplies = (rawReplies: any[], collapsedIds: Set<string>): Reply[] => {
  const replyMap = new Map();

  rawReplies.forEach(r => {
    replyMap.set(r.id, {
      id: r.id,
      author: r.author.name,
      avatarUrl: r.author.avatarUrl || undefined,
      body: r.body,
      timeAgo: formatTimeAgo(r.createdAt),
      parentId: r.parentId || undefined,
      replyToUsername: r.replyToUsername || undefined,
      children: [] 
    });
  });

  const roots: any[] = [];
  rawReplies.forEach(r => {
    if (r.parentId && replyMap.has(r.parentId)) {
      replyMap.get(r.parentId).children.push(replyMap.get(r.id));
    } else {
      roots.push(replyMap.get(r.id));
    }
  });

  const flattened: Reply[] = [];
  const flatten = (nodes: any[], currentLevel: number) => {
    nodes.forEach(node => {
      const isCollapsed = collapsedIds.has(node.id);
      flattened.push({
        id: node.id,
        author: node.author,
        avatarUrl: node.avatarUrl,
        body: node.body,
        timeAgo: node.timeAgo,
        parentId: node.parentId,
        replyToUsername: node.replyToUsername,
        level: Math.min(currentLevel, 2),
        childCount: countDeepChildren(node), 
        isCollapsed: isCollapsed             
      });
      
      if (node.children.length > 0 && !isCollapsed) {
        flatten(node.children, currentLevel + 1);
      }
    });
  };

  flatten(roots, 0);
  return flattened;
};

export function usePostDetail(postId: string) {
  const [fullPost, setFullPost] = useState<ComplexThread | null>(null);
  const [rawReplies, setRawReplies] = useState<any[]>([]);
  const [collapsedIds, setCollapsedIds] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false); 

  const hasCountedView = useRef(false);
  const [isUpvoting, setIsUpvoting] = useState(false);
  const [isBookmarking, setIsBookmarking] = useState(false);

  const replies = useMemo(() => {
    return buildThreadedReplies(rawReplies, collapsedIds);
  }, [rawReplies, collapsedIds]);

  const fetchDetailAndReplies = useCallback(async (isSilent = false) => {
    if (!postId) return;
    if (!isSilent) setIsLoading(true); 
    
    try {
      const shouldCountView = !hasCountedView.current;

      const [postRes, replyRes] = await Promise.all([
        api.get(`/community/posts/${postId}`, { params: { countView: shouldCountView } }),
        api.get(`/community/posts/${postId}/replies`)
      ]);

      if (shouldCountView) {
        hasCountedView.current = true;
      }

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
        body: p.body,
        replies: Number(p.replyCount) || 0,
        views: p.viewCount,
        upvotes: Number(p.upvoteCount) || 0,
        isPinned: p.isPinned,
        
        // ✅ DEFENSIVE MAPPING: Kita tangkap semua kemungkinan nama key dari JSON Backend
        isUpvotedByMe: p.isUpvotedByMe === true || p.upvotedByMe === true || p.isUpvoted === true,
        isBookmarkedByMe: p.isBookmarkedByMe === true || p.bookmarkedByMe === true || p.isBookmarked === true,
      });

      setRawReplies(replyRes.data);

      if (!isSilent) {
        const initialCollapsed = new Set<string>();
        replyRes.data.forEach((r: any) => {
          if (r.parentId) {
            initialCollapsed.add(r.parentId);
          }
        });
        setCollapsedIds(initialCollapsed);
      }

    } catch (error) {
      console.error('Failed to fetch post detail or replies:', error);
    } finally {
      if (!isSilent) setIsLoading(false);
    }
  }, [postId]);

  useFocusEffect(
    useCallback(() => {
      fetchDetailAndReplies();
    }, [fetchDetailAndReplies])
  );

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchDetailAndReplies(false);
    setIsRefreshing(false);
  };

  const sendReply = async (body: string, parentId?: string) => {
    if (!body.trim() || !postId) return false;
    setIsSubmitting(true);
    try {
      await api.post(`/community/posts/${postId}/replies`, { body, parentId });
      
      if (parentId) {
        setCollapsedIds(prev => {
          const next = new Set(prev);
          next.delete(parentId);
          return next;
        });
      }
      await fetchDetailAndReplies(true); 
      return true;
    } catch (error) {
      console.error('Failed to send reply:', error);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleCollapse = useCallback((replyId: string) => {
    setCollapsedIds(prev => {
      const next = new Set(prev);
      if (next.has(replyId)) next.delete(replyId); 
      else next.add(replyId); 
      return next;
    });
  }, []);

  const expandAncestorsOf = useCallback((replyId: string) => {
    setCollapsedIds(prev => {
      const next = new Set(prev);
      let current = rawReplies.find(r => r.id === replyId);
      while (current?.parentId) {
        next.delete(current.parentId);
        current = rawReplies.find(r => r.id === current.parentId);
      }
      return next;
    });
  }, [rawReplies]);

  const toggleUpvote = useCallback(async () => {
    if (isUpvoting || !fullPost) return;
    setIsUpvoting(true);

    try {
      const { data } = await api.post(`/community/posts/${postId}/upvote`);
      
      // ✅ LayoutAnimation DIHAPUS agar tidak muncul layar hitam di Android
      setFullPost(prev => prev ? {
        ...prev,
        isUpvotedByMe: data.isUpvoted,
        upvotes: data.upvoteCount,
      } : prev);
    } catch (error) {
      console.error('Failed to toggle upvote:', error);
    } finally {
      setIsUpvoting(false);
    }
  }, [postId, isUpvoting, fullPost]);

  const toggleBookmark = useCallback(async () => {
    if (isBookmarking || !fullPost) return;
    setIsBookmarking(true);

    try {
      const { data } = await api.post(`/community/posts/${postId}/bookmark`);

      setFullPost(prev => prev ? {
        ...prev,
        isBookmarkedByMe: data.isBookmarked,
      } : prev);
    } catch (error) {
      console.error('Failed to toggle bookmark:', error);
    } finally {
      setIsBookmarking(false);
    }
  }, [postId, isBookmarking, fullPost]);

  return { 
    fullPost, replies, rawReplies, isLoading, isSubmitting, isRefreshing, 
    handleRefresh, sendReply, toggleCollapse, expandAncestorsOf, toggleUpvote,
    toggleBookmark,
  };
}
