import { create } from 'zustand';
import { Ionicons } from '@expo/vector-icons';
import { api } from '@/services/api/client';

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
  postId?: string;
}

interface NotificationState {
  notifications: NotifItem[];
  setNotifications: (notifs: NotifItem[]) => void;
  addNotification: (notif: NotifItem) => void;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  getUnreadCount: () => number;
}

// ✅ FIX: Helper untuk mengurutkan notifikasi
// Prioritas 1: unread == true di atas
// Prioritas 2: Tanggal terbaru di atas
const sortNotifications = (notifs: NotifItem[]) => {
  return [...notifs].sort((a, b) => {
    if (a.unread === b.unread) {
      // Jika status bacanya sama, urutkan berdasarkan waktu terbaru
      return new Date(b.rawDate).getTime() - new Date(a.rawDate).getTime();
    }
    // Jika status berbeda, yang unread (true) ditaruh di atas (-1)
    return a.unread ? -1 : 1;
  });
};

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [],

  // Terapkan sorting saat pertama kali data di-set dari API
  setNotifications: (notifs) => set({ 
    notifications: sortNotifications(notifs) 
  }),

  // Terapkan sorting saat ada notifikasi baru masuk dari WebSocket
  addNotification: (notif) => set((state) => {
    if (state.notifications.some(n => n.id === notif.id)) {
      return state;
    }
    return {
      notifications: sortNotifications([notif, ...state.notifications]) 
    };
  }),

  markAsRead: async (id: string) => {
    const target = get().notifications.find(n => n.id === id);
    if (!target || !target.unread) return;

    // Optimistic Update UI + Sorting ulang agar langsung turun ke bawah saat dibaca
    set((state) => ({
      notifications: sortNotifications(
        state.notifications.map(n => n.id === id ? { ...n, unread: false } : n)
      )
    }));

    try {
      console.log(`[NotificationStore] Sending PATCH /notifications/${id}/read`);
      const response = await api.patch(`/notifications/${id}/read`);
      console.log(`[NotificationStore] Success mark as read (${id}):`, response.data);
    } catch (error: any) {
      console.error(`[NotificationStore] FAILED mark as read (${id}):`, error.message);
      // Rollback jika gagal
      set((state) => ({
        notifications: sortNotifications(
          state.notifications.map(n => n.id === id ? { ...n, unread: true } : n)
        )
      }));
    }
  },

  markAllAsRead: async () => {
    const previousNotifications = get().notifications;

    // Optimistic Update UI + Sorting ulang
    set((state) => ({
      notifications: sortNotifications(
        state.notifications.map(n => ({ ...n, unread: false }))
      )
    }));

    try {
      console.log('[NotificationStore] Sending PATCH /notifications/read-all');
      const response = await api.patch('/notifications/read-all');
      console.log('[NotificationStore] Success mark all as read:', response.data);
    } catch (error: any) {
      console.error('[NotificationStore] FAILED mark all as read:', error.message);
      set({ notifications: previousNotifications });
    }
  },

  getUnreadCount: () => get().notifications.filter(n => n.unread).length,
}));
