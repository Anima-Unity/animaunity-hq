import { useEffect, useRef, useState } from 'react';
import { Animated } from 'react-native';
import { Client } from '@stomp/stompjs';
import 'text-encoding';
import { api } from '@/services/api/client';
import { useNotificationStore, NotifItem, NotifThemeKey } from '@/store/useNotificationStore';
import { useAuthStore } from '@/store/useAuthStore';
import { Ionicons } from '@expo/vector-icons';

const mapDtoToUI = (dto: any): NotifItem => {
  const isReadStatus = dto.isRead ?? dto.read ?? false;
  const type = (dto.type || '').toUpperCase();

  let title = 'Pemberitahuan';
  let icon: React.ComponentProps<typeof Ionicons>['name'] = 'notifications-outline';
  let themeKey: NotifThemeKey = 'info';

  if (type === 'POST_REPLY') {
    title = 'Balasan Diskusi';
    icon = 'chatbubbles-outline';
    themeKey = 'secondary';
  } else if (type === 'POST_CREATED') {
    title = 'Postingan Baru';
    icon = 'document-text-outline';
    themeKey = 'info';
  } else if (type === 'APPOINTMENT_CREATED') {
    title = 'Reservasi Janji Temu';
    icon = 'calendar-outline';
    themeKey = 'warning';
  } else if (type === 'APPOINTMENT_STATUS_UPDATED' || type === 'APPOINTMENT_CANCELLED') {
    title = 'Status Janji Temu';
    icon = type === 'APPOINTMENT_CANCELLED' ? 'close-circle-outline' : 'checkmark-circle-outline';
    themeKey = type === 'APPOINTMENT_CANCELLED' ? 'accent' : 'success';
  } else if (type === 'MEDICAL_RECORD_CREATED' || dto.medicalRecordId) {
    title = 'Rekam Medis Pasien';
    icon = 'medkit-outline';
    themeKey = 'success';
  } else if (type === 'VET_REVIEW_RECEIVED') {
    title = 'Ulasan Baru';
    icon = 'star-outline';
    themeKey = 'warning';
  } else if (type === 'LEAD_DOCTOR_ASSIGNED') {
    title = 'Penugasan Fasyankes';
    icon = 'shield-checkmark-outline';
    themeKey = 'accent';
  }

  return {
    id: dto.id,
    type,
    icon,
    themeKey,
    title,
    body: dto.message,
    time: formatTimeAgo(new Date(dto.createdAt)),
    rawDate: dto.createdAt,
    unread: !isReadStatus,
    postId: dto.postId,
    replyId: dto.replyId,
    appointmentId: dto.appointmentId,
    clinicId: dto.clinicId,
    medicalRecordId: dto.medicalRecordId,
    petId: dto.petId,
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
  };

  useEffect(() => {
    if (!user) return;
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
