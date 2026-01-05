import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Share,
  Clipboard,
  BackHandler,
} from 'react-native';
import { Header } from '../components';
import { BOOK_DATA } from '../data/bookData';
import { COLORS, FONT_SIZES, SPACING, LABELS, FONTS } from '../constants';
import { ScreenName } from '../types';

interface BookContentScreenProps {
  chapterId: number;
  onNavigate: (screen: ScreenName, params?: any) => void;
}

export const BookContentScreen: React.FC<BookContentScreenProps> = ({
  chapterId,
  onNavigate,
}) => {
  const scrollViewRef = useRef<ScrollView>(null);
  const currentIndex = BOOK_DATA.findIndex((ch) => ch.id === chapterId);
  const chapter = BOOK_DATA[currentIndex];

  // Handle Android back button
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        onNavigate('BookIndex');
        return true;
      }
    );

    return () => backHandler.remove();
  }, [onNavigate]);

  const handleNext = () => {
    if (currentIndex < BOOK_DATA.length - 1) {
      scrollViewRef.current?.scrollTo({ y: 0, animated: false });
      onNavigate('BookContent', { chapterId: BOOK_DATA[currentIndex + 1].id });
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      scrollViewRef.current?.scrollTo({ y: 0, animated: false });
      onNavigate('BookContent', { chapterId: BOOK_DATA[currentIndex - 1].id });
    }
  };

  const handleCopy = () => {
    Clipboard.setString(chapter.content);
    Alert.alert('کاپی', LABELS.bookContentScreen.copiedToClipboard);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${chapter.title}\n\n${chapter.content}`,
      });
    } catch (error) {
      console.error('Share error:', error);
    }
  };

  const RightButtons = () => (
    <View style={styles.headerButtons}>
      <TouchableOpacity onPress={handleShare} style={styles.headerButton}>
        <Text style={styles.headerButtonText}>↗️</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={handleCopy} style={styles.headerButton}>
        <Text style={styles.headerButtonText}>📋</Text>
      </TouchableOpacity>
    </View>
  );

  if (!chapter) {
    return (
      <View style={styles.container}>
        <Text>Chapter not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header
        title={chapter.title}
        showBack={true}
        showHome={true}
        onBack={() => onNavigate('BookIndex')}
        onHome={() => onNavigate('Home')}
        rightButtons={<RightButtons />}
      />

      <ScrollView
        ref={scrollViewRef}
        style={styles.contentContainer}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.pageNumberContainer}>
          <Text style={styles.pageNumber}>
            صفحہ {currentIndex + 1} از {BOOK_DATA.length}
          </Text>
        </View>
        <Text style={styles.title}>{chapter.title}</Text>
        <Text style={styles.content}>{chapter.content}</Text>
      </ScrollView>

      <View style={styles.navigationContainer}>
        <TouchableOpacity
          style={[
            styles.navButton,
            currentIndex <= 0 && styles.navButtonDisabled,
          ]}
          onPress={handlePrevious}
          disabled={currentIndex <= 0}
        >
          <Text style={styles.navButtonLabel}>{LABELS.bookContentScreen.previous}</Text>
          <Text style={styles.navButtonArrow}>←</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.navButton,
            currentIndex >= BOOK_DATA.length - 1 && styles.navButtonDisabled,
          ]}
          onPress={handleNext}
          disabled={currentIndex >= BOOK_DATA.length - 1}
        >
          <Text style={styles.navButtonLabel}>{LABELS.bookContentScreen.next}</Text>
          <Text style={styles.navButtonArrow}>→</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerButtons: {
    flexDirection: 'row',
    marginRight: SPACING.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    padding: SPACING.xs,
  },
  headerButton: {
    marginLeft: SPACING.xs,
    padding: SPACING.xs,
  },
  headerButtonText: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.white,
  },
  contentContainer: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.lg,
  },
  pageNumberContainer: {
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  pageNumber: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.textLight,
    fontWeight: '600',
    textAlign: 'center',
  },
  title: {
    fontSize: FONT_SIZES.extraLarge,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  content: {
    fontSize: FONT_SIZES.content,
    color: COLORS.text,
    lineHeight: 48,
    textAlign: 'right',
    writingDirection: 'rtl',
    fontWeight: '400',
    fontFamily: FONTS.urdu,
    letterSpacing: 1.5,
  },
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: SPACING.md,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  navButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: COLORS.buttonPrimary,
    padding: SPACING.md,
    marginHorizontal: SPACING.sm,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navButtonDisabled: {
    backgroundColor: COLORS.border,
    opacity: 0.5,
  },
  navButtonLabel: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.white,
    fontWeight: '600',
    marginHorizontal: SPACING.xs,
  },
  navButtonArrow: {
    fontSize: FONT_SIZES.large,
    color: COLORS.white,
    fontWeight: 'bold',
  },
});
