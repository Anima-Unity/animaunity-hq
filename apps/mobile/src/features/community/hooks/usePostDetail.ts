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
  parentId?: string;
  replyToUsername?: string;
  level?: number; 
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

const buildThreadedReplies = (rawReplies: any[]): Reply[] => {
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
      flattened.push({
        id: node.id,
        author: node.author,
        avatarUrl: node.avatarUrl,
        body: node.body,
        timeAgo: node.timeAgo,
        parentId: node.parentId,
        replyToUsername: node.replyToUsername,
        level: Math.min(currentLevel, 2) 
      });
      if (node.children.length > 0) {
        flatten(node.children, currentLevel + 1);
      }
    });
  };

  flatten(roots, 0);
  return flattened;
};

export function usePostDetail(postId: string) {
  const [fullPost, setFullPost] = useState<ComplexThread | null>(null);
  const [replies, setReplies] = useState<Reply[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false); 

  const fetchDetailAndReplies = useCallback(async (isSilent = false) => {
    if (!postId) return;
    
    if (!isSilent) setIsLoading(true); 
    
    try {
      const [postRes, replyRes] = await Promise.all([
        api.get(`/community/posts/${postId}`),
        api.get(`/community/posts/${postId}/replies`)
      ]);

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
        replies: p.replyCount,
        views: p.viewCount,
        upvotes: p.upvoteCount,
        isPinned: p.isPinned,
        isUpvotedByMe: p.isUpvotedByMe,
        isBookmarkedByMe: p.isBookmarkedByMe,
      });

      const threadedReplies = buildThreadedReplies(replyRes.data);
      setReplies(threadedReplies);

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
    await fetchDetailAndReplies(true);
    setIsRefreshing(false);
  };

  const sendReply = async (body: string, parentId?: string) => {
    if (!body.trim() || !postId) return false;
    setIsSubmitting(true);
    try {
      await api.post(`/community/posts/${postId}/replies`, { body, parentId });
      await fetchDetailAndReplies(true); 
      return true;
    } catch (error) {
      console.error('Failed to send reply:', error);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return { fullPost, replies, isLoading, isSubmitting, isRefreshing, handleRefresh, sendReply };
}
