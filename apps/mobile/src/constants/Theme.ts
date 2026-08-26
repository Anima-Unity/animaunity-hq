// constants/Theme.ts
import { Colors } from './Colors';

export const THEME = {
  /**
   * 🧼 MODERN & CLEAN BORDER SYSTEM
   * Ketebalan garis dikunci di 1px (hairline) agar elegan.
   * Sudut melengkung halus (Soft Rounded) memberikan kesan ramah dan premium.
   *
   * Skala radius dikunci ke 3 nilai — semua kartu/komponen baru harus memilih
   * salah satu dari ini, bukan angka bebas (16/18/20 campur seperti sebelumnya):
   *   radius       → kartu utama (Dashboard, Profile, Pet Detail, dll)
   *   smallRadius  → elemen mikro (chip, avatar kecil, thumbnail, tombol form)
   *   pillRadius   → badge/tombol kapsul penuh
   */
  border: {
    width: 1,         // Tipis & clean, menggantikan style tebal brutalist
    radius: 20,       // Sudut kartu utama (Dashboard, Profile, dll)
    pillRadius: 99,   // Untuk tombol kapsul & badge status bulat penuh
    smallRadius: 12,  // Elemen mikro / tag / thumbnail hewan
    microWidth: 0,
  },

  /**
   * 🌬️ AMBIENT SOFT SHADOW SYSTEM
   * Menyediakan 'offset' dan 'amount' berupa angka mentah untuk backward compatibility 
   * agar komponen lama tidak crash, serta 'iosOffset' untuk render bayangan halus premium iOS.
   */
  shadow: {
    offset: 4,                          // MASTER FALLBACK: Mencegah error NaN di ProfileHeader dkk
    amount: 4,                          // Angka mentah (fallback aman jika ada komponen lama yang manggil)
    iosOffset: { width: 0, height: 4 }, // Spesifik objek untuk properti shadowOffset iOS
    radius: 12,                        // Blur radius yang lembut
    opacity: 0.06,                     // Transparansi tinggi agar bayangan terlihat samar & natural
    lightColor: '#1A4D33',             // Bayangan Forest Green tipis di mode terang
    darkColor: '#000000',              // Bayangan hitam natural di mode gelap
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
   * 📦 MODERN LAYOUT CONTAINER
   * Menggantikan struktur bento grid kaku dengan susunan kontainer yang lebih mengalir (fluid).
   */
  container: {
    gap: 12,
    padding: 16,
    paddingLarge: 20,
  },

  /**
   * 📋 TYPOGRAPHY HIERARCHY
   * Menjaga keseimbangan antara SpaceGrotesk yang ikonik untuk tajuk utama (headers),
   * dan varian medium-nya untuk body text / label yang butuh sedikit penekanan
   * tanpa seberat bold — dipakai luas di kartu hewan, form, dan detail screen.
   */
  font: {
    bold: 'SpaceGrotesk-Bold',
    medium: 'SpaceGrotesk-Medium',      // Ditambahkan — sebelumnya direferensikan di banyak komponen tapi tidak terdefinisi
    regular: 'sans-serif',              // Lebih nyaman di mata untuk membaca catatan medis / deskripsi hewan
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
