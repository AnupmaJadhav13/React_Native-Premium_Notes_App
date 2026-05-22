import { create } from 'zustand';

const useToastStore = create((set, get) => ({
  toasts: [],

  showToast: ({ message, type = 'info', duration = 3000 }) => {
    const id = Date.now().toString();
    const toast = { id, message, type, duration };
    set((state) => ({ toasts: [...state.toasts, toast] }));

    setTimeout(() => {
      get().removeToast(id);
    }, duration);

    return id;
  },

  removeToast: (id) => {
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
  },

  // Convenience helpers
  success: (message, duration) => get().showToast({ message, type: 'success', duration }),
  error: (message, duration) => get().showToast({ message, type: 'error', duration }),
  info: (message, duration) => get().showToast({ message, type: 'info', duration }),
  warning: (message, duration) => get().showToast({ message, type: 'warning', duration }),
}));

export default useToastStore;
