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
  flyToSpot: (lat: number, lng: number, id: string, color: string) => void;
  centerToUser: () => void;
}

function generateMapHTML(
  spots: ProcessedVetSpot[],
  userLoc: { latitude: number; longitude: number },
  activeId: string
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
      transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .photo-pin-wrap.active {
      transform: scale(1.38) translateY(-8px);
      z-index: 9999 !important;
    }
    .photo-avatar-box {
      width: 46px;
      height: 46px;
      border-radius: 23px;
      overflow: hidden;
      box-shadow: 0 4px 14px rgba(0,0,0,0.35);
      border: 3px solid #ffffff;
      background: #ffffff;
    }
    .photo-avatar-box img { width: 100%; height: 100%; object-fit: cover; }
    .photo-pin-arrow {
      width: 0;
      height: 0;
      border-left: 6px solid transparent;
      border-right: 6px solid transparent;
      margin-top: -2px;
    }
    .user-beacon { position: relative; width: 26px; height: 26px; }
    .user-dot {
      width: 14px;
      height: 14px;
      background: #2563eb;
      border: 2.5px solid #ffffff;
      border-radius: 50%;
      position: absolute;
      top: 6px;
      left: 6px;
      box-shadow: 0 2px 10px rgba(37,99,235,0.7);
      z-index: 2;
    }
    .user-pulse {
      width: 26px;
      height: 26px;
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
    let activeId = '${activeId}';
    const markers = {};
    let routeLayer = null;

    const initialCenter = spots.length > 0 ? [spots[0].latitude, spots[0].longitude] : [userLoc.latitude, userLoc.longitude];
    const map = L.map('map', { zoomControl: false, attributionControl: false }).setView(initialCenter, 14);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map);

    const userIcon = L.divIcon({
      className: 'photo-marker-icon',
      html: '<div class="user-beacon"><div class="user-pulse"></div><div class="user-dot"></div></div>',
      iconSize: [26, 26],
      iconAnchor: [13, 13]
    });
    L.marker([userLoc.latitude, userLoc.longitude], { icon: userIcon, zIndexOffset: 1000 }).addTo(map);

    spots.forEach(spot => {
      const isSelected = spot.id === activeId;
      const html = \`
        <div class="photo-pin-wrap \${isSelected ? 'active' : ''}" id="wrap-\${spot.id}">
          <div class="photo-avatar-box" style="border-color: \${spot.color};">
            <img src="\${spot.imageUrl}" alt="\${spot.name}" />
          </div>
          <div class="photo-pin-arrow" style="border-top: 7px solid \${spot.color};"></div>
        </div>
      \`;

      const customIcon = L.divIcon({
        className: 'photo-marker-icon',
        html: html,
        iconSize: [46, 54],
        iconAnchor: [23, 52]
      });

      const marker = L.marker([spot.latitude, spot.longitude], { icon: customIcon }).addTo(map);
      marker.on('click', () => {
        window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'MARKER_CLICK', spotId: spot.id }));
      });
      markers[spot.id] = marker;
    });

    async function drawRouteTo(destLat, destLng, color) {
      if (routeLayer) {
        map.removeLayer(routeLayer);
      }

      try {
        const url = 'https://router.project-osrm.org/route/v1/driving/' + 
                    userLoc.longitude + ',' + userLoc.latitude + ';' + 
                    destLng + ',' + destLat + 
                    '?overview=full&geometries=geojson';
        
        const response = await fetch(url);
        const data = await response.json();

        if (data.routes && data.routes.length > 0) {
          const coordinates = data.routes[0].geometry.coordinates.map(coord => [coord[1], coord[0]]);
          
          routeLayer = L.polyline(coordinates, {
            color: color || '#2563EB',
            weight: 5,
            opacity: 0.85,
            dashArray: '8, 8',
            lineCap: 'round',
            lineJoin: 'round'
          }).addTo(map);

          map.fitBounds(routeLayer.getBounds(), {
            padding: [70, 70],
            maxZoom: 16,
            animate: true,
            duration: 0.8
          });
        }
      } catch (err) {
        map.flyTo([destLat, destLng], 15.5, { animate: true, duration: 0.65 });
      }
    }

    window.flyToSpot = function(lat, lng, id, color) {
      activeId = id;
      Object.keys(markers).forEach(k => {
        const el = document.getElementById('wrap-' + k);
        if (el) {
          if (k === id) { el.classList.add('active'); } else { el.classList.remove('active'); }
        }
      });
      drawRouteTo(lat, lng, color);
    };

    window.centerToUser = function() {
      map.flyTo([userLoc.latitude, userLoc.longitude], 15.5, { animate: true, duration: 0.65 });
    };

    if (spots.length > 0) {
      const defaultSpot = spots.find(s => s.id === activeId) || spots[0];
      drawRouteTo(defaultSpot.latitude, defaultSpot.longitude, defaultSpot.color);
    }
  </script>
</body>
</html>
  `;
}

export const VetMapLeaflet = forwardRef<VetMapRef, VetMapLeafletProps>(
  ({ spots, userLocation, activeId, onMarkerClick }, ref) => {
    const webViewRef = useRef<WebView>(null);

    useImperativeHandle(ref, () => ({
      flyToSpot: (lat: number, lng: number, id: string, color: string) => {
        webViewRef.current?.injectJavaScript(
          `window.flyToSpot(${lat}, ${lng}, '${id}', '${color}'); true;`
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

    const html = useMemo(
      () => generateMapHTML(spots, userLocation, activeId),
      [spots, userLocation, activeId]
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
