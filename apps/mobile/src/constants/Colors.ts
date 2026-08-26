// constants/Colors.ts
import { Platform } from 'react-native';

const BASE_PALETTE = {
  // Core Brand Colors (Mint & Forest Green System)
  mint: '#ABE6C1',        // Primary Identity
  mintDark: '#7DD5BE',    // Hover / Active Depth
  forest: '#1A4D33',      // Contrast / Text / Strong Borders
  mintSoft: '#DDF6E7',    // Background Tint

  // Background & Surface System
  canvas: '#FAFAF8',      // Main App Background (Whiteboard feel)
  surfaceSoft: '#F2FBF6', // Section Background
  white: '#FFFFFF',       // Elevated Cards / Modals
  surfaceMuted: '#EAF5EF',// Disabled Panels

  // Semantic UI Colors (Gentle & Calm Meanings)
  success: '#2E7D5B',     // Calm Green
  warning: '#F5B74A',     // Gentle Amber
  error: '#E35D5D',       // Soft Red
  info: '#4DA3D9',        // Cool Blue

  // Text Color Hierarchy
  textPrimary: '#123B2A',  // Deep Forest (High Readability)
  textSecondary: '#3E6B57',// Description / Subtitle
  textTertiary: '#7BAA95', // Placeholder / Hint
  textDisabled: '#B7CFC3', // Inactive UI

  // Mascot Expression Extra
  mascotEye: '#0E2F22',   // Deepest green-black
  mascotBlush: '#F7C8B8',

  // Gender identity accents (dipakai lintas kartu hewan: AnimalCard, AdoptionMatchCard, RegisteredPetCard)
  genderMale: '#3B82F6',
  genderFemale: '#EC4899',

  // Scrim untuk overlay di atas foto (image cards, adoption match cards)
  overlayScrim: 'rgba(0, 0, 0, 0.45)',
  overlayScrimStrong: 'rgba(9, 9, 11, 0.55)',
  overlayScrimSoft: 'rgba(0, 0, 0, 0.28)',
};

export const PALETTE = {
  ...BASE_PALETTE,
  card: BASE_PALETTE.white,
  borderDefault: '#CFE8DA',
  borderStrong: '#1A4D33',
  borderSubtle: '#E6F3EC',

  // Alias kompatibilitas — dipakai oleh komponen lama (BrutalistInput, BrutalistModal)
  // yang mengacu ke nama token gaya "brutalist" sebelumnya. Dipetakan ke sistem
  // token saat ini agar tidak ada referensi warna yang undefined.
  ink: BASE_PALETTE.textPrimary,
  gray: BASE_PALETTE.textTertiary,
  coral: BASE_PALETTE.error,
  green: BASE_PALETTE.success,
  yellow: BASE_PALETTE.warning,
  teal: BASE_PALETTE.info,
};

export const Colors = {
  light: {
    // Canvas & Core Surfaces
    text: PALETTE.textPrimary,
    background: PALETTE.canvas,
    tint: PALETTE.forest,
    icon: PALETTE.forest,
    tabIconDefault: PALETTE.textTertiary,
    tabIconSelected: PALETTE.forest,
    card: PALETTE.white,
    border: PALETTE.borderDefault,

    // Core Brand Semantic
    primary: PALETTE.mint,
    secondary: PALETTE.mintDark,
    accent: PALETTE.forest,
    success: PALETTE.success,
    warning: PALETTE.warning,
    error: PALETTE.error,
    info: PALETTE.info,

    // Gender & overlay tokens
    genderMale: PALETTE.genderMale,
    genderFemale: PALETTE.genderFemale,
    overlayScrim: PALETTE.overlayScrim,
    overlayScrimStrong: PALETTE.overlayScrimStrong,
    overlayScrimSoft: PALETTE.overlayScrimSoft,

    // Accessible Typography Tokens (Soft Contrast)
    textSecondary: PALETTE.textSecondary,
    textAccent: PALETTE.forest,

    // Token SubtleBg — Notification & Micro Container System
    subtleBgPrimary: PALETTE.mintSoft,
    subtleBgSuccess: '#E9FFF2', // successBg
    subtleBgWarning: '#FFF6E5', // warningBg
    subtleBgAccent: '#FFE9E9',  // errorBg feel
    subtleBgSuccessAlt: '#E9FFF2',
    subtleBgInfo: '#EAF6FF',    // infoBg
    subtleBgSecondary: PALETTE.mintSoft,

    // Token SubtleText (Lolos Kontras di atas masing-masing subtleBg)
    subtleTextPrimary: PALETTE.textPrimary,
    subtleTextSecondary: PALETTE.textSecondary,
    subtleTextAccent: '#B42318',    // errorText (Soft UI policy)
    subtleTextSuccess: PALETTE.success,
    subtleTextInfo: '#1D6FA5',      // infoText

    // Component-Scoped Tokens (Soft Brutalism Depth System)
    metaChipBg: PALETTE.surfaceSoft,
    metaChipBorder: PALETTE.borderSubtle,
    divider: PALETTE.borderSubtle,
  },
  dark: {
    // Canvas & Core Surfaces (Deep Forest Theme)
    text: '#FAFAF8',
    background: '#0E2F22', // Menggunakan mascotEye base untuk kenyamanan mata
    tint: PALETTE.mint,
    icon: PALETTE.textTertiary,
    tabIconDefault: PALETTE.textSecondary,
    tabIconSelected: PALETTE.mint,
    card: '#123B2A',       // Elevasi card menggunakan Forest tingkat menengah
    border: '#1A4D33',

    // Core Brand Semantic
    primary: PALETTE.mint,
    secondary: PALETTE.mintDark,
    accent: PALETTE.mintSoft,
    success: PALETTE.success,
    warning: PALETTE.warning,
    error: PALETTE.error,
    info: PALETTE.info,

    // Gender & overlay tokens (sama di kedua mode — overlay selalu di atas foto)
    genderMale: '#60A5FA',
    genderFemale: '#F472B6',
    overlayScrim: PALETTE.overlayScrim,
    overlayScrimStrong: PALETTE.overlayScrimStrong,
    overlayScrimSoft: PALETTE.overlayScrimSoft,

    // Accessible Typography Tokens
    textSecondary: '#CFE8DA',
    textAccent: PALETTE.mint,

    // Token SubtleBg dengan Opasitas Terkontrol untuk Dark Mode
    subtleBgPrimary: 'rgba(171, 230, 193, 0.15)',
    subtleBgSuccess: 'rgba(46, 125, 91, 0.25)',
    subtleBgWarning: 'rgba(245, 183, 74, 0.15)',
    subtleBgAccent: 'rgba(227, 93, 93, 0.15)',
    subtleBgInfo: 'rgba(77, 163, 217, 0.15)',
    subtleBgSecondary: 'rgba(125, 213, 190, 0.15)',

    // Token SubtleText
    subtleTextPrimary: PALETTE.mint,
    subtleTextSecondary: '#7DD5BE',
    subtleTextAccent: '#E35D5D',
    subtleTextSuccess: '#7DD5BE',
    subtleTextInfo: '#4DA3D9',

    // Component-Scoped Tokens
    metaChipBg: '#1A4D33',
    metaChipBorder: 'rgba(171, 230, 193, 0.2)',
    divider: 'rgba(207, 232, 218, 0.1)',
  }
};

export const Fonts = Platform.select({
  ios: { sans: 'System', mono: 'Courier New', rounded: 'System' },
  android: { sans: 'sans-serif-medium', mono: 'monospace', rounded: 'sans-serif-condensed' },
  default: { sans: 'normal', mono: 'monospace', rounded: 'normal' },
});
