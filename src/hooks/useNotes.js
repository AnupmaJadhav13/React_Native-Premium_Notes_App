import { useCallback } from 'react';
import useNotesStore from '../store/useNotesStore';
import useToastStore from '../store/useToastStore';

/**
 * Custom hook that wraps note CRUD operations with toast feedback.
 */
const useNotes = () => {
  const store = useNotesStore();
  const toast = useToastStore();

  const createNote = useCallback(
    async (data) => {
      try {
        const note = await store.createNote(data);
        toast.success('Note created successfully');
        return note;
      } catch (e) {
        toast.error('Failed to create note');
        throw e;
      }
    },
    [store, toast]
  );

  const updateNote = useCallback(
    async (id, updates) => {
      try {
        await store.updateNote(id, updates);
        toast.success('Note updated');
      } catch (e) {
        toast.error('Failed to update note');
        throw e;
      }
    },
    [store, toast]
  );

  const deleteNote = useCallback(
    async (id) => {
      try {
        await store.deleteNote(id);
        toast.success('Note deleted');
      } catch (e) {
        toast.error('Failed to delete note');
        throw e;
      }
    },
    [store, toast]
  );

  const togglePin = useCallback(
    async (id) => {
      const note = store.getNoteById(id);
      await store.togglePin(id);
      toast.info(note?.isPinned ? 'Note unpinned' : 'Note pinned');
    },
    [store, toast]
  );

  return {
    notes: store.getFilteredNotes(),
    allNotes: store.notes,
    isLoading: store.isLoading,
    searchQuery: store.searchQuery,
    activeCategory: store.activeCategory,
    sortBy: store.sortBy,
    viewMode: store.viewMode,
    stats: store.getStats(),
    loadNotes: store.loadNotes,
    createNote,
    updateNote,
    deleteNote,
    togglePin,
    getNoteById: store.getNoteById,
    setSearchQuery: store.setSearchQuery,
    setActiveCategory: store.setActiveCategory,
    setSortBy: store.setSortBy,
    setViewMode: store.setViewMode,
  };
};

export default useNotes;
