import React, { useMemo, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  BackHandler,
} from "react-native";
import { Header, HighlightedText } from "../components";
import { BOOK_DATA } from "../data/bookData";
import { COLORS, FONT_SIZES, SPACING, LABELS } from "../constants";
import { SearchResult, ScreenName } from "../types";

interface SearchResultsScreenProps {
  query: string;
  onNavigate: (screen: ScreenName, params?: any) => void;
}

export const SearchResultsScreen: React.FC<SearchResultsScreenProps> = ({
  query,
  onNavigate,
}) => {
  // Handle Android back button
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        onNavigate("Search");
        return true;
      }
    );

    return () => backHandler.remove();
  }, [onNavigate]);

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];

    const results: SearchResult[] = [];

    BOOK_DATA.forEach((chapter) => {
      if (chapter.content.toLowerCase().includes(query.toLowerCase())) {
        results.push({
          chapterId: chapter.id,
          chapterTitle: chapter.title,
          matchedText: query,
          fullContent: chapter.content,
        });
      }
    });

    return results;
  }, [query]);

  const renderItem = ({ item }: { item: SearchResult }) => {
    const excerptLength = 200;
    const queryIndex = item.fullContent
      .toLowerCase()
      .indexOf(query.toLowerCase());
    const startIndex = Math.max(0, queryIndex - 50);
    const endIndex = Math.min(
      item.fullContent.length,
      queryIndex + query.length + excerptLength
    );
    const excerpt =
      (startIndex > 0 ? "..." : "") +
      item.fullContent.substring(startIndex, endIndex) +
      (endIndex < item.fullContent.length ? "..." : "");

    return (
      <TouchableOpacity
        style={styles.resultItem}
        onPress={() => onNavigate("BookContent", { chapterId: item.chapterId })}
      >
        <Text style={styles.resultTitle}>{item.chapterTitle}</Text>
        <HighlightedText
          text={excerpt}
          searchQuery={query}
          style={styles.resultExcerpt}
        />
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Header
        title={LABELS.searchResultsScreen.title}
        showBack={true}
        showHome={true}
        onBack={() => onNavigate("Search")}
        onHome={() => onNavigate("Home")}
      />

      <View style={styles.resultsHeader}>
        <Text style={styles.resultsCount}>
          {searchResults.length > 0
            ? `${searchResults.length} ${LABELS.searchResultsScreen.resultsFound}`
            : LABELS.searchResultsScreen.noResults}
        </Text>
        <Text style={styles.searchQuery}>"{query}"</Text>
      </View>

      <FlatList
        data={searchResults}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${item.chapterId}-${index}`}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {LABELS.searchResultsScreen.noResults}
            </Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  resultsHeader: {
    padding: SPACING.md,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    alignItems: "center",
  },
  resultsCount: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.text,
    fontWeight: "600",
  },
  searchQuery: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.textLight,
    marginTop: SPACING.xs,
    textAlign: "right",
  },
  listContent: {
    padding: SPACING.sm,
  },
  resultItem: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    marginVertical: SPACING.xs,
    marginHorizontal: SPACING.sm,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  resultTitle: {
    fontSize: FONT_SIZES.large,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: SPACING.sm,
    textAlign: "right",
    writingDirection: "rtl",
  },
  resultExcerpt: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.text,
    lineHeight: 24,
  },
  emptyContainer: {
    padding: SPACING.xl,
    alignItems: "center",
  },
  emptyText: {
    fontSize: FONT_SIZES.large,
    color: COLORS.textLight,
    textAlign: "center",
  },
});
