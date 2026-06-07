/**
 * ANIMA UNITY - THEME CONFIGURATION
 * Mengatur konsistensi layout, border, bayangan, spasi, animasi, dan tipografi.
 */

export const THEME = {
  /**
   * MODERN BRUTALISM BORDER
   * Garis dijinakkan ke 2px agar clean & presisi,
   * sudut tetap tegas sesuai karakter Anima Unity.
   */
  border: {
    width: 2,         // Diperhalus dari 3px — merata di semua komponen
    radius: 24,       // Radius kartu utama
    pillRadius: 99,   // Tombol / badge lonjong
    smallRadius: 12,  // Elemen kecil (ikon / tag)
    microWidth: 0,    // Elemen mikro (badge/icon) — border dihilangkan agar tidak kaku
  },

  /**
   * MODERN SHADOW — Hard Shadow khas Anima Unity
   * Offset dirapatkan ke 4px agar sejajar grid & tidak jadul.
   */
  shadow: {
    offset: 4,        // Diperhalus dari 6px
    opacity: 1,       // Tetap solid — ciri khas Anima Unity
  },

  /**
   * SPACING — 4pt grid system
   */
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 20,
    xl: 32,
  },

  /**
   * ANIMATION — Snappy & modern
   */
  animation: {
    spring: {
      tension: 140,   // Lebih responsif dari 100
      friction: 14,   // Sedikit lebih smooth dari 12
    },
  },

  /**
   * FONT — SpaceGrotesk & SpaceMono
   * Neo-Brutalist sangat bergantung pada tipografi yang tegas.
   */
  font: {
    bold: 'SpaceGrotesk-Bold',
    regular: 'SpaceGrotesk-Bold',     // Alias — dipakai untuk body tegas
    mono: 'SpaceMono-Regular',
    monoBold: 'SpaceMono-Bold',
    monoRegular: 'SpaceMono-Regular', // Alias eksplisit untuk keterbacaan kode
  },
};

export type ThemeType = typeof THEME;