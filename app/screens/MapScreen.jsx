import React, { useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { useAppSelector } from '../store/hooks';
import { useAppContext } from '../context/AppContext';

const MapScreen = () => {
  const { theme } = useAppContext();
  const webViewRef = useRef(null);
  const telemetry = useAppSelector(state => state.telemetry);

  // Default location (New Delhi)
  const latitude = telemetry.position.latitude || 28.6139;
  const longitude = telemetry.position.longitude || 77.209;
  const battery = telemetry.battery || 85;
  const speed = telemetry.speed || 2.1;

  // Full-screen map HTML
  const mapHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
      <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
      <style>
        body { margin: 0; padding: 0; }
        #map { height: 100vh; width: 100vw; }
        .info-panel {
          position: absolute;
          top: 10px;
          left: 10px;
          background: rgba(255, 255, 255, 0.95);
          padding: 15px;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.2);
          z-index: 1000;
          min-width: 200px;
        }
        .info-item {
          margin: 8px 0;
          display: flex;
          justify-content: space-between;
        }
        .info-label {
          font-weight: 600;
          color: #555;
        }
        .info-value {
          color: #007AFF;
          font-weight: bold;
        }
      </style>
    </head>
    <body>
      <div class="info-panel">
        <div class="info-item">
          <span class="info-label">Battery:</span>
          <span class="info-value">${battery}%</span>
        </div>
        <div class="info-item">
          <span class="info-label">Speed:</span>
          <span class="info-value">${speed} m/s</span>
        </div>
        <div class="info-item">
          <span class="info-label">Position:</span>
          <span class="info-value">${latitude.toFixed(4)}°N, ${longitude.toFixed(4)}°E</span>
        </div>
      </div>
      
      <div id="map"></div>
      
      <script>
        var map = L.map('map').setView([${latitude}, ${longitude}], 15);
        
        // OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap contributors',
          maxZoom: 19
        }).addTo(map);
        
        // Custom drone icon
        var droneIcon = L.divIcon({
          html: '<div style="font-size: 40px; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);">🚁</div>',
          className: 'drone-marker',
          iconSize: [50, 50],
          iconAnchor: [25, 25]
        });
        
        // Drone marker
        var droneMarker = L.marker([${latitude}, ${longitude}], {icon: droneIcon})
          .addTo(map)
          .bindPopup('<b>Active Drone</b><br>Battery: ${battery}%<br>Speed: ${speed} m/s');
        
        // Add a circle around drone location
        L.circle([${latitude}, ${longitude}], {
          color: '#007AFF',
          fillColor: '#007AFF',
          fillOpacity: 0.1,
          radius: 500
        }).addTo(map);
      </script>
    </body>
    </html>
  `;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <WebView
        ref={webViewRef}
        originWhitelist={['*']}
        source={{ html: mapHtml }}
        style={styles.map}
        javaScriptEnabled={true}
        domStorageEnabled={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
});

export default MapScreen;
