/**
 * ANIMA UNITY - THEME CONFIGURATION
 * Mengatur konsistensi layout, border, dan bayangan.
 */

export const THEME = {
  // Aturan Brutalisme: Garis tebal dan sudut tegas
  border: {
    width: 3,            // Ketebalan outline hitam
    radius: 24,          // Radius kartu utama
    pillRadius: 99,      // Radius untuk tombol/badge lonjong
    smallRadius: 12,     // Radius untuk elemen kecil (ikon/tag)
  },

  // Aturan Bayangan: Hard Shadow
  shadow: {
    offset: 6,           // Sejauh mana bayangan "bergeser" (top/left)
    opacity: 1,          // Bayangan brutal harus solid
  },

  // Aturan Spasi (Padding & Margin)
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 20,
    xl: 32,
  },

  // Animasi Standar
  animation: {
    spring: {
      tension: 100,
      friction: 12,
    },
  },
  
  font: {
    bold: 'SpaceGrotesk-Bold',
    mono: 'SpaceMono-Regular',
    monoBold: 'SpaceMono-Bold',
    
    // Tambahkan alias ini di bawahnya (Jangan ubah nilai default di atas):
    regular: 'SpaceGrotesk-Bold', // Jika komponen lama butuh sans standar, atau arahkan ke undefined jika ingin menggunakan font bawaan sistem
    monoRegular: 'SpaceMono-Regular', // Dipetakan langsung ke SpaceMono-Regular asli Anda
  },

};

export type ThemeType = typeof THEME;
