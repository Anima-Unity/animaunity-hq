// apps/mobile/src/store/useAlertStore.ts
import { create } from 'zustand';

interface AlertButton {
  text: string;
  style?: 'default' | 'cancel' | 'destructive';
  onPress?: () => void;
}

interface AlertState {
  visible: boolean;
  type: 'SUCCESS' | 'ERROR' | 'SYSTEM';
  title: string;
  message: string;
  buttons: AlertButton[];
  showAlert: (config: {
    type?: 'SUCCESS' | 'ERROR' | 'SYSTEM';
    title: string;
    message: string;
    buttons?: AlertButton[];
  }) => void;
  hideAlert: () => void;
}

export const useAlertStore = create<AlertState>((set) => ({
  visible: false,
  type: 'SYSTEM',
  title: '',
  message: '',
  buttons: [],
  showAlert: (config) => set({
    visible: true,
    type: config.type || 'SYSTEM',
    title: config.title,
    message: config.message,
    buttons: config.buttons || []
  }),
  hideAlert: () => set({ visible: false, buttons: [] }),
}));
