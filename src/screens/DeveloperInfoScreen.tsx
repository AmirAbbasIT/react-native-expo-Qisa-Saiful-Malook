import React, { useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, BackHandler } from "react-native";
import { Header } from "../components";
import { COLORS, FONT_SIZES, SPACING, LABELS } from "../constants";
import { ScreenName } from "../types";

interface DeveloperInfoScreenProps {
  onNavigate: (screen: ScreenName) => void;
}

export const DeveloperInfoScreen: React.FC<DeveloperInfoScreenProps> = ({
  onNavigate,
}) => {
  // Handle Android back button
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        onNavigate("Home");
        return true;
      }
    );

    return () => backHandler.remove();
  }, [onNavigate]);

  return (
    <View style={styles.container}>
      <Header
        title={LABELS.developerInfo.title}
        showBack={true}
        showHome={true}
        onBack={() => onNavigate("Home")}
        onHome={() => onNavigate("Home")}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        style={styles.scrollView}
      >
        <View style={styles.card}>
          <Text style={styles.title}>ڈویلپر کا تعارف</Text>

          <View style={styles.infoSection}>
            <Text style={styles.label}>نام:</Text>
            <Text style={styles.value}>Amir Abbas</Text>
          </View>

          <View style={styles.infoSection}>
            <Text style={styles.label}>ای میل:</Text>
            <Text style={styles.valueEmail}>amirabbasit786@gmail.com</Text>
          </View>

          <View style={styles.infoSection}>
            <Text style={styles.label}>ایپ کا نام:</Text>
            <Text style={styles.value}>saiful-malook</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.descriptionSection}>
            <Text style={styles.description}>
              یہ ایپ اردو شاعری کے شائقین کے لیے بنائی گئی ہے.
            </Text>
          </View>

          {/* <View style={styles.divider} /> */}

          {/* <View style={styles.descriptionSection}>
            <Text style={styles.featuresTitle}>خصوصیات:</Text>
            <Text style={styles.feature}>• آف لائن کام کرتی ہے</Text>
            <Text style={styles.feature}>• اردو کیبورڈ کی سہولت</Text>
            <Text style={styles.feature}>• تیز تلاش کی سہولت</Text>
            <Text style={styles.feature}>
              • شعر کو کاپی اور شیئر کرنے کی سہولت
            </Text>
            <Text style={styles.feature}>• آسان اور خوبصورت ڈیزائن</Text>
          </View> */}

          <View style={styles.divider} />

          <View style={styles.footerSection}>
            <Text style={styles.version}>ورژن: 1.0.0</Text>
            <Text style={styles.copyright}>© 2026 تمام حقوق محفوظ ہیں</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: SPACING.lg,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.lg,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: FONT_SIZES.extraLarge,
    fontWeight: "bold",
    color: COLORS.primary,
    textAlign: "center",
    marginBottom: SPACING.lg,
  },
  infoSection: {
    marginBottom: SPACING.md,
  },
  label: {
    fontSize: FONT_SIZES.medium,
    fontWeight: "600",
    color: COLORS.textLight,
    textAlign: "right",
    marginBottom: SPACING.xs,
  },
  value: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.text,
    textAlign: "right",
  },
  valueEmail: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.buttonPrimary,
    textAlign: "right",
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.lg,
  },
  descriptionSection: {
    marginVertical: SPACING.sm,
  },
  description: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.text,
    lineHeight: 28,
    textAlign: "right",
    writingDirection: "rtl",
  },
  featuresTitle: {
    fontSize: FONT_SIZES.large,
    fontWeight: "bold",
    color: COLORS.primary,
    textAlign: "right",
    marginBottom: SPACING.md,
  },
  feature: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.text,
    textAlign: "right",
    marginBottom: SPACING.sm,
    lineHeight: 24,
  },
  footerSection: {
    alignItems: "center",
    marginTop: SPACING.md,
  },
  version: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textLight,
    marginBottom: SPACING.xs,
  },
  copyright: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textLight,
  },
});
