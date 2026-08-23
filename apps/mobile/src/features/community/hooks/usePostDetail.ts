// apps/mobile/src/features/community/hooks/usePostDetail.ts
import { useState, useCallback, useMemo, useRef } from 'react';
import { useFocusEffect, router } from 'expo-router';
import { api } from '@/services/api/client';
import { ComplexThread } from '../components/ThreadCard';
import { useAlertStore } from '@/store/useAlertStore';

export interface Reply {
  id: string;
  author: string;
  authorId: string;
  avatarUrl?: string;
  body: string;
  timeAgo: string;
  parentId?: string;
  replyToUsername?: string;
  level?: number;
  childCount?: number;
  isCollapsed?: boolean;
}

export interface ExtendedComplexThread extends ComplexThread {
  authorId?: string;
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
  if (!node || !node.children) return 0;
  let count = node.children.length;
  node.children.forEach((child: any) => {
    count += countDeepChildren(child);
  });
  return count;
};

const buildThreadedReplies = (rawReplies: any[] = [], collapsedIds: Set<string>): Reply[] => {
  if (!rawReplies || !Array.isArray(rawReplies)) return [];

  const replyMap = new Map();

  rawReplies.forEach(r => {
    replyMap.set(r.id, {
      id: r.id,
      author: r.author?.name || 'Unknown',
      authorId: r.author?.id,
      avatarUrl: r.author?.avatarUrl || undefined,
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
        authorId: node.authorId,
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

// ✅ Tambahkan highlightReplyId sebagai parameter opsional
export function usePostDetail(postId: string, highlightReplyId?: string) {
  const [fullPost, setFullPost] = useState<ExtendedComplexThread | null>(null);
  const [rawReplies, setRawReplies] = useState<any[]>([]);
  const [collapsedIds, setCollapsedIds] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const hasCountedView = useRef(false);
  // ✅ Tracker agar alert missing reply tidak spam saat pull-to-refresh
  const hasWarnedMissingReply = useRef(false); 

  const [isUpvoting, setIsUpvoting] = useState(false);
  const [isBookmarking, setIsBookmarking] = useState(false);

  const { showAlert, hideAlert } = useAlertStore();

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
      const rawData = replyRes.data;
      let fetchedReplies: any[] = [];
      
      if (Array.isArray(rawData)) {
        fetchedReplies = rawData; 
      } else if (rawData && Array.isArray(rawData.data)) {
        fetchedReplies = rawData.data; 
      } else if (rawData && Array.isArray(rawData.content)) {
        fetchedReplies = rawData.content; 
      }

      setFullPost({
        id: p.id,
        tag: p.category,
        tagBg: getCategoryColor(p.category),
        author: p.author?.name || 'Unknown',
        authorId: p.author?.id,
        avatarUrl: p.author?.avatarUrl || undefined,
        timeAgo: formatTimeAgo(p.createdAt),
        title: p.title,
        snippet: p.bodySnippet,
        body: p.body,
        replies: Number(p.replyCount) || 0,
        views: p.viewCount,
        upvotes: Number(p.upvoteCount) || 0,
        isPinned: p.isPinned,
        isUpvotedByMe: p.isUpvotedByMe === true || p.upvotedByMe === true || p.isUpvoted === true,
        isBookmarkedByMe: p.isBookmarkedByMe === true || p.bookmarkedByMe === true || p.isBookmarked === true,
      });

      setRawReplies(fetchedReplies);

      if (!isSilent) {
        const initialCollapsed = new Set<string>();
        fetchedReplies.forEach((r: any) => {
          if (r.parentId) {
            initialCollapsed.add(r.parentId);
          }
        });
        setCollapsedIds(initialCollapsed);
      }

      // ✅ FIX: Cek apakah user datang dari notif dan komentarnya sudah tidak ada
      if (highlightReplyId && !hasWarnedMissingReply.current) {
        const isReplyExist = fetchedReplies.some(r => r.id === highlightReplyId);
        if (!isReplyExist) {
          hasWarnedMissingReply.current = true; // Kunci biar cuma muncul 1x
          setTimeout(() => {
            showAlert({
              type: 'WARNING',
              title: 'Komentar Dihapus',
              message: 'Komentar yang Anda cari sudah dihapus oleh penulisnya.',
              buttons: [{ text: 'Mengerti', onPress: () => hideAlert() }]
            });
          }, 400); // Kasih jeda dikit biar modal muncul smooth setelah screen ke-render
        }
      }

    } catch (error: any) {
      const status = error.response?.status;
      
      if (status === 404 || status === 422) {
        console.warn('Post tidak ditemukan (mungkin sudah dihapus). Status:', status); 
        showAlert({
          type: 'ERROR',
          title: 'Postingan Tidak Ditemukan',
          message: 'Postingan ini mungkin sudah dihapus oleh penulisnya.',
          onCloseAction: () => router.back(),
          buttons: [
            {
              text: 'Kembali',
              onPress: () => hideAlert() 
            }
          ]
        });
      } else {
        console.error('Failed to fetch post detail or replies:', error);
      }
    } finally {
      if (!isSilent) setIsLoading(false);
    }
  }, [postId, highlightReplyId, showAlert, hideAlert]);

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
    } catch (error: any) {
      const status = error.response?.status;
      
      if (status === 404 || status === 422) {
        console.warn('Gagal membalas, post sudah dihapus:', status);
        showAlert({
          type: 'ERROR',
          title: 'Gagal Mengirim',
          message: 'Postingan ini mungkin sudah dihapus.',
          onCloseAction: () => router.back(),
          buttons: [{ text: 'Kembali', onPress: () => hideAlert() }]
        });
      } else {
        console.error('Failed to send reply:', error);
      }
      
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const deletePost = useCallback(() => {
    showAlert({
      type: 'SYSTEM',
      title: 'Hapus Postingan',
      message: 'Yakin mau hapus postingan ini? Postingan yang udah dihapus nggak bisa dikembalikan.',
      buttons: [
        { text: 'Batal', style: 'cancel', onPress: () => hideAlert() },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            hideAlert();
            try {
              setIsSubmitting(true);
              await api.delete(`/community/posts/${postId}`);
              router.back(); 
            } catch (error: any) {
              const status = error.response?.status;
              if (status === 404 || status === 422) {
                console.warn("Post sudah dihapus sebelumnya:", status);
                router.back();
              } else {
                console.error("Gagal menghapus post:", error);
                showAlert({
                  type: 'ERROR',
                  title: 'Gagal',
                  message: 'Terjadi kesalahan saat menghapus postingan.',
                  buttons: [{ text: 'Tutup', onPress: () => hideAlert() }]
                });
              }
            } finally {
              setIsSubmitting(false);
            }
          }
        }
      ]
    });
  }, [postId, showAlert, hideAlert]);

  const deleteReply = useCallback((replyId: string) => {
    showAlert({
      type: 'SYSTEM',
      title: 'Hapus Komentar',
      message: 'Yakin mau hapus komentar ini?',
      buttons: [
        { text: 'Batal', style: 'cancel', onPress: () => hideAlert() },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            hideAlert();
            try {
              setIsSubmitting(true);
              await api.delete(`/community/replies/${replyId}`);
              await fetchDetailAndReplies(true); 
            } catch (error: any) {
              const status = error.response?.status;
              if (status === 404 || status === 422) {
                console.warn("Komentar sudah dihapus sebelumnya:", status);
                await fetchDetailAndReplies(true);
              } else {
                console.error("Gagal menghapus komentar:", error);
                showAlert({
                  type: 'ERROR',
                  title: 'Gagal',
                  message: 'Terjadi kesalahan saat menghapus komentar.',
                  buttons: [{ text: 'Tutup', onPress: () => hideAlert() }]
                });
              }
            } finally {
              setIsSubmitting(false);
            }
          }
        }
      ]
    });
  }, [fetchDetailAndReplies, showAlert, hideAlert]);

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
      setFullPost(prev => prev ? { ...prev, isUpvotedByMe: data.isUpvoted, upvotes: data.upvoteCount } : prev);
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
      setFullPost(prev => prev ? { ...prev, isBookmarkedByMe: data.isBookmarked } : prev);
    } catch (error) {
      console.error('Failed to toggle bookmark:', error);
    } finally {
      setIsBookmarking(false);
    }
  }, [postId, isBookmarking, fullPost]);

  return {
    fullPost, replies, rawReplies, isLoading, isSubmitting, isRefreshing,
    handleRefresh, sendReply, toggleCollapse, expandAncestorsOf, toggleUpvote,
    toggleBookmark, deletePost, deleteReply
  };
}
