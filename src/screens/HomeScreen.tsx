import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Button } from "../components";
import { COLORS, FONT_SIZES, SPACING, LABELS } from "../constants";
import { ScreenName } from "../types";

interface HomeScreenProps {
  onNavigate: (screen: ScreenName, params?: any) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{LABELS.appTitle}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>{LABELS.appTitle}</Text>
          <Text style={styles.subtitle}>(میاں محمد بخش)</Text>
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title={LABELS.homeScreen.openBookButton}
            onPress={() => onNavigate("BookIndex")}
            variant="primary"
          />
          <Button
            title={LABELS.homeScreen.searchButton}
            onPress={() => onNavigate("Search")}
            variant="secondary"
          />
          <Button
            title={LABELS.homeScreen.developerInfoButton}
            onPress={() => onNavigate("DeveloperInfo")}
            variant="outline"
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.headerBackground,
    paddingVertical: SPACING.lg,
    paddingTop: SPACING.xl + 10,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: FONT_SIZES.title,
    fontWeight: "bold",
    color: COLORS.white,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: SPACING.lg,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: SPACING.xl,
  },
  logo: {
    fontSize: 48,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: SPACING.md,
  },
  subtitle: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.textLight,
    textAlign: "center",
  },
  buttonContainer: {
    width: "100%",
  },
});
