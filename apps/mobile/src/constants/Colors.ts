import { Platform } from 'react-native';

/**
 * ANIMA UNITY - NEO-BRUTALIST COLOR PALETTE
 * Centralized source of truth untuk konsistensi warna.
 */
const BASE_PALETTE = {
  paper: '#FFF8F0',     // Warm Paper White
  ink: '#1A1A2E',       // Deep Navy/Black
  gray: '#9CA3AF',      // Muted Gray
  white: '#FFFFFF',
  
  // Brand Colors (Folk-Art style)
  yellow: '#FFD166',    // Home / Dashboard
  coral: '#EF476F',     // Emergency / Logs
  green: '#06D6A0',     // Pets / Success
  teal: '#118AB2',      // Radar / Analytics
  purple: '#9D4EDD',    // Profile / Level
};

// Gabungkan nilai default asli dengan properti alias untuk backward compatibility komponen lama
export const PALETTE = {
  ...BASE_PALETTE,
  card: '#FFFFFF',          // Mengambil otomatis warna kustom default kustom Anda (PALETTE.white)
  red: BASE_PALETTE.coral,  // Mengarahkan panggilan .red ke warna koral brutalist '#EF476F'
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
  },
  // Dark mode diset high-contrast untuk jaga-jaga
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: '#FFFFFF',
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: '#FFFFFF',
    
    card: '#1A1A2E',
    border: '#FFFFFF',
    primary: PALETTE.yellow,
    secondary: PALETTE.teal,
    accent: PALETTE.coral,
    success: PALETTE.green,
    info: PALETTE.purple,
  },
};

/**
 * FONT CONFIGURATION
 * Neo-Brutalist sangat bergantung pada tipografi yang tegas.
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
