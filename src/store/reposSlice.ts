import {
  createSlice,
  createAsyncThunk,
  PayloadAction,
} from '@reduxjs/toolkit';
import { ReposState, Repository, SearchResponse } from '../types';
import { githubService } from '../services/githubService';

const initialState: ReposState = {
  repos: [],
  loading: false,
  error: null,
  page: 1,
  hasMore: true,
};

/**
 * Async thunk for fetching popular repositories
 */
export const fetchRepos = createAsyncThunk(
  'repos/fetchRepos',
  async (_, { rejectWithValue }) => {
    try {
      const response = await githubService.searchRepositories(
        'stars:>50000',
        1
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch repositories');
    }
  }
);

/**
 * Async thunk for fetching more repositories (pagination)
 */
export const fetchMoreRepos = createAsyncThunk(
  'repos/fetchMoreRepos',
  async (page: number, { rejectWithValue }) => {
    try {
      const response = await githubService.searchRepositories(
        'stars:>50000',
        page
      );
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch more repositories');
    }
  }
);

const reposSlice = createSlice({
  name: 'repos',
  initialState,
  reducers: {
    /**
     * Reset repos to initial state
     */
    resetRepos: (state) => {
      state.repos = [];
      state.loading = false;
      state.error = null;
      state.page = 1;
      state.hasMore = true;
    },
    /**
     * Set repos from persisted data
     */
    setRepos: (state, action: PayloadAction<Repository[]>) => {
      state.repos = action.payload;
    },
    /**
     * Set page number
     */
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    /**
     * Set hasMore flag
     */
    setHasMore: (state, action: PayloadAction<boolean>) => {
      state.hasMore = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchRepos cases
      .addCase(fetchRepos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRepos.fulfilled, (state, action) => {
        state.loading = false;
        state.repos = action.payload.items;
        state.hasMore = !action.payload.incomplete_results;
        state.page = 1;
      })
      .addCase(fetchRepos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // fetchMoreRepos cases
      .addCase(fetchMoreRepos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMoreRepos.fulfilled, (state, action) => {
        state.loading = false;
        state.repos = [...state.repos, ...action.payload.items];
        state.hasMore = !action.payload.incomplete_results;
        state.page = state.page + 1;
      })
      .addCase(fetchMoreRepos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { resetRepos, setRepos, setPage, setHasMore } = reposSlice.actions;
export default reposSlice.reducer;
