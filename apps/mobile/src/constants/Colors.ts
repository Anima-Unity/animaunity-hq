import { Platform } from 'react-native';

/**
 * ANIMA UNITY - NEO-BRUTALIST COLOR PALETTE
 * Centralized source of truth untuk konsistensi warna.
 */
const BASE_PALETTE = {
  paper: '#FFF8F0',   // Warm Paper White
  ink: '#1A1A2E',     // Deep Navy/Black
  gray: '#9CA3AF',    // Muted Gray
  white: '#FFFFFF',

  // Brand Colors (Folk-Art style)
  yellow: '#FFD166',  // Home / Dashboard
  coral: '#EF476F',   // Emergency / Logs
  green: '#06D6A0',   // Pets / Success
  teal: '#118AB2',    // Radar / Analytics
  purple: '#9D4EDD',  // Profile / Level
};

export const PALETTE = {
  ...BASE_PALETTE,
  card: '#FFFFFF',
  red: BASE_PALETTE.coral,
};

export const Colors = {
  light: {
    text: PALETTE.ink,
    background: PALETTE.paper,
    tint: PALETTE.ink,
    icon: PALETTE.gray,
    tabIconDefault: PALETTE.gray,
    tabIconSelected: PALETTE.ink,

    // UI Elements
    card: PALETTE.white,
    border: PALETTE.ink,
    primary: PALETTE.yellow,
    secondary: PALETTE.teal,
    accent: PALETTE.coral,
    success: PALETTE.green,
    info: PALETTE.purple,

    // Token Subtle — Modernisasi Elemen Mikro (Light Mode)
    subtleBgSuccess: 'rgba(6, 214, 160, 0.15)',
    subtleBgInfo: 'rgba(157, 78, 221, 0.15)',
    subtleBgPrimary: 'rgba(255, 209, 102, 0.2)',
    subtleBgSecondary: 'rgba(17, 138, 178, 0.15)',
    subtleBgAccent: 'rgba(239, 71, 111, 0.15)',
    subtleTextSuccess: '#049670',
    subtleTextInfo: '#7B2CBF',
    subtleTextPrimary: '#B58612',
    subtleTextSecondary: '#0E7490',
  },

  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: '#FFFFFF',
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: '#FFFFFF',

    // UI Elements
    card: '#1A1A2E',
    border: '#FFFFFF',
    primary: PALETTE.yellow,
    secondary: PALETTE.teal,
    accent: PALETTE.coral,
    success: PALETTE.green,
    info: PALETTE.purple,

    // Token Subtle — Modernisasi Elemen Mikro (Dark Mode)
    subtleBgSuccess: 'rgba(6, 214, 160, 0.25)',
    subtleBgInfo: 'rgba(157, 78, 221, 0.25)',
    subtleBgPrimary: 'rgba(255, 209, 102, 0.25)',
    subtleBgSecondary: 'rgba(17, 138, 178, 0.25)',
    subtleBgAccent: 'rgba(239, 71, 111, 0.25)',
    subtleTextSuccess: '#06D6A0',
    subtleTextInfo: '#D946EF',
    subtleTextPrimary: '#FFD166',
    subtleTextSecondary: '#38BDF8',
  },
};

/**
 * FONT CONFIGURATION
 * Fallback per platform jika custom font gagal load.
 */
export const Fonts = Platform.select({
  ios: {
    sans: 'System',
    mono: 'Courier New',
    rounded: 'System',
  },
  android: {
    sans: 'sans-serif-medium',
    mono: 'monospace',
    rounded: 'sans-serif-condensed',
  },
  default: {
    sans: 'normal',
    mono: 'monospace',
    rounded: 'normal',
  },
});