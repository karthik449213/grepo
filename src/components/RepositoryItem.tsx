import React from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
  GestureResponderEvent,
} from 'react-native';
import { Repository } from '../types';

interface RepositoryItemProps {
  repository: Repository;
  onPress: (event: GestureResponderEvent) => void;
}

/**
 * RepositoryItem Component
 * Displays a single repository in a list
 */
export const RepositoryItem: React.FC<RepositoryItemProps> = ({
  repository,
  onPress,
}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.header}>
        <Text style={styles.name} numberOfLines={1}>
          {repository.name}
        </Text>
        <Text style={styles.stars}>⭐ {repository.stargazers_count}</Text>
      </View>

      {repository.description && (
        <Text style={styles.description} numberOfLines={2}>
          {repository.description}
        </Text>
      )}

      <View style={styles.footer}>
        <View style={styles.footerItem}>
          <Text style={styles.footerLabel}>Language</Text>
          <Text style={styles.footerValue}>
            {repository.language || 'N/A'}
          </Text>
        </View>
        <View style={styles.footerItem}>
          <Text style={styles.footerLabel}>Forks</Text>
          <Text style={styles.footerValue}>{repository.forks_count}</Text>
        </View>
        <View style={styles.footerItem}>
          <Text style={styles.footerLabel}>Issues</Text>
          <Text style={styles.footerValue}>
            {repository.open_issues_count}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    flex: 1,
    marginRight: 8,
  },
  stars: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FFC107',
  },
  description: {
    fontSize: 13,
    color: '#666666',
    marginBottom: 12,
    lineHeight: 18,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  footerItem: {
    alignItems: 'center',
  },
  footerLabel: {
    fontSize: 11,
    color: '#999999',
    marginBottom: 4,
  },
  footerValue: {
    fontSize: 13,
    fontWeight: '500',
    color: '#333333',
  },
});
