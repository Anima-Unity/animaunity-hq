import { Platform } from 'react-native';

export const THEME = {
  // MODERN BRUTALISM: Garis dijinakkan menjadi 2px agar clean, sudut tetap tegas 24px
  border: {
    width: 2,            // Diubah dari 3 agar merata di semua komponen secara presisi
    radius: 24,          
    pillRadius: 99,      
    smallRadius: 12,     
    microWidth: 0,       // Token baru: Menghilangkan border kaku pada elemen mikro (badge/icon)
  },

  // MODERN SHADOW: Jarak bayangan dirapatkan agar smooth dan tidak jadul
  shadow: {
    offset: 4,           // Diubah dari 6 agar presisi sejajar grid
    opacity: 1,          // Bayangan tetap solid ciri khas Anima Unity
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 20,
    xl: 32,
  },

  animation: {
    spring: {
      tension: 140,      // Lebih snappy & modern
      friction: 14,
    },
  },
  
  font: {
    bold: 'SpaceGrotesk-Bold',
    mono: 'SpaceMono-Regular',
    monoBold: 'SpaceMono-Bold',
    regular: 'SpaceGrotesk-Bold', 
    monoRegular: 'SpaceMono-Regular', 
  },
};

export type ThemeType = typeof THEME;
