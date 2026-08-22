// apps/mobile/src/store/useAlertStore.ts
import { create } from 'zustand';

interface AlertButton {
  text: string;
  style?: 'default' | 'cancel' | 'destructive';
  onPress?: () => void;
}

interface AlertState {
  visible: boolean;
  type: 'SUCCESS' | 'ERROR' | 'WARNING' | 'SYSTEM';
  title: string;
  message: string;
  buttons: AlertButton[];
  onCloseAction?: () => void; // ✅ BARU: Aksi yang dieksekusi saat alert ditutup
  showAlert: (config: {
    type?: 'SUCCESS' | 'ERROR' | 'WARNING' | 'SYSTEM';
    title: string;
    message: string;
    buttons?: AlertButton[];
    onCloseAction?: () => void; // ✅ BARU
  }) => void;
  hideAlert: () => void;
}

export const useAlertStore = create<AlertState>((set, get) => ({
  visible: false,
  type: 'SYSTEM',
  title: '',
  message: '',
  buttons: [],
  onCloseAction: undefined,
  showAlert: (config) => set({
    visible: true,
    type: config.type || 'SYSTEM',
    title: config.title,
    message: config.message,
    buttons: config.buttons || [],
    onCloseAction: config.onCloseAction,
  }),
  hideAlert: () => {
    // ✅ Ambil dan eksekusi onCloseAction sebelum modal benar-benar ditutup
    const action = get().onCloseAction;
    if (action) action(); 
    
    set({ visible: false, buttons: [], onCloseAction: undefined });
  },
}));
