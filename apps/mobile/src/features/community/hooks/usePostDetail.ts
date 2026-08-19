import { useState, useCallback, useEffect } from 'react';
import { api } from '@/services/api/client';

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

export function usePostDetail(postId: string) {
  const [replies, setReplies] = useState<Reply[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // GET REPLIES
  const fetchReplies = useCallback(async () => {
    if (!postId) return;
    setIsLoading(true);
    try {
      const { data } = await api.get(`/community/posts/${postId}/replies`);
      const formatted: Reply[] = data.map((r: any) => ({
        id: r.id,
        author: r.author.name,
        avatarUrl: r.author.avatarUrl || undefined,
        body: r.body,
        timeAgo: formatTimeAgo(r.createdAt),
      }));
      setReplies(formatted);
    } catch (error) {
      console.error('Failed to fetch replies:', error);
    } finally {
      setIsLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    fetchReplies();
  }, [fetchReplies]);

  // POST NEW REPLY
  const sendReply = async (body: string) => {
    if (!body.trim() || !postId) return false;
    setIsSubmitting(true);
    try {
      await api.post(`/community/posts/${postId}/replies`, { body });
      await fetchReplies(); // Refresh daftar komentar setelah berhasil kirim
      return true;
    } catch (error) {
      console.error('Failed to send reply:', error);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return { replies, isLoading, isSubmitting, sendReply, fetchReplies };
}
