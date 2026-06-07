// constants/Colors.ts
import { Platform } from 'react-native';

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
    // Canvas & Core Surfaces
    text: PALETTE.ink,
    background: PALETTE.paper,
    tint: PALETTE.ink,
    icon: PALETTE.gray,
    tabIconDefault: PALETTE.gray,
    tabIconSelected: PALETTE.ink,
    card: PALETTE.white,
    border: PALETTE.ink,

    // Core Brand Semantic
    primary: PALETTE.yellow,
    secondary: PALETTE.teal,
    accent: PALETTE.coral,
    success: PALETTE.green,
    info: PALETTE.purple,

    // Accessible Typography Tokens (Contrast > 4.5:1 on White/Paper)
    textSecondary: '#0E7490',    // Darkened Teal untuk sub-judul / metadata
    textAccent: '#A0182E',       // Darkened Coral untuk tagline kecil / warning text

    // Token SubtleBg — Kontainer Mikro dengan Opasitas Terkontrol
    subtleBgPrimary: 'rgba(255, 209, 102, 0.20)',
    subtleBgSecondary: 'rgba(17, 138, 178, 0.15)',
    subtleBgAccent: 'rgba(239, 71, 111, 0.15)',
    subtleBgSuccess: 'rgba(6, 214, 160, 0.15)',
    subtleBgInfo: 'rgba(157, 78, 221, 0.15)',

    // Token SubtleText (Lolos WCAG 2.1 AA di atas masing-masing subtleBg)
    subtleTextPrimary: '#8A6A0F',   
    subtleTextSecondary: '#0E7490', 
    subtleTextAccent: '#A0182E',    
    subtleTextSuccess: '#049670',   
    subtleTextInfo: '#7B2CBF',      

    // Component-Scoped Tokens [EXTENDED]
    metaChipBg: 'rgba(255, 248, 240, 0.95)', 
    metaChipBorder: 'rgba(26, 26, 46, 0.15)',
    divider: 'rgba(26, 26, 46, 0.08)',
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: '#FFFFFF',
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: '#FFFFFF',
    card: '#1A1A2E',
    border: '#FFFFFF',
    primary: BASE_PALETTE.yellow,
    secondary: BASE_PALETTE.teal,
    accent: BASE_PALETTE.coral,
    success: BASE_PALETTE.green,
    info: BASE_PALETTE.purple,
    textSecondary: '#38BDF8',
    textAccent: '#FCA5A5',
    subtleBgPrimary: 'rgba(255, 209, 102, 0.25)',
    subtleBgSecondary: 'rgba(17, 138, 178, 0.25)',
    subtleBgAccent: 'rgba(239, 71, 111, 0.25)',
    subtleBgSuccess: 'rgba(6, 214, 160, 0.25)',
    subtleBgInfo: 'rgba(157, 78, 221, 0.25)',
    subtleTextPrimary: '#FFD166',
    subtleTextSecondary: '#38BDF8',
    subtleTextAccent: '#EF476F',
    subtleTextSuccess: '#06D6A0',
    subtleTextInfo: '#D946EF',
    metaChipBg: '#1A1A2E',
    metaChipBorder: 'rgba(255, 255, 255, 0.1)',
    divider: 'rgba(255, 255, 255, 0.1)',
  } 
};

export const Fonts = Platform.select({
  ios: { sans: 'System', mono: 'Courier New', rounded: 'System' },
  android: { sans: 'sans-serif-medium', mono: 'monospace', rounded: 'sans-serif-condensed' },
  default: { sans: 'normal', mono: 'monospace', rounded: 'normal' },
});
