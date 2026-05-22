// ─── Color Palette ────────────────────────────────────────────────────────────
export const COLORS = {
  // Brand
  primary: '#7C6FF7',
  primaryLight: '#A89CF7',
  primaryDark: '#5A4FD4',
  secondary: '#F7A06F',
  accent: '#6FECF7',

  // Backgrounds – Dark
  darkBg: '#0F0F1A',
  darkSurface: '#1A1A2E',
  darkCard: '#16213E',
  darkBorder: '#2A2A4A',
  darkOverlay: 'rgba(15,15,26,0.85)',

  // Backgrounds – Light
  lightBg: '#F5F5FF',
  lightSurface: '#FFFFFF',
  lightCard: '#FAFAFF',
  lightBorder: '#E8E8F5',
  lightOverlay: 'rgba(245,245,255,0.85)',

  // Text – Dark mode
  darkTextPrimary: '#FFFFFF',
  darkTextSecondary: '#A0A0C0',
  darkTextMuted: '#606080',

  // Text – Light mode
  lightTextPrimary: '#1A1A2E',
  lightTextSecondary: '#4A4A6A',
  lightTextMuted: '#9090B0',

  // Status
  success: '#4ECDC4',
  warning: '#FFD93D',
  error: '#FF6B6B',
  info: '#74B9FF',

  // Note card accent colors
  noteColors: [
    '#7C6FF7', // purple
    '#F7A06F', // orange
    '#6FECF7', // cyan
    '#FF6B9D', // pink
    '#4ECDC4', // teal
    '#FFD93D', // yellow
    '#A8E6CF', // mint
    '#FF8B94', // coral
  ],

  // Gradients
  gradientPrimary: ['#7C6FF7', '#5A4FD4'],
  gradientSecondary: ['#F7A06F', '#F74F6F'],
  gradientAccent: ['#6FECF7', '#4ECDC4'],
  gradientDark: ['#1A1A2E', '#0F0F1A'],
  gradientCard: ['#1E1E35', '#16213E'],

  // Transparent
  transparent: 'transparent',
  white: '#FFFFFF',
  black: '#000000',
};

// ─── Theme Tokens ─────────────────────────────────────────────────────────────
export const getThemeColors = (isDark) => ({
  bg: isDark ? COLORS.darkBg : COLORS.lightBg,
  surface: isDark ? COLORS.darkSurface : COLORS.lightSurface,
  card: isDark ? COLORS.darkCard : COLORS.lightCard,
  border: isDark ? COLORS.darkBorder : COLORS.lightBorder,
  overlay: isDark ? COLORS.darkOverlay : COLORS.lightOverlay,
  textPrimary: isDark ? COLORS.darkTextPrimary : COLORS.lightTextPrimary,
  textSecondary: isDark ? COLORS.darkTextSecondary : COLORS.lightTextSecondary,
  textMuted: isDark ? COLORS.darkTextMuted : COLORS.lightTextMuted,
  primary: COLORS.primary,
  primaryLight: COLORS.primaryLight,
  primaryDark: COLORS.primaryDark,
  secondary: COLORS.secondary,
  accent: COLORS.accent,
  success: COLORS.success,
  warning: COLORS.warning,
  error: COLORS.error,
  info: COLORS.info,
  noteColors: COLORS.noteColors,
  gradientPrimary: COLORS.gradientPrimary,
  gradientCard: isDark ? COLORS.gradientCard : ['#FFFFFF', '#F0F0FF'],
  gradientBg: isDark ? COLORS.gradientDark : ['#F5F5FF', '#EEEEFF'],
  white: COLORS.white,
  black: COLORS.black,
  transparent: COLORS.transparent,
});
