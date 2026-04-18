import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { persistenceUtils } from '../utils/persistence';
import { setRepos, setPage as setReposPage, setHasMore } from '../store/reposSlice';
import { setResults, setPage as setSearchPage } from '../store/searchSlice';
import { AppDispatch } from '../store/store';

interface UseHydrationReturn {
  isHydrated: boolean;
}

/**
 * Custom hook for rehydrating Redux state from AsyncStorage
 * Should be called once on app startup
 * @returns Hydration state
 */
export const useHydration = (): UseHydrationReturn => {
  const dispatch = useDispatch<AppDispatch>();
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const rehydrate = async () => {
      try {
        // Load repos state
        const reposState = await persistenceUtils.loadReposState();
        if (reposState) {
          dispatch(setRepos(reposState.repos || []));
          dispatch(setReposPage(reposState.page || 1));
          dispatch(setHasMore(reposState.hasMore !== false));
        }

        // Load search state
        const searchState = await persistenceUtils.loadSearchState();
        if (searchState) {
          dispatch(setResults(searchState.results || []));
          dispatch(setSearchPage(searchState.page || 1));
        }

        setIsHydrated(true);
      } catch (error) {
        console.error('Failed to hydrate state:', error);
        setIsHydrated(true); // Still mark as hydrated to prevent blocking
      }
    };

    rehydrate();
  }, [dispatch]);

  return { isHydrated };
};
