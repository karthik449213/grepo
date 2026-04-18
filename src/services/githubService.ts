import { SearchResponse } from '../types';

const GITHUB_API_BASE_URL = 'https://api.github.com';
const PER_PAGE = 20;

/**
 * GitHub API Service
 * Handles all API calls to GitHub's public API
 */
class GitHubService {
  /**
   * Search repositories on GitHub
   * @param query - Search query string
   * @param page - Page number for pagination
   * @returns Promise with search results
   */
  async searchRepositories(
    query: string,
    page: number = 1
  ): Promise<SearchResponse> {
    try {
      if (!query.trim()) {
        throw new Error('Search query cannot be empty');
      }

      const encodedQuery = encodeURIComponent(query);
      const url = `${GITHUB_API_BASE_URL}/search/repositories?q=${encodedQuery}&page=${page}&per_page=${PER_PAGE}&sort=stars&order=desc`;

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/vnd.github.v3+json',
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        if (response.status === 422) {
          throw new Error('Invalid search query');
        }
        if (response.status === 403) {
          throw new Error('API rate limit exceeded. Please try again later.');
        }
        throw new Error(
          `API Error: ${response.status} ${response.statusText}`
        );
      }

      const data: SearchResponse = await response.json();
      return data;
    } catch (error) {
      console.error('GitHub API Error:', error);
      throw error;
    }
  }

  /**
   * Get a single repository details
   * @param owner - Repository owner
   * @param repo - Repository name
   * @returns Promise with repository details
   */
  async getRepository(owner: string, repo: string) {
    try {
      const url = `${GITHUB_API_BASE_URL}/repos/${owner}/${repo}`;

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/vnd.github.v3+json',
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(
          `Failed to fetch repository: ${response.status} ${response.statusText}`
        );
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('GitHub API Error:', error);
      throw error;
    }
  }
}

export const githubService = new GitHubService();
