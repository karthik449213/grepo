import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  SafeAreaView,
  Alert,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type DetailsScreenProps = NativeStackScreenProps<RootStackParamList, 'Details'>;

/**
 * DetailsScreen Component
 * Displays detailed information about a repository
 */
export const DetailsScreen: React.FC<DetailsScreenProps> = ({ route }) => {
  const { repository } = route.params;

  // Handle open repository in browser
  const handleOpenRepository = useCallback(() => {
    Linking.openURL(repository.html_url).catch(() => {
      Alert.alert('Error', 'Could not open repository');
    });
  }, [repository.html_url]);

  // Handle open homepage
  const handleOpenHomepage = useCallback(() => {
    if (repository.homepage) {
      Linking.openURL(repository.homepage).catch(() => {
        Alert.alert('Error', 'Could not open homepage');
      });
    }
  }, [repository.homepage]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Repository Header */}
        <View style={styles.header}>
          <Text style={styles.title}>{repository.full_name}</Text>
          {repository.description && (
            <Text style={styles.description}>{repository.description}</Text>
          )}
        </View>

        {/* Stats Section */}
        <View style={styles.section}>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Stars</Text>
              <Text style={styles.statValue}>
                ⭐ {formatNumber(repository.stargazers_count)}
              </Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Forks</Text>
              <Text style={styles.statValue}>
                🍴 {formatNumber(repository.forks_count)}
              </Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Issues</Text>
              <Text style={styles.statValue}>
                ⚠️ {formatNumber(repository.open_issues_count)}
              </Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Watchers</Text>
              <Text style={styles.statValue}>
                👁️ {formatNumber(repository.watchers_count)}
              </Text>
            </View>
          </View>
        </View>

        {/* Details Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Details</Text>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Language</Text>
            <Text style={styles.detailValue}>
              {repository.language || 'Not specified'}
            </Text>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Default Branch</Text>
            <Text style={styles.detailValue}>{repository.default_branch}</Text>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Type</Text>
            <Text style={styles.detailValue}>
              {repository.private ? 'Private' : 'Public'}
            </Text>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Repository Size</Text>
            <Text style={styles.detailValue}>
              {(repository.size / 1024).toFixed(2)} MB
            </Text>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Created</Text>
            <Text style={styles.detailValue}>
              {formatDate(repository.created_at)}
            </Text>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Last Updated</Text>
            <Text style={styles.detailValue}>
              {formatDate(repository.updated_at)}
            </Text>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Last Pushed</Text>
            <Text style={styles.detailValue}>
              {formatDate(repository.pushed_at)}
            </Text>
          </View>
        </View>

        {/* Owner Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Owner</Text>
          <View style={styles.ownerItem}>
            <Text style={styles.ownerLogin}>{repository.owner.login}</Text>
            <Text style={styles.ownerType}>{repository.owner.type}</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonSection}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleOpenRepository}
          >
            <Text style={styles.buttonText}>Open on GitHub</Text>
          </TouchableOpacity>

          {repository.homepage && (
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={handleOpenHomepage}
            >
              <Text style={styles.secondaryButtonText}>Visit Homepage</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
  },
  section: {
    backgroundColor: '#FFFFFF',
    marginVertical: 8,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  statItem: {
    width: '50%',
    paddingHorizontal: 8,
    marginBottom: 16,
  },
  statLabel: {
    fontSize: 12,
    color: '#999999',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  detailLabel: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 14,
    color: '#333333',
    fontWeight: '600',
  },
  ownerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  ownerLogin: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1976D2',
    marginRight: 12,
  },
  ownerType: {
    fontSize: 12,
    backgroundColor: '#E3F2FD',
    color: '#1976D2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  buttonSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  primaryButton: {
    backgroundColor: '#1976D2',
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 12,
  },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1976D2',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButtonText: {
    color: '#1976D2',
    fontSize: 16,
    fontWeight: '600',
  },
  spacer: {
    height: 24,
  },
});
