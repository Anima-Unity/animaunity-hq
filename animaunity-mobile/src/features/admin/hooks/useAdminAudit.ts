import { useEffect, useState, useCallback, useRef } from 'react';
import { Platform } from 'react-native';

export interface AuditLog {
  id: string;
  userId: string | null;
  action: string;
  entityType: string | null;
  entityId: string | null;
  details: string | null;
  ipAddress: string;
  userAgent: string | null;
  createdAt: number[];
}

export const useAdminAudit = () => {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const wsRef = useRef<WebSocket | null>(null); // Menyimpan referensi socket aktif

  const getWebSocketUrl = (): string => {
    const port = '8080';
    const path = '/ws/admin/audit';
    
    if (__DEV__) {
      return Platform.OS === 'android' 
        ? `ws://192.168.1.230:${port}${path}`
        : `ws://localhost:${port}${path}`;
    }
    return `wss://api.animaunity.com${path}`;
  };

  const connectWebSocket = useCallback(() => {
    // Jika sudah ada koneksi berjalan, jangan buat koneksi kembar baru
    if (wsRef.current && (wsRef.current.readyState === WebSocket.OPEN || wsRef.current.readyState === WebSocket.CONNECTING)) {
      return;
    }

    const wsUrl = getWebSocketUrl();
    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onopen = () => {
      console.log('Admin Audit WebSocket Connected');
      setIsConnected(true);
      setError(null);
    };

    ws.onmessage = (event) => {
      try {
        const newLog: AuditLog = JSON.parse(event.data);
        
        setLogs((prevLogs) => {
          // Enterprise Best Practice: Filter pencegahan duplikasi data murni berdasarkan ID unik
          const isDuplicate = prevLogs.some((log) => log.id === newLog.id);
          if (isDuplicate) return prevLogs;
          
          return [newLog, ...prevLogs];
        });
      } catch (err) {
        console.error('Failed to parse incoming audit log message:', err);
      }
    };

    ws.onerror = (e) => {
      console.error('WebSocket Error:', e);
      setError('Koneksi ke server audit terganggu.');
    };

    ws.onclose = () => {
      console.log('Admin Audit WebSocket Disconnected');
      setIsConnected(false);
    };
  }, []);

  useEffect(() => {
    connectWebSocket();

    // Jalankan pengecekan detak jantung (heartbeat) reconnect secara berkala
    const timer = setInterval(() => {
      if (!wsRef.current || wsRef.current.readyState === WebSocket.CLOSED) {
        connectWebSocket();
      }
    }, 5000);

    // CLEANUP SECARA AGRESIF: Jika user keluar dari dashboard admin, bunuh websocket & interval segera
    return () => {
      clearInterval(timer);
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, [connectWebSocket]);

  return { logs, isConnected, error };
};
