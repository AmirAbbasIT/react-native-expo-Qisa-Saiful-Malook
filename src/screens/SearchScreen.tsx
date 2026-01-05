import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  BackHandler,
} from "react-native";
import { Header, Button, UrduKeyboard } from "../components";
import { COLORS, FONT_SIZES, SPACING, LABELS } from "../constants";
import { ScreenName } from "../types";

interface SearchScreenProps {
  onNavigate: (screen: ScreenName, params?: any) => void;
}

export const SearchScreen: React.FC<SearchScreenProps> = ({ onNavigate }) => {
  const [searchText, setSearchText] = useState("");
  const [useCustomKeyboard, setUseCustomKeyboard] = useState(true);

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

  const handleKeyPress = (key: string) => {
    setSearchText((prev) => prev + key);
  };

  const handleBackspace = () => {
    setSearchText((prev) => prev.slice(0, -1));
  };

  const handleSearch = () => {
    if (searchText.trim()) {
      onNavigate("SearchResults", { query: searchText });
    }
  };

  const toggleKeyboard = () => {
    setUseCustomKeyboard((prev) => !prev);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Header
        title={LABELS.searchScreen.title}
        showBack={true}
        showHome={true}
        onBack={() => onNavigate("Home")}
        onHome={() => onNavigate("Home")}
      />

      <View style={styles.content}>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.input}
            value={searchText}
            onChangeText={setSearchText}
            placeholder={LABELS.searchScreen.searchPlaceholder}
            placeholderTextColor={COLORS.textLight}
            textAlign="right"
            multiline
            editable={!useCustomKeyboard}
          />

          {/* <View style={styles.dropdownContainer}>
            <Text style={styles.dropdownLabel}>
              {LABELS.searchScreen.switchKeyboard}
            </Text>
          </View> */}

          <Button
            title={LABELS.searchScreen.searchButton}
            onPress={handleSearch}
            variant="primary"
          />

          <TouchableOpacity
            style={styles.switchButton}
            onPress={toggleKeyboard}
          >
            <Text style={styles.switchButtonText}>
              {useCustomKeyboard ? "کی بورڈ سوئچ کریں" : "استعمال اردو کیبورڈ"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {useCustomKeyboard && (
        <UrduKeyboard
          onKeyPress={handleKeyPress}
          onBackspace={handleBackspace}
        />
      )}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    padding: SPACING.lg,
  },
  searchContainer: {
    flex: 1,
  },
  input: {
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: COLORS.primary,
    borderRadius: 8,
    padding: SPACING.md,
    fontSize: FONT_SIZES.large,
    color: COLORS.text,
    minHeight: 80,
    textAlignVertical: "top",
    writingDirection: "rtl",
  },
  dropdownContainer: {
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
    alignItems: "center",
  },
  dropdownLabel: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.textLight,
    textAlign: "center",
  },
  switchButton: {
    backgroundColor: COLORS.secondary,
    padding: SPACING.md,
    borderRadius: 8,
    alignItems: "center",
    marginTop: SPACING.sm,
  },
  switchButtonText: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.white,
    fontWeight: "600",
  },
});
