import { useState, useCallback, useRef, useEffect } from 'react';
import { api } from '@/services/api/client';
import { GetUsersApiResponse, UserResponse, GetUsersParams } from '../types';

// ─── Constants ────────────────────────────────────────────────────────────────
// PAGE_SIZE harus sinkron dengan nilai yang dikirim ke backend.
// Tapi hasMore TIDAK lagi bergantung pada ini — pakai meta.last dari response.
const PAGE_SIZE     = 5;
const MAX_RETRIES   = 3;
const RETRY_BASE_MS = 1000;

export interface UseManageUsersReturn {
  users:       UserResponse[];
  loading:     boolean;
  loadingMore: boolean;
  error:       string | null;
  hasMore:     boolean;
  totalElements: number;   // ← expose untuk UI "Showing X of Y"
  loadMore:    () => void;
  refetch:     () => void;
}

export const useManageUsers = (
  initialParams: GetUsersParams = { page: 0, size: PAGE_SIZE }
): UseManageUsersReturn => {

  const [users, setUsers]               = useState<UserResponse[]>([]);
  const [loading, setLoading]           = useState(false);
  const [loadingMore, setLoadingMore]   = useState(false);
  const [error, setError]               = useState<string | null>(null);
  const [page, setPage]                 = useState(0);
  const [hasMore, setHasMore]           = useState(true);
  const [totalElements, setTotalElements] = useState(0);

  const abortControllerRef  = useRef<AbortController | null>(null);
  const isMountedRef        = useRef(true);
  const isLoadingRef        = useRef(false);
  const currentPageRef      = useRef(0);
  const hasMoreRef          = useRef(true);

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

    if (isLoadingRef.current) return;
    if (targetPage > 0 && !hasMoreRef.current) return;

    isLoadingRef.current = true;
    const isFirstPage = targetPage === 0;

    abortControllerRef.current?.abort();
    abortControllerRef.current = new AbortController();

    if (!isMountedRef.current) return;
    isFirstPage ? setLoading(true) : setLoadingMore(true);
    setError(null);

    try {
      const response = await api.get<GetUsersApiResponse>('/admin/users', {
        params: { ...initialParams, page: targetPage, size: initialParams.size ?? PAGE_SIZE },
        signal: abortControllerRef.current.signal,
      });

      if (!isMountedRef.current) return;

      const incoming: UserResponse[]  = response.data.data ?? [];
      const meta                      = response.data.meta;

      // ✅ GUNAKAN meta.last dari backend — tidak lagi tebak dari incoming.length
      // meta.last = true  → ini halaman terakhir, stop pagination
      // meta.last = false → masih ada halaman berikutnya
      const isLast = meta?.last ?? (incoming.length < (initialParams.size ?? PAGE_SIZE));
      const more   = !isLast;

      if (isFirstPage) {
        setUsers(incoming);
      } else {
        setUsers(prev => {
          const existingIds = new Set(prev.map(u => u.id));
          const unique = incoming.filter(u => !existingIds.has(u.id));
          return [...prev, ...unique];
        });
      }

      // ✅ Expose total untuk UI "Showing X of Y users"
      if (meta?.total_elements != null) {
        setTotalElements(meta.total_elements);
      }

      setHasMore(more);
      hasMoreRef.current = more;
      setPage(targetPage);
      currentPageRef.current = targetPage;

    } catch (err: any) {
      if (err.name === 'AbortError' || err.code === 'ERR_CANCELED') {
        isLoadingRef.current = false;
        return;
      }
      if (!isMountedRef.current) return;

      const isNetworkError = !err.response;
      const canRetry = attempt < MAX_RETRIES && isNetworkError;

      if (canRetry) {
        const delay = RETRY_BASE_MS * Math.pow(2, attempt);
        console.warn(`[useManageUsers] Retry ${attempt + 1}/${MAX_RETRIES} in ${delay}ms`);
        isLoadingRef.current = false;
        await new Promise(resolve => setTimeout(resolve, delay));
        if (isMountedRef.current) return fetchPage(targetPage, attempt + 1);
        return;
      }

      const errorMsg =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        err.message ||
        'Gagal memuat data user';
      setError(errorMsg);

    } finally {
      if (isMountedRef.current) {
        isFirstPage ? setLoading(false) : setLoadingMore(false);
      }
      isLoadingRef.current = false;
    }
  }, [initialParams]);

  useEffect(() => {
    fetchPage(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadMore = useCallback(() => {
    if (!hasMoreRef.current || isLoadingRef.current) return;
    fetchPage(currentPageRef.current + 1);
  }, [fetchPage]);

  const refetch = useCallback(() => {
    hasMoreRef.current     = true;
    currentPageRef.current = 0;
    setHasMore(true);
    setPage(0);
    setError(null);
    fetchPage(0);
  }, [fetchPage]);

  return { users, loading, loadingMore, error, hasMore, totalElements, loadMore, refetch };
};
