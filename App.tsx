/**
 * Grepo - GitHub Repository Browser
 * A React Native app for browsing, searching, and viewing GitHub repositories
 * @format
 */

import React, { useEffect } from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { store } from './src/store/store';
import { RootNavigator } from './src/navigation/RootNavigator';
import { useHydration } from './src/hooks/useHydration';

/**
 * Main App Component
 */
function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
        <AppContent />
      </SafeAreaProvider>
    </Provider>
  );
}

/**
 * App Content Component
 * Handles state hydration and renders navigation
 */
function AppContent() {
  const { isHydrated } = useHydration();

  // Render navigation only after hydration is complete
  if (!isHydrated) {
    return null;
  }

  return <RootNavigator />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
