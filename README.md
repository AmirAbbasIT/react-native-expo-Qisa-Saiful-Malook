# بانگ درا - Urdu Poetry Book App

An offline Urdu poetry book application built with React Native and Expo, featuring the complete collection of Allama Iqbal's poetry.

## Features

- **Offline First**: Works completely offline with no internet required
- **Custom Urdu Keyboard**: Built-in Urdu keyboard for easy text input
- **Fast Search**: Search through all poetry content with highlighted results
- **Easy Navigation**: Navigate between chapters with next/previous buttons
- **Share & Copy**: Copy text to clipboard or share via native sharing
- **RTL Support**: Proper right-to-left text rendering for Urdu
- **Beautiful Design**: Clean, accessible interface with readable text

## Project Structure

```
book-expo/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.tsx       # Custom button component
│   │   ├── Header.tsx       # App header with navigation
│   │   ├── HighlightedText.tsx  # Text with search highlighting
│   │   └── UrduKeyboard.tsx # Custom Urdu keyboard
│   ├── constants/           # App constants and configuration
│   │   └── index.ts         # Colors, labels, keyboard layout
│   ├── data/                # Static data
│   │   └── bookData.ts      # Poetry content (20 chapters)
│   ├── screens/             # App screens
│   │   ├── HomeScreen.tsx
│   │   ├── BookIndexScreen.tsx
│   │   ├── BookContentScreen.tsx
│   │   ├── SearchScreen.tsx
│   │   ├── SearchResultsScreen.tsx
│   │   └── DeveloperInfoScreen.tsx
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts
│   └── utils/               # Utility functions
│       └── navigation.ts    # Navigation state management
├── App.tsx                  # Main app component
└── package.json
```

## Screens

### 1. Home Screen
- Main landing page with three buttons:
  - Open Book (اردو کلام)
  - Search (تلاش کریں)
  - Developer Info (اپنے کا تعارف)

### 2. Book Index Screen
- Lists all 20 poetry chapters
- Tap any chapter to read its content
- Shows chapter number and title in Urdu

### 3. Book Content Screen
- Displays full chapter content
- Header buttons for Share and Copy
- Bottom navigation: Next/Previous arrows
- Proper RTL text rendering

### 4. Search Screen
- Text input with custom Urdu keyboard
- Toggle between custom and native keyboard
- Search button to find poetry

### 5. Search Results Screen
- Shows all matching chapters
- Highlights search query in results
- Tap result to view full chapter
- Shows result count

### 6. Developer Info Screen
- Information about the developer
- App features list
- Version and copyright info

## Running the App

1. **Start the development server:**
   ```bash
   npm start
   # or
   yarn start
   ```

2. **Run on specific platform:**
   ```bash
   npm run android
   npm run ios
   npm run web
   ```

## Key Technologies

- **React Native**: Cross-platform mobile development
- **TypeScript**: Type-safe code
- **Expo**: Development framework and tools
- **Custom Navigation**: Simple state-based navigation without external libraries

## Customization

### Adding More Poetry

Edit `src/data/bookData.ts` to add more chapters:

```typescript
{
  id: 21,
  title: 'نئی شاعری',
  content: `شاعری کا متن یہاں...`
}
```

### Changing Colors

Edit `src/constants/index.ts` to modify the color scheme:

```typescript
export const COLORS = {
  primary: '#2C5F2D',
  secondary: '#97664C',
  // ... other colors
};
```

### Modifying Urdu Keyboard

Edit the keyboard layout in `src/constants/index.ts`:

```typescript
export const URDU_KEYBOARD_KEYS = [
  ['ا', 'ب', 'پ', ...],
  // ... more rows
];
```

## Developer Information

Update your information in `src/screens/DeveloperInfoScreen.tsx` or in the constants file.

## License

0BSD - Free to use for any purpose

## Version

1.0.0

---

Made with ❤️ for Urdu poetry lovers
