import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS, COLORS } from '../constants';

// ─── Helpers ──────────────────────────────────────────────────────────────────
const generateId = () => `note_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

const getRandomColor = () => {
  const colors = COLORS.noteColors;
  return colors[Math.floor(Math.random() * colors.length)];
};

const useNotesStore = create((set, get) => ({
  notes: [],
  isLoading: false,
  searchQuery: '',
  activeCategory: 'all',
  sortBy: 'updatedAt',
  viewMode: 'grid', // 'grid' | 'list'

  // ─── Load Notes ────────────────────────────────────────────────────────────
  loadNotes: async () => {
    set({ isLoading: true });
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEYS.NOTES);
      const notes = stored ? JSON.parse(stored) : [];
      set({ notes, isLoading: false });
    } catch (e) {
      console.warn('Failed to load notes:', e);
      set({ isLoading: false });
    }
  },

  // ─── Persist Notes ─────────────────────────────────────────────────────────
  _persist: async (notes) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
    } catch (e) {
      console.warn('Failed to persist notes:', e);
    }
  },

  // ─── Create Note ───────────────────────────────────────────────────────────
  createNote: async ({ title, content, category = 'personal', tags = [], color }) => {
    const note = {
      id: generateId(),
      title: title.trim(),
      content: content.trim(),
      category,
      tags,
      color: color || getRandomColor(),
      isPinned: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const notes = [note, ...get().notes];
    set({ notes });
    await get()._persist(notes);
    return note;
  },

  // ─── Update Note ───────────────────────────────────────────────────────────
  updateNote: async (id, updates) => {
    const notes = get().notes.map((n) =>
      n.id === id ? { ...n, ...updates, updatedAt: new Date().toISOString() } : n
    );
    set({ notes });
    await get()._persist(notes);
  },

  // ─── Delete Note ───────────────────────────────────────────────────────────
  deleteNote: async (id) => {
    const notes = get().notes.filter((n) => n.id !== id);
    set({ notes });
    await get()._persist(notes);
  },

  // ─── Toggle Pin ────────────────────────────────────────────────────────────
  togglePin: async (id) => {
    const notes = get().notes.map((n) =>
      n.id === id ? { ...n, isPinned: !n.isPinned, updatedAt: new Date().toISOString() } : n
    );
    set({ notes });
    await get()._persist(notes);
  },

  // ─── Search & Filter ───────────────────────────────────────────────────────
  setSearchQuery: (query) => set({ searchQuery: query }),
  setActiveCategory: (category) => set({ activeCategory: category }),
  setSortBy: (sortBy) => set({ sortBy }),
  setViewMode: (viewMode) => set({ viewMode }),

  // ─── Computed: Filtered Notes ──────────────────────────────────────────────
  getFilteredNotes: () => {
    const { notes, searchQuery, activeCategory, sortBy } = get();

    let filtered = [...notes];

    // Category filter
    if (activeCategory !== 'all') {
      filtered = filtered.filter((n) => n.category === activeCategory);
    }

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q) ||
          n.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Sort
    filtered.sort((a, b) => {
      if (sortBy === 'pinned') {
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        return new Date(b.updatedAt) - new Date(a.updatedAt);
      }
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'createdAt') return new Date(b.createdAt) - new Date(a.createdAt);
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    });

    // Always show pinned first (unless sorting by title)
    if (sortBy !== 'title' && sortBy !== 'pinned') {
      const pinned = filtered.filter((n) => n.isPinned);
      const unpinned = filtered.filter((n) => !n.isPinned);
      return [...pinned, ...unpinned];
    }

    return filtered;
  },

  getNoteById: (id) => get().notes.find((n) => n.id === id),

  getStats: () => {
    const { notes } = get();
    return {
      total: notes.length,
      pinned: notes.filter((n) => n.isPinned).length,
      categories: [...new Set(notes.map((n) => n.category))].length,
    };
  },
}));

export default useNotesStore;
