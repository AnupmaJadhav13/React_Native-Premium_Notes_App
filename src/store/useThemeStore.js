import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS, getThemeColors } from '../constants';

const useThemeStore = create((set, get) => ({
  isDark: true,
  colors: getThemeColors(true),

  toggleTheme: async () => {
    const newIsDark = !get().isDark;
    set({ isDark: newIsDark, colors: getThemeColors(newIsDark) });
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(newIsDark));
    } catch (e) {
      console.warn('Failed to persist theme:', e);
    }
  },

  loadTheme: async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEYS.THEME);
      if (stored !== null) {
        const isDark = JSON.parse(stored);
        set({ isDark, colors: getThemeColors(isDark) });
      }
    } catch (e) {
      console.warn('Failed to load theme:', e);
    }
  },
}));

export default useThemeStore;
