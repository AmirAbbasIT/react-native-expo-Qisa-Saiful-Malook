import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  BackHandler,
} from 'react-native';
import { Header } from '../components';
import { BOOK_DATA } from '../data/bookData';
import { COLORS, FONT_SIZES, SPACING, LABELS } from '../constants';
import { BookChapter, ScreenName } from '../types';

interface BookIndexScreenProps {
  onNavigate: (screen: ScreenName, params?: any) => void;
}

export const BookIndexScreen: React.FC<BookIndexScreenProps> = ({
  onNavigate,
}) => {
  // Handle Android back button
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        onNavigate('Home');
        return true;
      }
    );

    return () => backHandler.remove();
  }, [onNavigate]);
  const renderItem = ({ item }: { item: BookChapter }) => (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => onNavigate('BookContent', { chapterId: item.id })}
    >
      <View style={styles.pageNumberBadge}>
        <Text style={styles.itemNumber}>{item.id}</Text>
      </View>
      <Text style={styles.itemTitle}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header
        title={LABELS.appTitle}
        showBack={true}
        showHome={true}
        onBack={() => onNavigate('Home')}
        onHome={() => onNavigate('Home')}
      />

      <View style={styles.subtitleContainer}>
        <Text style={styles.subtitle}>{LABELS.bookIndexScreen.subtitle}</Text>
      </View>

      <FlatList
        data={BOOK_DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  subtitleContainer: {
    padding: SPACING.md,
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  subtitle: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.text,
    fontWeight: '600',
  },
  listContent: {
    padding: SPACING.sm,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    marginVertical: SPACING.xs,
    marginHorizontal: SPACING.sm,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  pageNumberBadge: {
    backgroundColor: COLORS.buttonPrimary,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: SPACING.md,
  },
  itemNumber: {
    fontSize: FONT_SIZES.large,
    color: COLORS.white,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  itemTitle: {
    flex: 1,
    fontSize: FONT_SIZES.medium,
    color: COLORS.text,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
});
