// src/features/community/types.ts

export interface PostAuthor {
  id: string;
  name: string;
  avatarUrl: string | null;
}

export interface PostResponse {
  id: string;
  author: PostAuthor;
  title: string;
  bodySnippet: string;
  body?: string;
  category: string;
  viewCount: number;
  upvoteCount: number;
  replyCount: number;
  isPinned: boolean;
  isLocked: boolean;
  createdAt: string;
  isUpvotedByMe: boolean;
  isBookmarkedByMe: boolean;
}

export interface ReplyResponse {
  id: string;
  author: PostAuthor;
  body: string;
  createdAt: string;
}

export interface PaginatedResponse<T> {
  content: T[];
  pageable: any;
  totalElements: number;
  totalPages: number;
  last: boolean;
  size: number;
  number: number;
}
