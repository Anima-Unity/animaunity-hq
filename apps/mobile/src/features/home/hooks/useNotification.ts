import { useState, useRef } from 'react';
import { Animated } from 'react-native';
import { useRouter, Href } from 'expo-router'; // ✅ Href ditambahkan di sini bersama useRouter
import { PALETTE } from '@/constants/Colors';

export const DUMMY_NOTIFICATIONS = [
  {
    id: '1',
    icon: 'alert-circle' as const,
    iconColor: PALETTE.coral,
    title: 'New Incident Nearby',
    body: 'A cat is trapped in Bekasi Barat, 2.4km from your location.',
    time: '2m ago',
    unread: true,
  },
  {
    id: '2',
    icon: 'checkmark-circle' as const,
    iconColor: PALETTE.green,
    title: 'Report #INC-9901 Resolved',
    body: 'Volunteers successfully rescued the animal. Thank you for your help!',
    time: '1h ago',
    unread: true,
  },
  {
    id: '3',
    icon: 'heart' as const,
    iconColor: PALETTE.purple,
    title: 'Donation Confirmed',
    body: 'Your Rp50,000 donation to PAW FUND has been received.',
    time: '3h ago',
    unread: false,
  },
  {
    id: '4',
    icon: 'chatbubble' as const,
    iconColor: PALETTE.teal,
    title: 'New Reply in Community',
    body: 'Someone replied to your post in the Community Forum.',
    time: '5h ago',
    unread: false,
  },
];

export function useNotification() {
  const router = useRouter();
  const [notifVisible, setNotifVisible] = useState(false);
  const notifAnim = useRef(new Animated.Value(0)).current;

  const unreadCount = DUMMY_NOTIFICATIONS.filter((n) => n.unread).length;

  const openNotif = () => {
    setNotifVisible(true);
    Animated.timing(notifAnim, {
      toValue: 1,
      duration: 160,
      useNativeDriver: true,
    }).start();
  };

  // Ditambahkan proteksi tipe data (Type Guard) di dalam callback animasi
  const closeNotif = (cb?: () => void) => {
    Animated.timing(notifAnim, {
      toValue: 0,
      duration: 120,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) {
        setNotifVisible(false);
        // Memastikan cb benar-benar fungsi sebelum dieksekusi, mencegah error [Object]
        if (cb && typeof cb === 'function') {
          cb();
        }
      }
    });
  };

  // Dibungkus dengan arrow function kosong agar aman saat dipanggil bergantian di UI
  const toggleNotif = () => {
    if (notifVisible) {
      closeNotif();
    } else {
      openNotif();
    }
  };

  const handleViewAll = () => {
    closeNotif(() => router.push('/notifications' as Href)); // ✅ Ditambahkan as Href
  };

  return {
    notifVisible,
    notifAnim,
    unreadCount,
    toggleNotif,
    closeNotif,
    handleViewAll,
    notifications: DUMMY_NOTIFICATIONS,
  };
}
