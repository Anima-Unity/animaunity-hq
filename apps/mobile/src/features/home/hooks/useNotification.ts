import { useEffect, useRef, useState } from 'react';
import { Animated } from 'react-native';
import { Client } from '@stomp/stompjs';
import 'text-encoding';
import { api } from '@/services/api/client';
import { useNotificationStore, NotifItem } from '@/store/useNotificationStore';
import { useAuthStore } from '@/store/useAuthStore';

// Helper pemetaan DTO dari Backend ke UI Frontend
const mapDtoToUI = (dto: any): NotifItem => {
  const isPost = dto.type === 'POST_REPLY';
  return {
    id: dto.id,
    icon: isPost ? 'document-text-outline' : 'chatbubbles-outline',
    themeKey: isPost ? 'info' : 'secondary',
    title: isPost ? 'Balasan Postingan' : 'Balasan Diskusi',
    body: dto.message,
    time: formatTimeAgo(new Date(dto.createdAt)),
    rawDate: dto.createdAt,
    unread: !dto.isRead,
  };
};

const formatTimeAgo = (date: Date) => {
  const diff = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  if (diff < 60) return 'Baru saja';
  if (diff < 3600) return `${Math.floor(diff / 60)} menit lalu`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} jam lalu`;
  return `${Math.floor(diff / 86400)} hari lalu`;
};

export function useNotification() {
  const { user } = useAuthStore();
  const { notifications, setNotifications, addNotification, getUnreadCount } = useNotificationStore();
  const stompClient = useRef<Client | null>(null);

  // ── UI state (dropdown notifikasi) ──
  const [notifVisible, setNotifVisible] = useState(false);
  const notifAnim = useRef(new Animated.Value(0)).current;

  const unreadCount = getUnreadCount();

  const toggleNotif = () => {
    const next = !notifVisible;
    setNotifVisible(next);
    Animated.timing(notifAnim, {
      toValue: next ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const closeNotif = () => {
    setNotifVisible(false);
    Animated.timing(notifAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const handleViewAll = () => {
    closeNotif();
    // TODO: arahkan ke halaman daftar semua notifikasi kalau route-nya sudah ada
  };

  // ── Side effects: fetch riwayat + koneksi STOMP realtime ──
  useEffect(() => {
    if (!user) return;
    // Cegah double subscribe/activate kalau koneksi sudah ada
    if (stompClient.current) return;

    api.get('/notifications').then(res => {
      setNotifications(res.data.data.map(mapDtoToUI));
    }).catch(err => console.error('Gagal memuat notifikasi', err.response?.data ?? err.message));

    const wsUrl = process.env.EXPO_PUBLIC_WS_URL || 'ws://10.0.2.2:8080/ws/stomp';
    const client = new Client({
      brokerURL: wsUrl,
      forceBinaryWSFrames: true,
      appendMissingNULLonIncoming: true,
      onConnect: () => {
        client.subscribe(`/topic/notifications/${user.id}`, (message) => {
          const newNotif = mapDtoToUI(JSON.parse(message.body));
          addNotification(newNotif);
          // Cukup badge di lonceng — nggak perlu popup alert per notifikasi masuk
        });
      },
    });

    client.activate();
    stompClient.current = client;

    return () => {
      client.deactivate();
      stompClient.current = null;
    };
  }, [user]);

  return {
    notifVisible,
    notifAnim,
    unreadCount,
    toggleNotif,
    closeNotif,
    handleViewAll,
    notifications,
  };
}