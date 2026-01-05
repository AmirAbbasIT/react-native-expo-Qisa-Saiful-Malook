import { Platform } from "react-native";

// Color Scheme
export const COLORS = {
  primary: "#2C5F2D",
  secondary: "#97664C",
  background: "#E8DCC4",
  headerBackground: "#1A1A1A",
  text: "#2C2416",
  textLight: "#4A4A4A",
  white: "#FFFFFF",
  black: "#000000",
  border: "#C4B5A0",
  highlightBackground: "#FFE4B5",
  buttonPrimary: "#4A90E2",
  buttonSecondary: "#7CB342",
};

// Text Labels in Urdu
export const LABELS = {
  appTitle: "قصہ سیف الملوک",
  homeScreen: {
    title: "قصہ سیف الملوک",
    openBookButton: "کلام",
    searchButton: "تلاش کریں",
    developerInfoButton: "اپنے کا تعارف",
  },
  bookIndexScreen: {
    title: "میاں محمد بخش",
    subtitle: "قصہ سیف الملوک",
    urduKalam: "اردو کلام",
    farsiKalam: "فارسی کلام",
    talashKaren: "تلاش کریں",
    pasandeedaKalam: "پسندیدہ کلام",
    taarofAllamaIqbal: "تعارف علامہ اقبال",
    apneyKaTaarof: "اپنے کا تعارف",
  },
  bookContentScreen: {
    next: "اگلا",
    previous: "پچھلا",
    share: "شیئر",
    copy: "کاپی",
    copiedToClipboard: "کاپی ہو گیا",
  },
  searchScreen: {
    title: "تلاش کریں",
    searchPlaceholder: "تلاش کریں",
    searchButton: "تلاش کریں۔",
    switchKeyboard: "مشکل کلام",
    useNativeKeyboard: "کی بورڈ سوئچ کری ",
  },
  searchResultsScreen: {
    title: "نتائج",
    noResults: "کوئی نتیجہ نہیں ملا",
    resultsFound: "نتائج ملے",
  },
  developerInfo: {
    title: "ڈویلپر کی معلومات",
    name: "نام: آپ کا نام",
    email: "ای میل: amirabbasit786@gmail.com",
    description: "یہ ایپ اردو شاعری کے لیے بنائی گئی ہے۔",
  },
};

// Font Sizes
export const FONT_SIZES = {
  small: 14,
  medium: 16,
  large: 20,
  extraLarge: 24,
  title: 28,
  content: 16, // Larger font for better Urdu readability
};

// Font Family for Urdu
export const FONTS = {
  urdu: Platform.select({
    ios: "Arial",
    android: "Roboto",
    web: "Noto Nastaliq Urdu, Arial, sans-serif",
  }),
  regular: Platform.select({
    ios: "System",
    android: "Roboto",
    web: "system-ui, -apple-system, sans-serif",
  }),
};

// Spacing
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

// Urdu Keyboard Layout
export const URDU_KEYBOARD_KEYS = [
  ["ث", "ء", "ع", "ڑ", "ر", "ت", "ے", "ی", "ط", "پ"],
  ["ا", "آ", "س", "د", "ف", "گ", "ح", "ج", "ک", "ل"],
  ["ز", "ش", "غ", "ظ", "ذ", "خ", "ض", "ص", "ن", "م"],
  ["ژ", "ڈ", "ق", "ث", "و", "چ", "ٹ", "ہ", "ں", "⌫"],
  ["SPACE"], // Spacebar row
];
