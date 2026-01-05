import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  I18nManager,
} from 'react-native';
import { COLORS, FONT_SIZES, SPACING } from '../constants';

interface HeaderProps {
  title: string;
  onBack?: () => void;
  onHome?: () => void;
  showBack?: boolean;
  showHome?: boolean;
  rightButtons?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  onBack,
  onHome,
  showBack = false,
  showHome = false,
  rightButtons,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        {showBack && onBack && (
          <TouchableOpacity onPress={onBack} style={styles.iconButton}>
            <Text style={styles.iconText}>←</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.centerSection}>
        <Text style={styles.title}>{title}</Text>
      </View>

      <View style={styles.rightSection}>
        {rightButtons}
        {showHome && onHome && (
          <TouchableOpacity onPress={onHome} style={styles.iconButton}>
            <Text style={styles.iconText}>⌂</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.headerBackground,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.sm,
    paddingTop: SPACING.xl + 10,
  },
  leftSection: {
    flex: 1,
    alignItems: 'flex-start',
  },
  centerSection: {
    flex: 2,
    alignItems: 'center',
  },
  rightSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  title: {
    fontSize: FONT_SIZES.large,
    fontWeight: 'bold',
    color: COLORS.white,
    textAlign: 'center',
  },
  iconButton: {
    padding: SPACING.sm,
  },
  iconText: {
    fontSize: FONT_SIZES.extraLarge,
    color: COLORS.white,
  },
});
