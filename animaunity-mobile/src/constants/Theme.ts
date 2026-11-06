// constants/Theme.ts
import { Colors } from './Colors';

export const THEME = {
  /**
   * 🧼 STRUCTURED & SOLID BORDER SYSTEM
   * Radius yang lebih kotak (12px) memberikan kesan rapi dan tertata 
   * layaknya aplikasi produktivitas / e-commerce modern.
   */
  border: {
    width: 1,         
    radius: 12,       // Berubah dari 20 menjadi 12 untuk kesan kotak yang rapi
    pillRadius: 99,   // Tetap ada untuk elemen khusus (seperti indikator status)
    smallRadius: 8,   // Untuk tombol standar, form input, dan thumbnail
    microWidth: 0,
  },

  /**
   * 🌬️ FLAT & SUBTLE SHADOW SYSTEM
   * Opasitas diturunkan drastis agar tidak terlihat 'bubbly'. 
   * Fokus pada garis tepi (border), shadow hanya pemanis mikro.
   */
  shadow: {
    offset: 2,                          
    amount: 2,                          
    iosOffset: { width: 0, height: 2 }, 
    radius: 4,                        // Blur sangat kecil
    opacity: 0.03,                    // Hampir rata dengan background
    lightColor: '#000000',            // Hitam pekat, bukan warna, agar tegas
    darkColor: '#000000',              
  },

  /**
   * 📐 SPACING — Standard 8pt Grid System
   */
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },

  /**
   * 📦 SOLID LAYOUT CONTAINER
   */
  container: {
    gap: 16,         // Jarak antar komponen diperbesar agar tidak terlihat sesak
    padding: 16,
    paddingLarge: 24,
  },

  /**
   * 📋 TYPOGRAPHY HIERARCHY
   */
  font: {
    bold: 'SpaceGrotesk-Bold',
    medium: 'SpaceGrotesk-Medium',      
    regular: 'sans-serif',              
    mono: 'SpaceMono-Regular',
    monoBold: 'SpaceMono-Bold',
    monoRegular: 'SpaceMono-Regular',
  },
};

/**
 * HOOK & CONTEXT COMPATIBLE OBJECTS
 */
export const LightTheme = {
  ...THEME,
  dark: false,
  colors: Colors.light,
};

export const DarkTheme = {
  ...THEME,
  dark: true,
  colors: Colors.dark,
};

export type ThemeType = typeof LightTheme;
