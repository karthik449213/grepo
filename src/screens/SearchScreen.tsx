import React, { useEffect, useCallback, useRef } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TextInput,
  SafeAreaView,
  TouchableOpacity,
  Text,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useDispatch, useSelector } from 'react-redux';
import { RootStackParamList, Repository } from '../types';
import { RepositoryItem } from '../components/RepositoryItem';
import { LoadingIndicator } from '../components/LoadingIndicator';
import { ErrorView } from '../components/ErrorView';
import { EmptyState } from '../components/EmptyState';
import { searchRepos, setQuery, clearSearch, setPage } from '../store/searchSlice';
import { AppDispatch, AppRootState } from '../store/store';
import { debounce } from '../utils/debounce';
import { persistenceUtils } from '../utils/persistence';

type SearchScreenProps = NativeStackScreenProps<RootStackParamList, 'Search'>;

/**
 * SearchScreen Component
 * Allows users to search repositories with debounced API calls
 */
export const SearchScreen: React.FC<SearchScreenProps> = ({ navigation }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { query, results, loading, error, page, hasMore } = useSelector(
    (state: AppRootState) => state.search
  );

  const debouncedSearchRef = useRef(
    debounce((searchQuery: string) => {
      if (searchQuery.trim()) {
        dispatch(setPage(1));
        dispatch(searchRepos({ query: searchQuery, page: 1 }));
      }
    }, 500)
  );

  // Handle search input change
  const handleSearchChange = useCallback(
    (text: string) => {
      dispatch(setQuery(text));
      debouncedSearchRef.current(text);
    },
    [dispatch]
  );

  // Handle clear search
  const handleClearSearch = useCallback(() => {
    dispatch(clearSearch());
  }, [dispatch]);

  // Save search state to AsyncStorage when it changes
  useEffect(() => {
    if (query && results.length > 0) {
      persistenceUtils.saveSearchState({
        query,
        results,
        page,
        hasMore,
      });
    }
  }, [query, results, page, hasMore]);

  // Handle repository item press
  const handleRepositoryPress = useCallback(
    (repository: Repository) => {
      navigation.navigate('Details', { repository });
    },
    [navigation]
  );

  // Handle retry button press
  const handleRetry = useCallback(() => {
    if (query) {
      dispatch(searchRepos({ query, page: 1 }));
    }
  }, [dispatch, query]);

  // Handle end of list reached for infinite scroll
  const handleEndReached = useCallback(() => {
    if (hasMore && !loading && query) {
      dispatch(searchRepos({ query, page: page + 1 }));
    }
  }, [hasMore, loading, query, page, dispatch]);

  // Render repository item
  const renderItem = useCallback(
    ({ item }: { item: Repository }) => (
      <RepositoryItem
        repository={item}
        onPress={() => handleRepositoryPress(item)}
      />
    ),
    [handleRepositoryPress]
  );

  // Show loading indicator on first search
  if (loading && results.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search repositories..."
            value={query}
            onChangeText={handleSearchChange}
            placeholderTextColor="#999999"
          />
        </View>
        <LoadingIndicator />
      </SafeAreaView>
    );
  }

  // Show error view if there's an error
  if (error && results.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search repositories..."
            value={query}
            onChangeText={handleSearchChange}
            placeholderTextColor="#999999"
          />
        </View>
        <ErrorView message={error} onRetry={handleRetry} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search repositories..."
          value={query}
          onChangeText={handleSearchChange}
          placeholderTextColor="#999999"
          autoCapitalize="none"
          autoCorrect={false}
        />
        {query !== '' && (
          <TouchableOpacity
            onPress={handleClearSearch}
            style={styles.clearButton}
          >
            <Text style={styles.clearButtonText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {results.length === 0 && !loading ? (
        <EmptyState
          message={
            query
              ? 'No repositories found matching your search'
              : 'Start typing to search repositories'
          }
          icon={query ? '🔍' : '🌟'}
        />
      ) : (
        <FlatList
          data={results}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            loading && results.length > 0 ? (
              <View style={styles.footer}>
                <LoadingIndicator size="small" />
              </View>
            ) : null
          }
          removeClippedSubviews={true}
          maxToRenderPerBatch={10}
          updateCellsBatchingPeriod={50}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  searchContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#F5F5F5',
    borderRadius: 6,
    fontSize: 14,
    color: '#333333',
  },
  clearButton: {
    padding: 8,
    marginLeft: 8,
  },
  clearButtonText: {
    fontSize: 18,
    color: '#999999',
  },
  footer: {
    paddingVertical: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
