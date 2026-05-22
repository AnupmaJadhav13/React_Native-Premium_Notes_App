import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants';

const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  // ─── Register ──────────────────────────────────────────────────────────────
  register: async ({ name, email, password }) => {
    set({ isLoading: true, error: null });
    try {
      // Simulate async registration (local only)
      await new Promise((r) => setTimeout(r, 800));

      const user = {
        id: Date.now().toString(),
        name,
        email,
        avatar: null,
        createdAt: new Date().toISOString(),
      };

      await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      set({ user, isAuthenticated: true, isLoading: false });
      return { success: true };
    } catch (e) {
      set({ error: 'Registration failed. Please try again.', isLoading: false });
      return { success: false };
    }
  },

  // ─── Login ─────────────────────────────────────────────────────────────────
  login: async ({ email, password }) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((r) => setTimeout(r, 800));

      const stored = await AsyncStorage.getItem(STORAGE_KEYS.USER);
      if (!stored) {
        set({ error: 'No account found. Please register first.', isLoading: false });
        return { success: false };
      }

      const user = JSON.parse(stored);
      if (user.email.toLowerCase() !== email.toLowerCase()) {
        set({ error: 'Invalid email or password.', isLoading: false });
        return { success: false };
      }

      set({ user, isAuthenticated: true, isLoading: false });
      return { success: true };
    } catch (e) {
      set({ error: 'Login failed. Please try again.', isLoading: false });
      return { success: false };
    }
  },

  // ─── Logout ────────────────────────────────────────────────────────────────
  logout: async () => {
    set({ user: null, isAuthenticated: false });
  },

  // ─── Update Profile ────────────────────────────────────────────────────────
  updateProfile: async (updates) => {
    const updated = { ...get().user, ...updates };
    await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updated));
    set({ user: updated });
  },

  // ─── Restore Session ───────────────────────────────────────────────────────
  restoreSession: async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEYS.USER);
      if (stored) {
        const user = JSON.parse(stored);
        set({ user, isAuthenticated: true });
      }
    } catch (e) {
      console.warn('Failed to restore session:', e);
    }
  },

  clearError: () => set({ error: null }),
}));

export default useAuthStore;
