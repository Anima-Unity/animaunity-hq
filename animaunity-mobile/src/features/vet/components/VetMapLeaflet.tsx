import React, { forwardRef, useImperativeHandle, useRef, useMemo, useEffect } from 'react';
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
  initialSpots: ProcessedVetSpot[],
  initialUserLoc: { latitude: number; longitude: number },
  initialActiveId: string
) {
  const safeSpotsJson = JSON.stringify(initialSpots || []);
  const safeLat = initialUserLoc?.latitude ?? -6.200000;
  const safeLng = initialUserLoc?.longitude ?? 106.816666;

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
    }
    .photo-pin-beak {
      width: 0; height: 0;
      border-left: 6px solid transparent;
      border-right: 6px solid transparent;
      border-top: 8px solid #ffffff;
      margin-top: -1px;
    }

    .user-beacon {
      position: relative;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .user-dot {
      width: 14px;
      height: 14px;
      background: #0284c7;
      border: 2.5px solid #ffffff;
      border-radius: 50%;
      box-shadow: 0 2px 6px rgba(0,0,0,0.3);
      z-index: 2;
    }
    .user-pulse {
      position: absolute;
      width: 28px;
      height: 28px;
      background: rgba(2, 132, 199, 0.35);
      border-radius: 50%;
      animation: pulse 2s infinite;
      z-index: 1;
    }
    @keyframes pulse {
      0% { transform: scale(0.8); opacity: 0.8; }
      100% { transform: scale(2.2); opacity: 0; }
    }
  </style>
</head>
<body>
  <div id="map"></div>
  <script>
    var map;
    var markers = {};
    var userMarker = null;
    var activeId = "${initialActiveId}";
    var currentSpots = ${safeSpotsJson};
    var currentUserLoc = [${safeLat}, ${safeLng}];

    document.addEventListener("DOMContentLoaded", function() {
      map = L.map('map', {
        zoomControl: false,
        attributionControl: false,
        fadeAnimation: false,
        markerZoomAnimation: true
      }).setView(currentUserLoc, 15);

      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        updateWhenIdle: true,
        keepBuffer: 3
      }).addTo(map);

      // Marker GPS User
      var userIcon = L.divIcon({
        className: 'photo-marker-icon',
        html: '<div class="user-beacon"><div class="user-pulse"></div><div class="user-dot"></div></div>',
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });
      userMarker = L.marker(currentUserLoc, { icon: userIcon }).addTo(map);

      // Render awal spots
      renderSpots(currentSpots);
    });

    function renderSpots(spots) {
      if (!map) return;
      Object.keys(markers).forEach(function(k) {
        if (markers[k]) map.removeLayer(markers[k]);
      });
      markers = {};

      spots.forEach(function(spot) {
        var isAct = spot.id === activeId;
        var html = '<div id="wrap-' + spot.id + '" class="photo-pin-wrap ' + (isAct ? 'active' : '') + '">' +
          '<div class="photo-avatar-box">' +
            '<img src="' + (spot.imageUrl || 'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=100&auto=format&fit=crop&q=80') + '" alt="' + spot.name + '" />' +
          '</div>' +
          '<div class="photo-pin-beak"></div>' +
        '</div>';

        var customIcon = L.divIcon({
          className: 'photo-marker-icon',
          html: html,
          iconSize: [44, 50],
          iconAnchor: [22, 48]
        });

        var marker = L.marker([spot.latitude, spot.longitude], { icon: customIcon }).addTo(map);
        marker.on('click', function() {
          window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'MARKER_CLICK', spotId: spot.id }));
        });
        markers[spot.id] = marker;
      });
    }

    window.updateSpots = function(newSpots) {
      currentSpots = newSpots;
      renderSpots(newSpots);
    };

    window.updateUserLocation = function(lat, lng) {
      currentUserLoc = [lat, lng];
      if (userMarker) {
        userMarker.setLatLng(currentUserLoc);
      }
    };

    window.flyToSpot = function(lat, lng, id) {
      activeId = id;
      Object.keys(markers).forEach(function(k) {
        var el = document.getElementById('wrap-' + k);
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
      map.flyTo(currentUserLoc, 15, { animate: true, duration: 0.6 });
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

    // Ref agar WebView tidak pernah di-reload saat props berubah
    const initialActiveId = useRef(activeId).current;
    const initialUserLoc = useRef(userLocation).current;
    const initialSpots = useRef(spots).current;

    const html = useMemo(
      () => generateMapHTML(initialSpots, initialUserLoc, initialActiveId),
      []
    );

    // Sync spots ketika data dari API dimuat
    useEffect(() => {
      if (spots && spots.length > 0) {
        const jsonString = JSON.stringify(spots);
        webViewRef.current?.injectJavaScript(
          `if (window.updateSpots) { window.updateSpots(${jsonString}); } true;`
        );
      }
    }, [spots]);

    // Sync lokasi user tanpa mereset zoom/kamera peta
    useEffect(() => {
      if (userLocation?.latitude && userLocation?.longitude) {
        webViewRef.current?.injectJavaScript(
          `if (window.updateUserLocation) { window.updateUserLocation(${userLocation.latitude}, ${userLocation.longitude}); } true;`
        );
      }
    }, [userLocation?.latitude, userLocation?.longitude]);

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
