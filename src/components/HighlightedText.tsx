import React from "react";
import { Text, StyleSheet } from "react-native";
import { COLORS, FONT_SIZES, FONTS } from "../constants";

interface HighlightedTextProps {
  text: string;
  searchQuery?: string;
  style?: any;
}

export const HighlightedText: React.FC<HighlightedTextProps> = ({
  text,
  searchQuery,
  style,
}) => {
  if (!searchQuery || searchQuery.trim() === "") {
    return <Text style={[styles.text, style]}>{text}</Text>;
  }

  const parts = text.split(new RegExp(`(${searchQuery})`, "gi"));

  return (
    <Text style={[styles.text, style]}>
      {parts.map((part, index) =>
        part.toLowerCase() === searchQuery.toLowerCase() ? (
          <Text key={index} style={styles.highlight}>
            {part}
          </Text>
        ) : (
          <Text key={index}>{part}</Text>
        )
      )}
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: FONT_SIZES.content,
    color: COLORS.text,
    lineHeight: 48,
    textAlign: "right",
    writingDirection: "rtl",
    fontWeight: "400",
    fontFamily: FONTS.urdu,
    letterSpacing: 1.5,
  },
  highlight: {
    backgroundColor: COLORS.highlightBackground,
    fontWeight: "bold",
  },
});
