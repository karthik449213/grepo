import { useCallback } from 'react';
import { AppDispatch, AppRootState } from '../store/store';
import { useDispatch, useSelector } from 'react-redux';

interface UsePaginationReturn {
  isLoadingMore: boolean;
  hasMore: boolean;
  onEndReached: () => void;
}

/**
 * Custom hook for managing pagination
 * @param hasMoreSelector - Function to select hasMore from Redux state
 * @param isLoadingSelector - Function to select loading state
 * @param fetchMoreAction - Action to dispatch for fetching more items
 * @returns Pagination handlers and state
 */
export const usePagination = (
  hasMoreSelector: (state: AppRootState) => boolean,
  isLoadingSelector: (state: AppRootState) => boolean,
  fetchMoreAction: (page: number) => any
): UsePaginationReturn => {
  const dispatch = useDispatch<AppDispatch>();
  const hasMore = useSelector(hasMoreSelector);
  const isLoadingMore = useSelector(isLoadingSelector);

  const onEndReached = useCallback(() => {
    if (hasMore && !isLoadingMore) {
      // Get current page and increment
      const nextPage = 2; // This will be overridden by actual page in slice
      dispatch(fetchMoreAction(nextPage));
    }
  }, [hasMore, isLoadingMore, dispatch, fetchMoreAction]);

  return {
    isLoadingMore,
    hasMore,
    onEndReached,
  };
};
