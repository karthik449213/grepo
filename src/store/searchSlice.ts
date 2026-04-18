import {
  createSlice,
  createAsyncThunk,
  PayloadAction,
} from '@reduxjs/toolkit';
import { SearchState, Repository, SearchResponse } from '../types';
import { githubService } from '../services/githubService';

const initialState: SearchState = {
  query: '',
  results: [],
  loading: false,
  error: null,
  page: 1,
  hasMore: true,
};

/**
 * Async thunk for searching repositories
 */
export const searchRepos = createAsyncThunk(
  'search/searchRepos',
  async (
    { query, page }: { query: string; page: number },
    { rejectWithValue }
  ) => {
    try {
      if (!query.trim()) {
        return { items: [], incomplete_results: false, total_count: 0 };
      }
      const response = await githubService.searchRepositories(query, page);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to search repositories');
    }
  }
);

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    /**
     * Set search query
     */
    setQuery: (state, action: PayloadAction<string>) => {
      state.query = action.payload;
    },
    /**
     * Clear search results and reset
     */
    clearSearch: (state) => {
      state.query = '';
      state.results = [];
      state.loading = false;
      state.error = null;
      state.page = 1;
      state.hasMore = true;
    },
    /**
     * Set search results from persisted data
     */
    setResults: (state, action: PayloadAction<Repository[]>) => {
      state.results = action.payload;
    },
    /**
     * Set page number
     */
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchRepos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchRepos.fulfilled, (state, action) => {
        state.loading = false;
        if (state.page === 1) {
          // First page: replace results
          state.results = action.payload.items;
        } else {
          // Subsequent pages: append results
          state.results = [...state.results, ...action.payload.items];
        }
        state.hasMore = !action.payload.incomplete_results;
      })
      .addCase(searchRepos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setQuery, clearSearch, setResults, setPage } =
  searchSlice.actions;
export default searchSlice.reducer;
