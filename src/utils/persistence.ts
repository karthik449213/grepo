import AsyncStorage from '@react-native-async-storage/async-storage';
import { RootState } from '../types';

const REPOS_STORAGE_KEY = '@grepo_repos';
const SEARCH_STORAGE_KEY = '@grepo_search';
const REPOS_STATE_KEY = '@grepo_repos_state';
const SEARCH_STATE_KEY = '@grepo_search_state';

/**
 * Persistence utility for storing and retrieving Redux state
 */
export const persistenceUtils = {
  /**
   * Save repos state to AsyncStorage
   */
  async saveReposState(state: any) {
    try {
      await AsyncStorage.setItem(REPOS_STATE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Failed to save repos state:', error);
    }
  },

  /**
   * Load repos state from AsyncStorage
   */
  async loadReposState() {
    try {
      const state = await AsyncStorage.getItem(REPOS_STATE_KEY);
      return state ? JSON.parse(state) : null;
    } catch (error) {
      console.error('Failed to load repos state:', error);
      return null;
    }
  },

  /**
   * Save search state to AsyncStorage
   */
  async saveSearchState(state: any) {
    try {
      await AsyncStorage.setItem(SEARCH_STATE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Failed to save search state:', error);
    }
  },

  /**
   * Load search state from AsyncStorage
   */
  async loadSearchState() {
    try {
      const state = await AsyncStorage.getItem(SEARCH_STATE_KEY);
      return state ? JSON.parse(state) : null;
    } catch (error) {
      console.error('Failed to load search state:', error);
      return null;
    }
  },

  /**
   * Clear all persisted data
   */
  async clearAll() {
    try {
      await AsyncStorage.multiRemove([
        REPOS_STATE_KEY,
        SEARCH_STATE_KEY,
        REPOS_STORAGE_KEY,
        SEARCH_STORAGE_KEY,
      ]);
    } catch (error) {
      console.error('Failed to clear persistence:', error);
    }
  },
};
