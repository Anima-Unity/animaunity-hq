import { useState, useCallback, useRef, useEffect } from 'react';
import { api } from '@/services/api/client';
import { GetUsersApiResponse, UserResponse, GetUsersParams } from '../types';

const PAGE_SIZE     = 10;
const MAX_RETRIES   = 3;
const RETRY_BASE_MS = 1000;

export interface UseManageUsersReturn {
  users:         UserResponse[];
  loading:       boolean;
  loadingMore:   boolean;
  error:         string | null;
  hasMore:       boolean;
  totalElements: number;
  loadMore:      () => void;
  refetch:       () => void;
}

export const useManageUsers = (
  initialParams: GetUsersParams = { page: 0, size: PAGE_SIZE }
): UseManageUsersReturn => {

  const [users, setUsers]                 = useState<UserResponse[]>([]);
  const [loading, setLoading]             = useState(false);
  const [loadingMore, setLoadingMore]     = useState(false);
  const [error, setError]                 = useState<string | null>(null);
  const [hasMore, setHasMore]             = useState(true);
  const [totalElements, setTotalElements] = useState(0);

  const abortControllerRef = useRef<AbortController | null>(null);
  const isMountedRef       = useRef(true);

  const paginationRef = useRef({
    currentPage: 0,
    hasMore:     true,
    isLoading:   false,
  });

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      abortControllerRef.current?.abort();
    };
  }, []);

  const fetchPage = useCallback(async (
    targetPage: number,
    attempt = 0
  ): Promise<void> => {

    console.log(`[FETCH START] page=${targetPage} isLoading=${paginationRef.current.isLoading} hasMore=${paginationRef.current.hasMore} currentPage=${paginationRef.current.currentPage}`);

    if (paginationRef.current.isLoading) {
      console.log(`[BLOCKED] page=${targetPage} — isLoading=true`);
      return;
    }
    if (targetPage > 0 && !paginationRef.current.hasMore) {
      console.log(`[BLOCKED] page=${targetPage} — hasMore=false`);
      return;
    }

    paginationRef.current.isLoading = true;

    const isFirstPage = targetPage === 0;

    abortControllerRef.current?.abort();
    abortControllerRef.current = new AbortController();

    if (!isMountedRef.current) {
      paginationRef.current.isLoading = false;
      return;
    }

    isFirstPage ? setLoading(true) : setLoadingMore(true);
    setError(null);

    try {
      const response = await api.get<GetUsersApiResponse>('/admin/users', {
        params: {
          ...initialParams,
          page: targetPage,
          size: initialParams.size ?? PAGE_SIZE,
        },
        signal: abortControllerRef.current.signal,
      });

      if (!isMountedRef.current) return;

      const incoming: UserResponse[] = response.data.data ?? [];
      const meta                     = response.data.meta;

      const more = !(meta?.last ?? incoming.length < (initialParams.size ?? PAGE_SIZE));

      console.log(`[FETCH DONE] page=${targetPage} meta.last=${meta?.last} meta.total_elements=${meta?.total_elements} meta.total_pages=${meta?.total_pages} incoming=${incoming.length} more=${more}`);

      // Update atomic ref SETELAH response — bukan sebelum
      paginationRef.current = {
        currentPage: targetPage,
        hasMore:     more,
        isLoading:   false,
      };

      if (isFirstPage) {
        setUsers(incoming);
      } else {
        setUsers(prev => {
          const existingIds = new Set(prev.map(u => u.id));
          const unique = incoming.filter(u => !existingIds.has(u.id));
          console.log(`[APPEND] prev=${prev.length} incoming=${incoming.length} unique=${unique.length} total=${prev.length + unique.length}`);
          return [...prev, ...unique];
        });
      }

      if (meta?.total_elements != null) setTotalElements(meta.total_elements);
      setHasMore(more);

    } catch (err: any) {
      paginationRef.current.isLoading = false;

      if (err.name === 'AbortError' || err.code === 'ERR_CANCELED') {
        console.log(`[ABORTED] page=${targetPage}`);
        return;
      }
      if (!isMountedRef.current) return;

      const isNetworkError = !err.response;
      const canRetry = attempt < MAX_RETRIES && isNetworkError;

      if (canRetry) {
        const delay = RETRY_BASE_MS * Math.pow(2, attempt);
        console.warn(`[RETRY] page=${targetPage} attempt=${attempt + 1}/${MAX_RETRIES} delay=${delay}ms`);
        await new Promise(resolve => setTimeout(resolve, delay));
        if (isMountedRef.current) return fetchPage(targetPage, attempt + 1);
        return;
      }

      const errorMsg =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        err.message ||
        'Gagal memuat data user';
      console.error(`[ERROR] page=${targetPage} error=${errorMsg}`);
      setError(errorMsg);

    } finally {
      if (isMountedRef.current) {
        isFirstPage ? setLoading(false) : setLoadingMore(false);
      }
    }
  }, [initialParams]);

  useEffect(() => {
    fetchPage(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadMore = useCallback(() => {
    const { hasMore, isLoading, currentPage } = paginationRef.current;
    console.log(`[LOAD MORE CALLED] currentPage=${currentPage} hasMore=${hasMore} isLoading=${isLoading}`);
    if (!hasMore || isLoading) return;
    fetchPage(currentPage + 1);
  }, [fetchPage]);

  const refetch = useCallback(() => {
    console.log(`[REFETCH]`);
    paginationRef.current = { currentPage: 0, hasMore: true, isLoading: false };
    setHasMore(true);
    setError(null);
    fetchPage(0);
  }, [fetchPage]);

  return { users, loading, loadingMore, error, hasMore, totalElements, loadMore, refetch };
};
