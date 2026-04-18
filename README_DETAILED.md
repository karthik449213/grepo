# Grepo - GitHub Repository Browser

A React Native (CLI) mobile application that allows users to browse, search, and view GitHub repositories with pagination, persistence, and Redux state management.

## Features

- 📱 **Browse Popular Repositories**: Display a paginated list of popular GitHub repositories sorted by stars
- 🔍 **Search Repositories**: Search for repositories using the GitHub API with debounced input
- ♾️ **Infinite Scrolling**: Seamless pagination with infinite scroll support
- 💾 **Data Persistence**: Local storage of repository data and search results using AsyncStorage
- 🔄 **State Restoration**: Automatic restoration of app state after restart
- 🎯 **Redux State Management**: Centralized state management using Redux Toolkit
- 📊 **Detailed View**: View comprehensive repository details including stars, forks, issues, and more
- ⚙️ **Error Handling**: Comprehensive error handling with retry functionality
- 🎨 **Responsive UI**: Built with React Native core components only, no external UI libraries

## Tech Stack

- **Framework**: React Native CLI
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **Navigation**: React Navigation
- **Storage**: AsyncStorage
- **UI Components**: React Native core components only

## Project Structure

```
grepo/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── RepositoryItem.tsx
│   │   ├── LoadingIndicator.tsx
│   │   ├── ErrorView.tsx
│   │   └── EmptyState.tsx
│   ├── screens/             # Application screens
│   │   ├── HomeScreen.tsx
│   │   ├── SearchScreen.tsx
│   │   └── DetailsScreen.tsx
│   ├── navigation/          # Navigation configuration
│   │   └── RootNavigator.tsx
│   ├── store/              # Redux store and slices
│   │   ├── store.ts
│   │   ├── reposSlice.ts
│   │   └── searchSlice.ts
│   ├── services/           # API services
│   │   └── githubService.ts
│   ├── hooks/              # Custom React hooks
│   │   ├── useHydration.ts
│   │   └── usePagination.ts
│   ├── utils/              # Utility functions
│   │   ├── persistence.ts
│   │   └── debounce.ts
│   └── types/              # TypeScript types and interfaces
│       └── index.ts
├── App.tsx                 # Main application component
└── package.json
```

## Installation

### Prerequisites

- Node.js (>= 22.11.0)
- npm or yarn
- React Native CLI
- Android Studio (for Android) or Xcode (for iOS)

### Setup Steps

1. **Install Dependencies**
   ```bash
   cd grepo
   npm install
   ```

2. **Setup Android** (if developing for Android)
   ```bash
   npx react-native setup:android
   ```

3. **Setup iOS** (if developing for iOS)
   ```bash
   cd ios
   pod install
   cd ..
   ```

## Running the App

### Android
```bash
npm run android
```
or
```bash
npx react-native run-android
```

### iOS
```bash
npm run ios
```
or
```bash
npx react-native run-ios
```

### Metro Bundler (Development Server)
```bash
npm start
```

## Available Scripts

- `npm start` - Start the Metro bundler
- `npm run android` - Run the app on Android emulator/device
- `npm run ios` - Run the app on iOS simulator/device
- `npm run lint` - Run ESLint
- `npm test` - Run tests with Jest

## Architecture & Design Decisions

### Redux Store Structure

The app uses Redux Toolkit with two main slices:

#### `reposSlice`
Manages the state for the popular repositories list:
- **State**:
  - `repos`: Array of Repository objects
  - `loading`: Loading indicator for API calls
  - `error`: Error message from API calls
  - `page`: Current page number for pagination
  - `hasMore`: Flag indicating if more pages are available

- **Async Thunks**:
  - `fetchRepos`: Fetches the first page of popular repositories (stars:>50000)
  - `fetchMoreRepos`: Fetches additional pages for pagination

#### `searchSlice`
Manages the state for search functionality:
- **State**:
  - `query`: Current search query string
  - `results`: Array of search result Repository objects
  - `loading`: Loading indicator for search API calls
  - `error`: Error message from search API calls
  - `page`: Current page number for search pagination
  - `hasMore`: Flag indicating if more search results are available

- **Async Thunks**:
  - `searchRepos`: Searches repositories based on query

### API Integration

The app uses the GitHub REST API v3:
- **Base URL**: `https://api.github.com`
- **Endpoint**: `/search/repositories`
- **Rate Limit**: 10 requests per minute for unauthenticated requests

The `githubService` handles all API communication with proper error handling for:
- Network errors
- API rate limiting (HTTP 403)
- Invalid queries (HTTP 422)
- General API errors

### Data Persistence

AsyncStorage is used to persist:
- Repository list and pagination state
- Search queries and results

**Persistence Keys**:
- `@grepo_repos_state`: Popular repos state
- `@grepo_search_state`: Search results state

**Hydration**: On app startup, the `useHydration` hook automatically restores persisted state from AsyncStorage.

### Performance Optimization

1. **FlatList Optimization**:
   - `keyExtractor`: Uses repository ID as key
   - `removeClippedSubviews`: Unmounts components outside viewport
   - `maxToRenderPerBatch`: Renders 10 items per batch
   - `updateCellsBatchingPeriod`: Updates cells every 50ms

2. **Debouncing**: Search input is debounced (500ms) to reduce API calls

3. **Memoization**: Components use `useCallback` to prevent unnecessary re-renders

### Error Handling

The app implements comprehensive error handling:
- **Network Errors**: User-friendly error messages with retry buttons
- **API Rate Limiting**: Specific message for GitHub API rate limits
- **Empty States**: Clear messaging when no repositories are found
- **Graceful Degradation**: App continues to function with cached data when API fails

## Navigation Flow

```
HomeScreen (Popular Repositories)
    ↓
    ├→ DetailsScreen (Repository Details)
    └→ SearchScreen (Search Repositories)
        ↓
        └→ DetailsScreen (Repository Details)
```

## Component Overview

### HomeScreen
- Displays popular repositories (sorted by stars)
- Implements infinite scrolling
- Shows loading state on first load and during pagination
- Persists repository list to AsyncStorage
- Button in header to navigate to SearchScreen

### SearchScreen
- Provides a text input for searching repositories
- Debounces search queries (500ms)
- Shows search results with infinite scrolling
- Persists search state to AsyncStorage
- Clear button to reset search

### DetailsScreen
- Shows comprehensive repository information:
  - Name, full name, description
  - Stars, forks, issues, watchers
  - Language, default branch, type (public/private)
  - Repository size
  - Created, updated, and last pushed dates
  - Owner information
- Buttons to open repository on GitHub and website

### Reusable Components

1. **RepositoryItem**: Displays a single repository in list format
2. **LoadingIndicator**: Shows loading spinner
3. **ErrorView**: Displays error message with retry button
4. **EmptyState**: Shows empty state message

## Redux Hooks & Utilities

### Custom Hooks

- **`useHydration`**: Rehydrates Redux state from AsyncStorage on app launch
- **`usePagination`**: Manages pagination logic and infinite scroll

### Utilities

- **`persistenceUtils`**: AsyncStorage operations for state persistence
- **`debounce`**: Debounce utility for search input
- **`throttle`**: Throttle utility for performance optimization

## Type Safety

The app is fully typed with TypeScript interfaces:

```typescript
// Repository data structure
interface Repository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  // ... more properties
}

// Redux state types
interface ReposState { ... }
interface SearchState { ... }
interface RootState { ... }
```

## API Response Handling

The GitHub API search endpoint returns:
```json
{
  "total_count": number,
  "incomplete_results": boolean,
  "items": [Repository, ...]
}
```

- `incomplete_results`: Indicates if results are paginated
- Results are limited to 20 items per page
- Results are sorted by stars in descending order

## Troubleshooting

### App Won't Build
1. Clear node_modules: `rm -rf node_modules && npm install`
2. Clear build caches: `npm run clean` or `cd android && ./gradlew clean`
3. Update dependencies: `npm update`

### Metro Bundler Issues
1. Clear bundler cache: `npm start -- --reset-cache`
2. Kill existing bundler: Check port 8081

### iOS Issues
1. Pod install: `cd ios && pod install && cd ..`
2. Clear build: `cd ios && xcodebuild -workspace grepo.xcworkspace -scheme grepo -configuration Debug clean && cd ..`

### Android Issues
1. Clear gradle cache: `cd android && ./gradlew clean && cd ..`
2. Update gradle: `cd android && ./gradlew wrapper --gradle-version 8.x && cd ..`

## Contributing Guidelines

1. Keep components focused and reusable
2. Maintain TypeScript strict mode compliance
3. Use Redux for global state, local state for UI-only state
4. Implement proper error handling
5. Test on both platforms before committing

## Performance Metrics

- **Initial Load**: ~1-2 seconds (depends on network)
- **Search Response**: ~500ms debounce + API time
- **Infinite Scroll**: Smooth pagination with 20 items per page
- **Memory**: Optimized for large lists using FlatList virtualization

## Future Enhancements

- [ ] Authentication with GitHub API (OAuth)
- [ ] User profile and starred repositories
- [ ] Repository comparison
- [ ] Trending repositories by time period
- [ ] Filters (language, stars range, etc.)
- [ ] Offline support with syncing
- [ ] Dark mode support
- [ ] Bookmark favorite repositories
- [ ] Share repository information

## License

MIT

## Support

For issues or questions, please open an issue in the repository.
