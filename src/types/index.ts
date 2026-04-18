/**
 * GitHub Repository Interface
 */
export interface Repository {
  id: number;
  name: string;
  full_name: string;
  private: boolean;
  owner: Owner;
  html_url: string;
  description: string | null;
  fork: boolean;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  homepage: string | null;
  size: number;
  stargazers_count: number;
  watchers_count: number;
  language: string | null;
  forks_count: number;
  open_issues_count: number;
  default_branch: string;
}

/**
 * GitHub User/Owner Interface
 */
export interface Owner {
  login: string;
  id: number;
  avatar_url: string;
  url: string;
  html_url: string;
  type: string;
}

/**
 * GitHub Search Response
 */
export interface SearchResponse {
  total_count: number;
  incomplete_results: boolean;
  items: Repository[];
}

/**
 * Redux Repos Slice State
 */
export interface ReposState {
  repos: Repository[];
  loading: boolean;
  error: string | null;
  page: number;
  hasMore: boolean;
}

/**
 * Redux Search Slice State
 */
export interface SearchState {
  query: string;
  results: Repository[];
  loading: boolean;
  error: string | null;
  page: number;
  hasMore: boolean;
}

/**
 * Combined Redux State
 */
export interface RootState {
  repos: ReposState;
  search: SearchState;
}

/**
 * Navigation Params
 */
export type RootStackParamList = {
  Home: undefined;
  Search: undefined;
  Details: { repository: Repository };
};
