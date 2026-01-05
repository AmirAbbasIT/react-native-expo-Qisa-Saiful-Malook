import { ScreenName } from '../types';

export interface NavigationParams {
  chapterId?: number;
  query?: string;
}

export interface NavigationState {
  currentScreen: ScreenName;
  params?: NavigationParams;
  history: Array<{ screen: ScreenName; params?: NavigationParams }>;
}

export const createInitialNavigationState = (): NavigationState => ({
  currentScreen: 'Home',
  params: undefined,
  history: [],
});

export const navigateTo = (
  currentState: NavigationState,
  screen: ScreenName,
  params?: NavigationParams
): NavigationState => {
  return {
    currentScreen: screen,
    params,
    history: [
      ...currentState.history,
      { screen: currentState.currentScreen, params: currentState.params },
    ],
  };
};

export const goBack = (currentState: NavigationState): NavigationState => {
  const newHistory = [...currentState.history];
  const previous = newHistory.pop();

  if (!previous) {
    return currentState;
  }

  return {
    currentScreen: previous.screen,
    params: previous.params,
    history: newHistory,
  };
};
