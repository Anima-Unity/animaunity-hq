import { useState } from 'react';
import { api } from '@/services/api/client';

export function useCreatePost() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitPost = async (title: string, body: string, category: string) => {
    setIsSubmitting(true);
    try {
      // Tembak ke endpoint POST backend Anda
      await api.post('/community/posts', { 
        title, 
        body, 
        category 
      });
      return true;
    } catch (error: any) {
      console.error('Failed to create post:', error);
      if (error.response) {
        console.error('SERVER ERROR:', error.response.data);
      }
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return { submitPost, isSubmitting };
}
