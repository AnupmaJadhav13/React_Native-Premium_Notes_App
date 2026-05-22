export * from './colors';
export * from './typography';
export * from './spacing';

export const CATEGORIES = [
  { id: 'all', label: 'All', icon: 'apps' },
  { id: 'personal', label: 'Personal', icon: 'person' },
  { id: 'work', label: 'Work', icon: 'briefcase' },
  { id: 'ideas', label: 'Ideas', icon: 'bulb' },
  { id: 'tasks', label: 'Tasks', icon: 'checkmark-circle' },
];

export const SORT_OPTIONS = [
  { id: 'updatedAt', label: 'Last Modified' },
  { id: 'createdAt', label: 'Date Created' },
  { id: 'title', label: 'Title A–Z' },
  { id: 'pinned', label: 'Pinned First' },
];

export const STORAGE_KEYS = {
  NOTES: '@noteflow_notes',
  USER: '@noteflow_user',
  THEME: '@noteflow_theme',
  SETTINGS: '@noteflow_settings',
};

export const ANIMATION_DURATION = {
  fast: 150,
  normal: 250,
  slow: 400,
};
