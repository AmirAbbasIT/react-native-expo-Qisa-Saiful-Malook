export interface BookChapter {
  id: number;
  title: string;
  content: string;
}

export interface SearchResult {
  chapterId: number;
  chapterTitle: string;
  matchedText: string;
  fullContent: string;
}

export type ScreenName =
  | 'Home'
  | 'BookIndex'
  | 'BookContent'
  | 'Search'
  | 'SearchResults'
  | 'DeveloperInfo';

export interface NavigationState {
  currentScreen: ScreenName;
  params?: any;
}
