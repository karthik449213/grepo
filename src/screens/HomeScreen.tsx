import React, { useEffect, useCallback, useMemo } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Text,
  SafeAreaView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useDispatch, useSelector } from 'react-redux';
import { RootStackParamList, Repository } from '../types';
import { RepositoryItem } from '../components/RepositoryItem';
import { LoadingIndicator } from '../components/LoadingIndicator';
import { ErrorView } from '../components/ErrorView';
import { EmptyState } from '../components/EmptyState';
import { fetchRepos, fetchMoreRepos } from '../store/reposSlice';
import { AppDispatch, AppRootState } from '../store/store';
import { persistenceUtils } from '../utils/persistence';

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

/**
 * HomeScreen Component
 * Displays a list of popular repositories with infinite scrolling
 */
export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { repos, loading, error, page, hasMore } = useSelector(
    (state: AppRootState) => state.repos
  );

  // Fetch repositories on component mount
  useEffect(() => {
    dispatch(fetchRepos());
  }, [dispatch]);

  // Save repos state to AsyncStorage when it changes
  useEffect(() => {
    if (repos.length > 0) {
      persistenceUtils.saveReposState({
        repos,
        page,
        hasMore,
      });
    }
  }, [repos, page, hasMore]);

  // Handle repository item press
  const handleRepositoryPress = useCallback(
    (repository: Repository) => {
      navigation.navigate('Details', { repository });
    },
    [navigation]
  );

  // Handle retry button press
  const handleRetry = useCallback(() => {
    dispatch(fetchRepos());
  }, [dispatch]);

  // Handle end of list reached for infinite scroll
  const handleEndReached = useCallback(() => {
    if (hasMore && !loading) {
      dispatch(fetchMoreRepos(page + 1));
    }
  }, [hasMore, loading, page, dispatch]);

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

  // Navigation header right button
  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          onPress={() => navigation.navigate('Search')}
          style={styles.searchButton}
        >
          <Text style={styles.searchButtonText}>🔍</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  // Show loading indicator on first load
  if (loading && repos.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <LoadingIndicator />
      </SafeAreaView>
    );
  }

  // Show error view if there's an error
  if (error && repos.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <ErrorView message={error} onRetry={handleRetry} />
      </SafeAreaView>
    );
  }

  // Show empty state if no repos
  if (repos.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <EmptyState message="No repositories found" icon="📭" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={repos}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading && repos.length > 0 ? (
            <View style={styles.footer}>
              <LoadingIndicator size="small" />
            </View>
          ) : null
        }
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        updateCellsBatchingPeriod={50}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  searchButton: {
    marginRight: 16,
    padding: 8,
  },
  searchButtonText: {
    fontSize: 20,
  },
  footer: {
    paddingVertical: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
