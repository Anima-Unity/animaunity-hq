const BASE_PALETTE = {
  paper: '#FFF8F0',     
  ink: '#1A1A2E',       
  gray: '#9CA3AF',      
  white: '#FFFFFF',
  
  yellow: '#FFD166',    
  coral: '#EF476F',     
  green: '#06D6A0',     
  teal: '#118AB2',      
  purple: '#9D4EDD',    
};

export const PALETTE = {
  ...BASE_PALETTE,
  card: '#FFFFFF',          
  red: BASE_PALETTE.coral,  
};

export const Colors = {
  light: {
    text: PALETTE.ink,
    background: PALETTE.paper,
    tint: PALETTE.ink,
    icon: PALETTE.gray,
    tabIconDefault: PALETTE.gray,
    tabIconSelected: PALETTE.ink,
    
    card: PALETTE.white,
    border: PALETTE.ink,
    primary: PALETTE.yellow,
    secondary: PALETTE.teal,
    accent: PALETTE.coral,
    success: PALETTE.green,
    info: PALETTE.purple,

    // Token Baru untuk Modernisasi Elemen Mikro (Light Mode)
    subtleBgSuccess: 'rgba(6, 214, 160, 0.15)',
    subtleBgInfo: 'rgba(157, 78, 221, 0.15)',
    subtleBgPrimary: 'rgba(255, 209, 102, 0.2)',
    subtleBgSecondary: 'rgba(17, 138, 178, 0.15)',
    subtleBgAccent: 'rgba(239, 71, 111, 0.15)',
    subtleTextSuccess: '#049670', // Warna teks yang digelapkan agar kontras lolos standard WCAG accessibility
    subtleTextInfo: '#7B2CBF',
    subtleTextPrimary: '#B58612',
    subtleTextSecondary: '#0E7490',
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
    primary: PALETTE.yellow,
    secondary: PALETTE.teal,
    accent: PALETTE.coral,
    success: PALETTE.green,
    info: PALETTE.purple,

    // Token Baru untuk Modernisasi Elemen Mikro (Dark Mode adaptif tinggi)
    subtleBgSuccess: 'rgba(6, 214, 160, 0.25)',
    subtleBgInfo: 'rgba(157, 78, 221, 0.25)',
    subtleBgPrimary: 'rgba(255, 209, 102, 0.25)',
    subtleBgSecondary: 'rgba(17, 138, 178, 0.25)',
    subtleBgAccent: 'rgba(239, 71, 111, 0.25)',
    subtleTextSuccess: '#06D6A0', // Di dark mode teks memakai warna neon asli agar menyala bersih
    subtleTextInfo: '#D946EF',
    subtleTextPrimary: '#FFD166',
    subtleTextSecondary: '#38BDF8',
  },
};
