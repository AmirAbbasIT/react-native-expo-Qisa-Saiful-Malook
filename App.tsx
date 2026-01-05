import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, I18nManager } from 'react-native';
import {
  HomeScreen,
  BookIndexScreen,
  BookContentScreen,
  SearchScreen,
  SearchResultsScreen,
  DeveloperInfoScreen,
} from './src/screens';
import { ScreenName } from './src/types';
import {
  NavigationState,
  createInitialNavigationState,
  navigateTo,
} from './src/utils/navigation';

// Enable RTL for Urdu support
I18nManager.allowRTL(true);
I18nManager.forceRTL(false); // We'll handle RTL per component

export default function App() {
  const [navigationState, setNavigationState] = useState<NavigationState>(
    createInitialNavigationState()
  );

  const handleNavigate = (screen: ScreenName, params?: any) => {
    setNavigationState((prevState) => navigateTo(prevState, screen, params));
  };

  const renderScreen = () => {
    const { currentScreen, params } = navigationState;

    switch (currentScreen) {
      case 'Home':
        return <HomeScreen onNavigate={handleNavigate} />;

      case 'BookIndex':
        return <BookIndexScreen onNavigate={handleNavigate} />;

      case 'BookContent':
        return (
          <BookContentScreen
            chapterId={params?.chapterId || 1}
            onNavigate={handleNavigate}
          />
        );

      case 'Search':
        return <SearchScreen onNavigate={handleNavigate} />;

      case 'SearchResults':
        return (
          <SearchResultsScreen
            query={params?.query || ''}
            onNavigate={handleNavigate}
          />
        );

      case 'DeveloperInfo':
        return <DeveloperInfoScreen onNavigate={handleNavigate} />;

      default:
        return <HomeScreen onNavigate={handleNavigate} />;
    }
  };

  return (
    <View style={styles.container}>
      {renderScreen()}
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
