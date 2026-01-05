import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { COLORS, FONT_SIZES, SPACING, URDU_KEYBOARD_KEYS } from "../constants";

interface UrduKeyboardProps {
  onKeyPress: (key: string) => void;
  onBackspace: () => void;
}

export const UrduKeyboard: React.FC<UrduKeyboardProps> = ({
  onKeyPress,
  onBackspace,
}) => {
  const handleKeyPress = (key: string) => {
    if (key === "⌫") {
      onBackspace();
    } else if (key === "SPACE") {
      onKeyPress(" ");
    } else {
      onKeyPress(key);
    }
  };

  return (
    <View style={styles.container}>
      {URDU_KEYBOARD_KEYS.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((key, keyIndex) => (
            <TouchableOpacity
              key={keyIndex}
              style={[
                styles.key,
                key === "⌫" && styles.backspaceKey,
                key === "SPACE" && styles.spaceKey,
              ]}
              onPress={() => handleKeyPress(key)}
            >
              <Text style={styles.keyText}>{key === "SPACE" ? "" : key}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.headerBackground,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.xs,
  },
  row: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: SPACING.xs,
  },
  key: {
    backgroundColor: COLORS.white,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    marginHorizontal: 2,
    borderRadius: 4,
    minWidth: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  backspaceKey: {
    backgroundColor: COLORS.secondary,
  },
  spaceKey: {
    flex: 1,
    marginHorizontal: SPACING.md,
    minWidth: 200,
  },
  keyText: {
    fontSize: FONT_SIZES.small,
    color: COLORS.text,
    fontWeight: "600",
  },
});
