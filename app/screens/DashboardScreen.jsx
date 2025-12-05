import React, { useEffect, useRef } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { useAppSelector } from '../store/hooks';
import { useAppContext } from '../context/AppContext';

const DashboardScreen = () => {
    const { theme } = useAppContext();
    const webViewRef = useRef(null);
    const telemetry = useAppSelector(state => state.telemetry);

    // Get values from Redux - no defaults, show N/A if no data
    const latitude = telemetry.position.latitude || 28.6139; // Default to Delhi for initial map view
    const longitude = telemetry.position.longitude || 77.209;
    const battery = telemetry.battery;
    const speed = telemetry.speed;
    const altitude = telemetry.position.altitude;
    const temperature = telemetry.temperature;
    const humidity = telemetry.humidity;
    const heading = telemetry.heading;
    const pathPoints = telemetry.pathPoints;

    // Update drone position when telemetry changes
    useEffect(() => {
        if (webViewRef.current && telemetry.position.latitude) {
            const script = `
        if (typeof droneMarker !== 'undefined') {
          droneMarker.setLatLng([${telemetry.position.latitude}, ${telemetry.position.longitude}]);
          map.setView([${telemetry.position.latitude}, ${telemetry.position.longitude}]);
        }
      `;
            webViewRef.current.injectJavaScript(script);
        }
    }, [telemetry.position]);

    // HTML for OpenStreetMap with Leaflet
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
      </style>
    </head>
    <body>
      <div id="map"></div>
      <script>
        var map = L.map('map').setView([${latitude}, ${longitude}], 13);
        
        // OpenStreetMap tiles (FREE - no API key needed!)
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap contributors',
          maxZoom: 19
        }).addTo(map);
        
        // Custom drone icon
        var droneIcon = L.divIcon({
          html: '<div style="font-size: 32px;">🚁</div>',
          className: 'drone-marker',
          iconSize: [40, 40],
          iconAnchor: [20, 20]
        });
        
        // Drone marker
        var droneMarker = L.marker([${latitude}, ${longitude}], {icon: droneIcon})
          .addTo(map)
          .bindPopup('<b>Drone</b><br>Battery: ${battery || 'N/A'}%<br>Speed: ${speed || 'N/A'} m/s');
      </script>
    </body>
    </html>
  `;

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <Text style={[styles.title, { color: theme.colors.text }]}>Drone Live Tracking Dashboard</Text>



            {/* Map Section - Read-only, updates only from drone data */}
            <View style={styles.mapContainer}>
                <WebView
                    ref={webViewRef}
                    originWhitelist={['*']}
                    source={{ html: mapHtml }}
                    style={styles.map}
                    javaScriptEnabled={true}
                    domStorageEnabled={true}
                    scrollEnabled={false}
                    pointerEvents="none"
                />
            </View>


            {/* Map Info Below Map */}
            <View style={styles.mapInfoContainer}>
                <View style={[styles.infoBadge, { backgroundColor: theme.colors.card }]}>
                    <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>Battery</Text>
                    <Text style={[styles.infoValue, { color: theme.colors.primary }]}>{battery !== null ? `${battery}%` : 'N/A'}</Text>
                </View>
                <View style={[styles.infoBadge, { backgroundColor: theme.colors.card }]}>
                    <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>Speed</Text>
                    <Text style={[styles.infoValue, { color: theme.colors.primary }]}>{speed !== null ? `${speed} m/s` : 'N/A'}</Text>
                </View>
                <View style={[styles.infoBadge, { backgroundColor: theme.colors.card }]}>
                    <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>Altitude</Text>
                    <Text style={[styles.infoValue, { color: theme.colors.primary }]}>{altitude !== null ? `${altitude}m` : 'N/A'}</Text>
                </View>
            </View>



            {/* Live Telemetry Section */}
            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Live Telemetry</Text>

                <View style={styles.row}>
                    <View style={[styles.card, { backgroundColor: theme.colors.card }]}>
                        <Text style={[{ color: theme.colors.text }]}>Battery</Text>
                        <Text style={[{ color: theme.colors.text }]}>{battery !== null ? `${battery}%` : 'N/A'}</Text>
                    </View>

                    <View style={[styles.card, { backgroundColor: theme.colors.card }]}>
                        <Text style={[{ color: theme.colors.text }]}>Temperature</Text>
                        <Text style={[{ color: theme.colors.text }]}>{temperature !== null ? `${temperature}°C` : 'N/A'}</Text>
                    </View>
                </View>

                <View style={styles.row}>
                    <View style={[styles.card, { backgroundColor: theme.colors.card }]}>
                        <Text style={[{ color: theme.colors.text }]}>Humidity</Text>
                        <Text style={[{ color: theme.colors.text }]}>{humidity !== null ? `${humidity}%` : 'N/A'}</Text>
                    </View>

                    <View style={[styles.card, { backgroundColor: theme.colors.card }]}>
                        <Text style={[{ color: theme.colors.text }]}>Position</Text>
                        <Text style={[{ color: theme.colors.text }]}>{latitude && longitude ? `${latitude.toFixed(4)}°N, ${longitude.toFixed(4)}°E` : 'N/A'}</Text>
                    </View>
                </View>
            </View>

            {/* Flight Data Section */}
            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Flight Data</Text>
                <View style={[styles.card, { backgroundColor: theme.colors.card }]}>
                    <Text style={[{ color: theme.colors.text }]}>Speed: {speed !== null ? `${speed} m/s` : 'N/A'}</Text>
                    <Text style={[{ color: theme.colors.text }]}>Heading: {heading !== null ? `${heading}°` : 'N/A'}</Text>
                    <Text style={[{ color: theme.colors.text }]}>Path Points: {pathPoints || 'N/A'}</Text>
                </View>
            </View>

            {/* Video Feed Section */}
            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Video Feed</Text>
                <View style={[styles.videoContainer, { backgroundColor: theme.colors.placeholder }]}>
                    <Text style={[{ color: theme.colors.text }]}>Live Stream</Text>
                    <Text style={[styles.placeholderText, { color: theme.colors.textSecondary }]}>Waiting for video feed...</Text>
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        padding: 16,
    },
    mapContainer: {
        height: 300,
        marginHorizontal: 16,
        marginTop: 16,
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: '#e0e0e0',
    },
    map: {
        flex: 1,
    },
    mapInfoContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginHorizontal: 16,
        marginTop: 12,
        marginBottom: 8,
    },
    infoBadge: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 12,
        alignItems: 'center',
        minWidth: 100,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    infoLabel: {
        fontSize: 12,
        marginBottom: 4,
    },
    infoValue: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    section: {
        padding: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 12,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    card: {
        flex: 1,
        padding: 16,
        margin: 4,
        borderRadius: 8,
    },
    videoContainer: {
        height: 200,
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderText: {
        marginTop: 8,
    },
});

export default DashboardScreen;
