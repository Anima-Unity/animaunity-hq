// constants/Colors.ts
import { Platform } from 'react-native';

const BASE_PALETTE = {
  // Core Brand Colors (The Natural Harmony - Solid Corporate)
  emerald: '#059669',     // Primary Identity (Hijau Zamrud Solid)
  emeraldDark: '#047857', // Aksen gelap untuk efek tekan/hover
  sand: '#D97706',        // Secondary (Cokelat Keemasan/Earthy)
  red: '#DC2626',         // Error / Urgent (Merah Solid)
  blue: '#2563EB',        // Info (Biru Profesional)

  // Solid Background & Surface System (Clean & Structured)
  canvas: '#F4F7F6',      // Abu-abu dengan hint hijau sangat tipis (Background Utama)
  surfaceSoft: '#EBF1F0', // Background sekunder untuk pemisah antar seksi
  white: '#FFFFFF',       // Putih murni untuk Card utama
  surfaceMuted: '#DEE7E5',

  // Semantic UI Colors
  success: '#059669',     // Menggunakan Emerald sebagai indikator sukses
  warning: '#D97706',     // Sand/Gold
  error: '#DC2626',       
  info: '#2563EB',        

  // Text Color Hierarchy (High Contrast)
  textPrimary: '#111827',   // Hitam pekat (Slate 900) - Sangat terbaca
  textSecondary: '#4B5563', // Abu-abu gelap (Slate 600) - Untuk deskripsi
  textTertiary: '#9CA3AF',
  textDisabled: '#D1D5DB',

  // Mascot Expression Extra
  mascotEye: '#111827',
  mascotBlush: '#FCA5A5',

  // Gender identity accents
  genderMale: '#3B82F6',
  genderFemale: '#EC4899',

  // Scrim untuk overlay di atas foto (Lebih netral/gelap)
  overlayScrim: 'rgba(17, 24, 39, 0.45)',
  overlayScrimStrong: 'rgba(17, 24, 39, 0.70)',
  overlayScrimSoft: 'rgba(17, 24, 39, 0.20)',
};

export const PALETTE = {
  ...BASE_PALETTE,
  card: BASE_PALETTE.white,
  borderDefault: '#E5E7EB', // Border abu-abu netral untuk struktur card yang rapi
  borderStrong: '#D1D5DB',
  borderSubtle: '#F3F4F6',

  ink: BASE_PALETTE.textPrimary,
  gray: BASE_PALETTE.textTertiary,
  coral: BASE_PALETTE.error,
  green: BASE_PALETTE.success,
  yellow: BASE_PALETTE.warning,
  teal: BASE_PALETTE.info,
};

export const Colors = {
  light: {
    text: PALETTE.textPrimary,
    background: PALETTE.canvas,
    tint: PALETTE.emerald,
    icon: PALETTE.textSecondary,
    tabIconDefault: PALETTE.textTertiary,
    tabIconSelected: PALETTE.emerald,
    card: PALETTE.white,
    border: PALETTE.borderDefault,

    primary: PALETTE.emerald,
    secondary: PALETTE.sand,
    accent: PALETTE.sand,
    success: PALETTE.success,
    warning: PALETTE.warning,
    error: PALETTE.error,
    info: PALETTE.info,

    genderMale: PALETTE.genderMale,
    genderFemale: PALETTE.genderFemale,
    overlayScrim: PALETTE.overlayScrim,
    overlayScrimStrong: PALETTE.overlayScrimStrong,
    overlayScrimSoft: PALETTE.overlayScrimSoft,

    textSecondary: PALETTE.textSecondary,
    textAccent: PALETTE.emerald,

    // Subtle Backgrounds -> Menggunakan Solid Hex yang sangat terang (Corporate/Clean)
    subtleBgPrimary: '#ECFDF5',   // Hijau Emerald super terang
    subtleBgSuccess: '#ECFDF5',
    subtleBgWarning: '#FFFBEB',   // Kuning/Sand super terang
    subtleBgAccent: '#FEF2F2',    // Merah super terang (Urgent Incidents)
    subtleBgSuccessAlt: '#ECFDF5',
    subtleBgInfo: '#EFF6FF',      // Biru super terang
    subtleBgSecondary: '#FFFBEB', 

    // Subtle Text -> Warna gelap solid yang senada untuk kontras di atas Subtle Bg
    subtleTextPrimary: '#065F46', // Emerald gelap
    subtleTextSecondary: '#92400E', // Cokelat/Sand gelap
    subtleTextAccent: '#991B1B',  // Merah gelap
    subtleTextSuccess: '#065F46',
    subtleTextInfo: '#1E40AF',

    metaChipBg: PALETTE.white,
    metaChipBorder: PALETTE.borderDefault,
    divider: PALETTE.borderDefault,
  },
  dark: {
    text: '#F9FAFB',
    background: '#0F172A', // Slate 900 - Mode gelap yang profesional, bukan hitam murni
    tint: PALETTE.emerald,
    icon: '#9CA3AF',
    tabIconDefault: '#64748B',
    tabIconSelected: PALETTE.emerald,
    card: '#1E293B', // Slate 800 untuk card
    border: '#334155',

    primary: PALETTE.emerald,
    secondary: PALETTE.sand,
    accent: PALETTE.sand,
    success: PALETTE.success,
    warning: PALETTE.warning,
    error: PALETTE.error,
    info: PALETTE.info,

    genderMale: '#60A5FA',
    genderFemale: '#F472B6',
    overlayScrim: PALETTE.overlayScrim,
    overlayScrimStrong: PALETTE.overlayScrimStrong,
    overlayScrimSoft: PALETTE.overlayScrimSoft,

    textSecondary: '#CBD5E1',
    textAccent: '#34D399', // Hijau terang untuk mode gelap

    // Warna solid untuk komponen subtle di mode gelap
    subtleBgPrimary: '#064E3B',
    subtleBgSuccess: '#064E3B',
    subtleBgWarning: '#78350F',
    subtleBgAccent: '#7F1D1D',
    subtleBgInfo: '#1E3A8A',
    subtleBgSecondary: '#78350F',

    subtleTextPrimary: '#6EE7B7',
    subtleTextSecondary: '#FCD34D',
    subtleTextAccent: '#FCA5A5',
    subtleTextSuccess: '#6EE7B7',
    subtleTextInfo: '#93C5FD',

    metaChipBg: '#1E293B',
    metaChipBorder: '#334155',
    divider: '#1E293B',
  }
};

export const Fonts = Platform.select({
  ios: { sans: 'System', mono: 'Courier New', rounded: 'System' },
  android: { sans: 'sans-serif-medium', mono: 'monospace', rounded: 'sans-serif-condensed' },
  default: { sans: 'normal', mono: 'monospace', rounded: 'normal' },
});
