// constants/Theme.ts
import { Colors } from './Colors';

export const THEME = {
  /** Ukuran kontrol, mengikuti portal (h-11 / h-10 / h-9) */
  control: { field: 44, button: 40, buttonSm: 36, iconTile: 40 },
  pressScale: 0.98,

  /** Shadow tombol primer (shadow-md shadow-emerald-950/15) */
  shadowButton: { color: '#022C22', opacity: 0.15, offsetY: 4, radius: 8, elevation: 4 },

  /** Skala tipografi portal. Gabungkan dengan THEME.font.bold / .regular */
  type: {
    eyebrow: { fontSize: 11, letterSpacing: 0.6, textTransform: 'uppercase' as const },
    title: { fontSize: 24, lineHeight: 30, letterSpacing: -0.6 },
    stat: { fontSize: 20, lineHeight: 24 },
    body: { fontSize: 14, lineHeight: 22 },
    caption: { fontSize: 12, lineHeight: 18 },
    label: { fontSize: 11, lineHeight: 14 },
  },

  /**
   * 🧼 STRUCTURED & SOLID BORDER SYSTEM
   * Radius yang lebih kotak (12px) memberikan kesan rapi dan tertata 
   * layaknya aplikasi produktivitas / e-commerce modern.
   */
  border: {
    width: 1,         
    radius: 16,       // kartu & surface (rounded-2xl di portal)
    pillRadius: 99,   // Tetap ada untuk elemen khusus (seperti indikator status)
    smallRadius: 12,   // tombol & input (rounded-xl di portal)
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
    opacity: 0.05,
    lightColor: '#022C22',            // emerald-950, tint seperti portal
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
