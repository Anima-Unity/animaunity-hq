import React, { forwardRef, useImperativeHandle, useRef, useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { ProcessedVetSpot } from '../types';

interface VetMapLeafletProps {
  spots: ProcessedVetSpot[];
  userLocation: { latitude: number; longitude: number };
  activeId: string;
  onMarkerClick: (spotId: string) => void;
}

export interface VetMapRef {
  flyToSpot: (lat: number, lng: number, id: string) => void;
  centerToUser: () => void;
}

function generateMapHTML(
  spots: ProcessedVetSpot[],
  userLoc: { latitude: number; longitude: number },
  initialActiveId: string
) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body, html, #map { width: 100%; height: 100%; background: #f8fafc; overflow: hidden; }
    .leaflet-control-attribution { display: none !important; }
    
    .photo-marker-icon { background: transparent; border: none; }
    .photo-pin-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
      will-change: transform;
    }
    .photo-pin-wrap.active {
      transform: scale(1.35) translateY(-8px);
      z-index: 9999 !important;
    }
    .photo-avatar-box {
      width: 44px;
      height: 44px;
      border-radius: 22px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0,0,0,0.35);
      border: 3px solid #ffffff;
      background: #059669;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .photo-avatar-box img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .photo-avatar-fallback {
      color: #ffffff;
      font-size: 18px;
      font-weight: bold;
      font-family: sans-serif;
    }
    .photo-pin-arrow {
      width: 0;
      height: 0;
      border-left: 6px solid transparent;
      border-right: 6px solid transparent;
      margin-top: -2px;
    }

    .user-beacon { position: relative; width: 24px; height: 24px; }
    .user-dot {
      width: 14px;
      height: 14px;
      background: #2563eb;
      border: 2.5px solid #ffffff;
      border-radius: 50%;
      position: absolute;
      top: 5px;
      left: 5px;
      box-shadow: 0 2px 8px rgba(37,99,235,0.7);
      z-index: 2;
    }
    .user-pulse {
      width: 24px;
      height: 24px;
      background: rgba(37, 99, 235, 0.35);
      border-radius: 50%;
      animation: pulse 2s infinite ease-out;
      position: absolute;
      top: 0;
      left: 0;
      z-index: 1;
    }
    @keyframes pulse {
      0% { transform: scale(0.6); opacity: 1; }
      100% { transform: scale(2.2); opacity: 0; }
    }
  </style>
</head>
<body>
  <div id="map"></div>
  <script>
    const spots = ${JSON.stringify(spots)};
    const userLoc = ${JSON.stringify(userLoc)};
    let activeId = '${initialActiveId}';
    const markers = {};

    const initialSpot = spots.find(s => s.id === activeId) || spots[0];
    const initialCenter = initialSpot ? [initialSpot.latitude, initialSpot.longitude] : [userLoc.latitude, userLoc.longitude];
    
    const map = L.map('map', {
      preferCanvas: true,
      zoomControl: false,
      attributionControl: false,
      fadeAnimation: false,
      markerZoomAnimation: true
    }).setView(initialCenter, 15);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      updateWhenIdle: true,
      keepBuffer: 3
    }).addTo(map);

    // Marker GPS User
    const userIcon = L.divIcon({
      className: 'photo-marker-icon',
      html: '<div class="user-beacon"><div class="user-pulse"></div><div class="user-dot"></div></div>',
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });
    L.marker([userLoc.latitude, userLoc.longitude], { icon: userIcon, zIndexOffset: 1000 }).addTo(map);

    // Marker Pin Foto Klinik
    spots.forEach(spot => {
      const isSelected = spot.id === activeId;
      const initialLetter = spot.name ? spot.name.charAt(0).toUpperCase() : '🐾';
      const html = \`
        <div class="photo-pin-wrap \${isSelected ? 'active' : ''}" id="wrap-\${spot.id}">
          <div class="photo-avatar-box" style="border-color: \${spot.color}; background-color: \${spot.color};">
            <img 
              src="\${spot.imageUrl}" 
              referrerpolicy="no-referrer"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" 
            />
            <span class="photo-avatar-fallback" style="display:none;">\${initialLetter}</span>
          </div>
          <div class="photo-pin-arrow" style="border-top: 6px solid \${spot.color};"></div>
        </div>
      \`;

      const customIcon = L.divIcon({
        className: 'photo-marker-icon',
        html: html,
        iconSize: [44, 50],
        iconAnchor: [22, 48]
      });

      const marker = L.marker([spot.latitude, spot.longitude], { icon: customIcon }).addTo(map);
      marker.on('click', () => {
        window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'MARKER_CLICK', spotId: spot.id }));
      });
      markers[spot.id] = marker;
    });

    // Bridge Function: Zoom & Focus ke Pin Klinik
    window.flyToSpot = function(lat, lng, id) {
      activeId = id;
      Object.keys(markers).forEach(k => {
        const el = document.getElementById('wrap-' + k);
        if (el) {
          if (k === id) {
            el.classList.add('active');
          } else {
            el.classList.remove('active');
          }
        }
      });
      map.flyTo([lat, lng], 15.5, { animate: true, duration: 0.6 });
    };

    window.centerToUser = function() {
      map.flyTo([userLoc.latitude, userLoc.longitude], 15, { animate: true, duration: 0.6 });
    };
  </script>
</body>
</html>
  `;
}

export const VetMapLeaflet = forwardRef<VetMapRef, VetMapLeafletProps>(
  ({ spots, userLocation, activeId, onMarkerClick }, ref) => {
    const webViewRef = useRef<WebView>(null);

    useImperativeHandle(ref, () => ({
      flyToSpot: (lat: number, lng: number, id: string) => {
        webViewRef.current?.injectJavaScript(
          `window.flyToSpot(${lat}, ${lng}, '${id}'); true;`
        );
      },
      centerToUser: () => {
        webViewRef.current?.injectJavaScript(`window.centerToUser(); true;`);
      },
    }));

    const handleMessage = (event: any) => {
      try {
        const data = JSON.parse(event.nativeEvent.data);
        if (data.type === 'MARKER_CLICK') {
          onMarkerClick(data.spotId);
        }
      } catch {
        // ignore
      }
    };

    // KUNCI: HTML hanya dibuat ulang jika dataset spots atau userLocation berubah
    // activeId tidak dimasukkan ke dependency array agar WebView TIDAK reload saat geser kartu
    const initialActiveId = useRef(activeId).current;
    const html = useMemo(
      () => generateMapHTML(spots, userLocation, initialActiveId),
      [spots, userLocation]
    );

    return (
      <WebView
        ref={webViewRef}
        style={styles.map}
        originWhitelist={['*']}
        source={{ html }}
        onMessage={handleMessage}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
      />
    );
  }
);

const styles = StyleSheet.create({
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});
