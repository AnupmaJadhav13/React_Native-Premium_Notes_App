# NoteFlow — Premium Notes App

A production-quality Notes application built with React Native + Expo.

## Tech Stack

- **React Native** 0.71 + **Expo** SDK 48
- **Zustand** — state management
- **React Navigation** v6 — navigation (native stack + bottom tabs)
- **AsyncStorage** — local persistence
- **Expo Linear Gradient** — UI gradients
- **React Native Reanimated** — animations
- **@expo/vector-icons** — Ionicons

## Project Structure

```
src/
├── components/
│   ├── notes/          # NoteCard, SearchBar, FAB, CategoryFilter, ColorPicker, TagInput
│   └── ui/             # Text, Button, Input, Card, Badge, Avatar, Toast, EmptyState, Skeleton
├── constants/          # colors, typography, spacing, categories
├── hooks/              # useNotes, useForm, useKeyboard
├── navigation/         # RootNavigator, AppNavigator, AuthNavigator
├── screens/
│   ├── auth/           # LoginScreen, RegisterScreen
│   ├── notes/          # HomeScreen, NoteDetailScreen, CreateNoteScreen, EditNoteScreen, SearchScreen
│   ├── profile/        # ProfileScreen
│   └── settings/       # SettingsScreen
├── store/              # useAuthStore, useNotesStore, useThemeStore, useToastStore
└── utils/              # formatters, validators
```

## Features

- **Auth** — Register / Login with local storage (no backend needed)
- **Notes CRUD** — Create, read, update, delete notes
- **Pin notes** — Pin important notes to the top
- **Categories** — Personal, Work, Ideas, Tasks, Journal
- **Tags** — Add up to 5 custom tags per note
- **Color coding** — 8 accent colors per note
- **Search** — Full-text search across title, content, tags
- **Sort** — By last modified, created date, title, pinned first
- **Grid / List view** — Toggle between layouts
- **Dark / Light mode** — Persisted theme toggle
- **Toast notifications** — Animated feedback for all actions
- **Loading skeletons** — Shimmer placeholders while loading
- **Empty states** — Illustrated empty states with CTAs
- **Profile screen** — Stats, category breakdown, account actions
- **Settings screen** — Theme toggle, clear data, app info

## Installation

```bash
# 1. Install dependencies
npm install --legacy-peer-deps

# 2. Start Expo dev server
npx expo start

# 3. Run on Android
npx expo start --android

# 4. Run on iOS
npx expo start --ios
```

## Notes

- All data is stored locally via AsyncStorage — no backend required
- Authentication is local-only (no real auth server)
- The app works fully offline
