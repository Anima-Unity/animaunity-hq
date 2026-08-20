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

  // ✅ Mark as Read Single Notification
  markAsRead: async (id: string) => {
    const target = get().notifications.find(n => n.id === id);
    if (!target || !target.unread) return;

    // 1. Optimistic Update: Ubah UI secara instan
    set((state) => ({
      notifications: state.notifications.map(n => n.id === id ? { ...n, unread: false } : n)
    }));

    // 2. Sync ke Backend Spring Boot Database (PATCH)
    try {
      console.log(`[NotificationStore] Sending PATCH /notifications/${id}/read`);
      const response = await api.patch(`/notifications/${id}/read`);
      console.log(`[NotificationStore] Success mark as read (${id}):`, response.data);
    } catch (error: any) {
      console.error(`[NotificationStore] FAILED mark as read (${id}):`, {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message,
      });

      // Rollback jika server gagal merespons
      set((state) => ({
        notifications: state.notifications.map(n => n.id === id ? { ...n, unread: true } : n)
      }));
    }
  },

  // ✅ Mark All Notifications as Read
  markAllAsRead: async () => {
    const previousNotifications = get().notifications;

    // 1. Optimistic Update: Ubah semua item di UI secara instan
    set((state) => ({
      notifications: state.notifications.map(n => ({ ...n, unread: false }))
    }));

    // 2. Sync ke Backend Spring Boot Database (PATCH)
    try {
      console.log('[NotificationStore] Sending PATCH /notifications/read-all');
      const response = await api.patch('/notifications/read-all');
      console.log('[NotificationStore] Success mark all as read:', response.data);
    } catch (error: any) {
      console.error('[NotificationStore] FAILED mark all as read:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message,
      });

      // Rollback jika server gagal merespons
      set({ notifications: previousNotifications });
    }
  },

  getUnreadCount: () => get().notifications.filter(n => n.unread).length,
}));
