// constants/Colors.ts
import { Platform } from 'react-native';

const BASE_PALETTE = {
  // Core Brand Colors (The Natural Harmony - Solid Corporate)
  emerald: '#059669',     // Primary Identity (Hijau Zamrud Solid)
  emeraldDark: '#047857', // Aksen gelap untuk efek tekan/hover
  sand: '#D97706',        // Secondary (Cokelat Keemasan/Earthy)
  red: '#DC2626',         // Error / Urgent (Merah Solid)
  blue: '#2563EB',        // Info (Biru Profesional)

  // Brand tokens: selaras dengan portal web (portal-ui.tsx)
  brandInk: '#0D3827',        // teks judul
  brandDark: '#083827',       // tombol & permukaan primer
  brandPressed: '#05291C',    // state tekan
  brandForest: '#047857',     // teks aksen
  brandAccent: '#14A068',     // fokus, ikon, loader
  brandMint: '#D1FAE5',       // border kartu (emerald-100)
  brandMintStrong: '#A7F3D0', // border outline (emerald-200)
  brandSoft: '#ECFDF5',       // tint latar (emerald-50)
  ring: '#14A068',

  // Solid Background & Surface System (Clean & Structured)
  canvas: '#F6FAF8',      // Abu-abu dengan hint hijau sangat tipis (Background Utama)
  surfaceSoft: '#EBF1F0', // Background sekunder untuk pemisah antar seksi
  white: '#FFFFFF',       // Putih murni untuk Card utama
  surfaceMuted: '#DEE7E5',

  // Semantic UI Colors
  success: '#059669',     // Menggunakan Emerald sebagai indikator sukses
  warning: '#D97706',     // Sand/Gold
  error: '#DC2626',       
  info: '#2563EB',        

  // Text Color Hierarchy (High Contrast)
  textPrimary: '#0F172A',   // Hitam pekat (Slate 900) - Sangat terbaca
  textSecondary: '#475569', // Abu-abu gelap (Slate 600) - Untuk deskripsi
  textTertiary: '#94A3B8',
  textDisabled: '#CBD5E1',

  // Mascot Expression Extra
  mascotEye: '#0F172A',
  mascotBlush: '#FCA5A5',

  // Gender identity accents
  genderMale: '#3B82F6',
  genderFemale: '#EC4899',

  // Scrim untuk overlay di atas foto (Lebih netral/gelap)
  overlayScrim: 'rgba(15, 23, 42, 0.45)',
  overlayScrimStrong: 'rgba(15, 23, 42, 0.70)',
  overlayScrimSoft: 'rgba(15, 23, 42, 0.20)',
};

export const PALETTE = {
  ...BASE_PALETTE,
  card: BASE_PALETTE.white,
  borderDefault: '#E2E8F0', // Border abu-abu netral untuk struktur card yang rapi
  borderStrong: '#CBD5E1',
  borderSubtle: '#F1F5F9',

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
    tint: PALETTE.brandAccent,
    icon: PALETTE.textSecondary,
    tabIconDefault: PALETTE.textTertiary,
    tabIconSelected: PALETTE.brandAccent,
    card: PALETTE.white,
    border: PALETTE.borderDefault,

    foreground: PALETTE.textPrimary,
    primaryForeground: '#FFFFFF',
    muted: '#F1F5F9',
    mutedForeground: '#64748B',
    destructive: PALETTE.error,
    input: '#CBD5E1',
    ring: PALETTE.ring,

    primary: PALETTE.brandDark,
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
    textAccent: PALETTE.brandForest,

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

    heading: PALETTE.brandInk,
    cardBorder: PALETTE.brandMint,
    cardBorderStrong: PALETTE.brandMintStrong,
    metaChipBg: PALETTE.white,
    metaChipBorder: PALETTE.borderDefault,
    divider: PALETTE.borderDefault,
  },
  dark: {
    text: '#F8FAFC',
    background: '#0F172A', // Slate 900 - Mode gelap yang profesional, bukan hitam murni
    tint: PALETTE.emerald,
    icon: '#94A3B8',
    tabIconDefault: '#64748B',
    tabIconSelected: PALETTE.emerald,
    card: '#1E293B', // Slate 800 untuk card
    border: '#334155',

    foreground: '#F8FAFC',
    primaryForeground: '#FFFFFF',
    muted: '#1E293B',
    mutedForeground: '#94A3B8',
    destructive: PALETTE.error,
    input: '#334155',
    ring: PALETTE.ring,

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

    heading: '#F8FAFC',
    cardBorder: '#334155',
    cardBorderStrong: '#475569',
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
