'use client';

type WindowWithWebkitAudioContext = Window & {
  webkitAudioContext?: typeof AudioContext;
};

function playAppointmentChime() {
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as WindowWithWebkitAudioContext).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    // Nada dual tone: F5 (698.46 Hz) naik ke A5 (880 Hz)
    osc.frequency.setValueAtTime(698.46, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);

    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.4);
  } catch (err) {
    console.warn("[LiveSync] Audio notification error:", err);
  }
}

import { toast } from "sonner";
import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Client } from '@stomp/stompjs';
import Cookies from 'js-cookie';
import { APPOINTMENTS_KEY } from '../services/appointment.service';

function parseJwt(token: string) {
  try {
    const base64Url = token.split('.')[1];
    if (!base64Url) return null;
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(decodeURIComponent(escape(atob(base64))));
  } catch {
    return null;
  }
}

export function useAppointmentLiveSync(explicitUserId?: string) {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const token = Cookies.get('access_token');
    const payload = token ? parseJwt(token) : null;
    const targetUserId =
      explicitUserId ||
      payload?.userId ||
      payload?.id ||
      payload?.sub;

    if (!targetUserId) {
      console.warn('[LiveSync] No user ID detected for STOMP subscription.');
      return;
    }

    const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';
    // Menghapus trailing /api/v1 dan mengubah http -> ws
    const baseHost = rawApiUrl.replace(/^http/, 'ws').replace(/\/api\/v1\/?$/, '');
    const wsUrl = `${baseHost}/ws/stomp`;

    console.log(`[LiveSync] Connecting to ${wsUrl} for topic /topic/notifications/${targetUserId}`);

    const client = new Client({
      brokerURL: wsUrl,
      connectHeaders: token ? { Authorization: `Bearer ${token}` } : {},
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      debug: (str) => console.log('[STOMP-DEBUG]', str),
      onConnect: () => {
        console.log(`[LiveSync] Subscribing to /topic/notifications/${targetUserId}`);
        client.subscribe(`/topic/notifications/${targetUserId}`, (message) => {
          console.log('[LiveSync] Message received:', message.body);
          try {
            const data = JSON.parse(message.body);
            if (
              !data.type ||
              data.type === 'APPOINTMENT_CREATED' ||
              data.type === 'APPOINTMENT_STATUS_UPDATED' ||
              data.type.startsWith('APPOINTMENT_')
            ) {
              console.log("[LiveSync] Invalidating doctor appointments query cache...");
              playAppointmentChime();
              toast.info(data.message || "Janji Temu Baru Masuk!", {
                description: "Antrean janji temu pasien telah diperbarui secara otomatis.",
                duration: 5000,
              });
              queryClient.invalidateQueries({ queryKey: APPOINTMENTS_KEY });
              queryClient.refetchQueries({ queryKey: APPOINTMENTS_KEY });
            }
          } catch {
            queryClient.invalidateQueries({ queryKey: APPOINTMENTS_KEY });
            queryClient.refetchQueries({ queryKey: APPOINTMENTS_KEY });
          }
        });
      },
      onStompError: (frame) => {
        console.error('[LiveSync] STOMP error frame:', frame.headers['message'], frame.body);
      },
      onWebSocketClose: () => {
        console.log('[LiveSync] WebSocket closed.');
      },
    });

    client.activate();

    return () => {
      console.log('[LiveSync] Deactivating STOMP client...');
      client.deactivate();
    };
  }, [explicitUserId, queryClient]);
}
