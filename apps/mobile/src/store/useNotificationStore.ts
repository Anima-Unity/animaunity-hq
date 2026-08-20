import { create } from 'zustand';
import { Ionicons } from '@expo/vector-icons';

export type NotifThemeKey = 'accent' | 'success' | 'info' | 'secondary' | 'warning';

export interface NotifItem {
  id: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  themeKey: NotifThemeKey;
  title: string;
  body: string;
  time: string; 
  rawDate: string; 
  unread: boolean;
  postId?: string; // ✅ FIX: Didaftarkan sebagai opsional agar data lama tidak error
}

interface NotificationState {
  notifications: NotifItem[];
  setNotifications: (notifs: NotifItem[]) => void;
  addNotification: (notif: NotifItem) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  getUnreadCount: () => number;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [],
  setNotifications: (notifs) => set({ notifications: notifs }),
  addNotification: (notif) => set((state) => {
    if (state.notifications.some(n => n.id === notif.id)) {
      return state;
    }
    return {
      notifications: [notif, ...state.notifications] 
    };
  }),
  markAsRead: (id) => set((state) => ({
    notifications: state.notifications.map(n => n.id === id ? { ...n, unread: false } : n)
  })),
  markAllAsRead: () => set((state) => ({
    notifications: state.notifications.map(n => ({ ...n, unread: false }))
  })),
  getUnreadCount: () => get().notifications.filter(n => n.unread).length,
}));
