// src/store/useNotificationStore.ts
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
  deleteNotification: (id: string) => Promise<void>; // ✅ Tambahan baru
  getUnreadCount: () => number;
}

// Helper untuk mengurutkan notifikasi
const sortNotifications = (notifs: NotifItem[]) => {
  return [...notifs].sort((a, b) => {
    if (a.unread === b.unread) {
      return new Date(b.rawDate).getTime() - new Date(a.rawDate).getTime();
    }
    return a.unread ? -1 : 1;
  });
};

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [],

  setNotifications: (notifs) => set({ 
    notifications: sortNotifications(notifs) 
  }),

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

    set((state) => ({
      notifications: sortNotifications(
        state.notifications.map(n => n.id === id ? { ...n, unread: false } : n)
      )
    }));

    try {
      console.log(`[NotificationStore] Sending PATCH /notifications/${id}/read`);
      await api.patch(`/notifications/${id}/read`);
    } catch (error: any) {
      console.error(`[NotificationStore] FAILED mark as read (${id}):`, error.message);
      set((state) => ({
        notifications: sortNotifications(
          state.notifications.map(n => n.id === id ? { ...n, unread: true } : n)
        )
      }));
    }
  },

  markAllAsRead: async () => {
    const previousNotifications = get().notifications;

    set((state) => ({
      notifications: sortNotifications(
        state.notifications.map(n => ({ ...n, unread: false }))
      )
    }));

    try {
      console.log('[NotificationStore] Sending PATCH /notifications/read-all');
      await api.patch('/notifications/read-all');
    } catch (error: any) {
      console.error('[NotificationStore] FAILED mark all as read:', error.message);
      set({ notifications: previousNotifications });
    }
  },

  // ✅ Fungsi baru untuk menghapus notifikasi
  deleteNotification: async (id: string) => {
    const previousNotifications = get().notifications;

    // Optimistic Delete: Hapus dari UI secara instan
    set((state) => ({
      notifications: state.notifications.filter(n => n.id !== id)
    }));

    try {
      console.log(`[NotificationStore] Sending DELETE /notifications/${id}`);
      await api.delete(`/notifications/${id}`);
    } catch (error: any) {
      console.error(`[NotificationStore] FAILED to delete (${id}):`, error.message);
      // Rollback jika gagal dihapus di server
      set({ notifications: previousNotifications });
    }
  },

  getUnreadCount: () => get().notifications.filter(n => n.unread).length,
}));
