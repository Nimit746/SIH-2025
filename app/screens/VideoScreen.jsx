import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppContext } from '../context/AppContext';

const VideoScreen = () => {
    const { theme } = useAppContext();

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={styles.videoPlaceholder}>
                <Text style={styles.placeholderText}>Live Video Feed</Text>
                <Text style={{ color: 'white' }}>Live Stream</Text>
            </View>

            {/* Video Controls */}
            <View style={[styles.controlsContainer, { backgroundColor: theme.colors.card }]}>
                <View style={styles.buttonRow}>
                    <TouchableOpacity style={[styles.button, { backgroundColor: theme.colors.placeholder }]}>
                        <Text style={{ color: theme.colors.text }}>Live</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.button, { backgroundColor: theme.colors.placeholder }]}>
                        <Text style={{ color: theme.colors.text }}>Thermal</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.button, { backgroundColor: theme.colors.placeholder }]}>
                        <Text style={{ color: theme.colors.text }}>Night</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={[styles.snapshotButton, { backgroundColor: theme.colors.primary }]}>
                    <Text style={styles.snapshotText}>📷 Snapshot</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    videoPlaceholder: {
        flex: 1,
        backgroundColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderText: {
        color: 'white',
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 8,
    },
    controlsContainer: {
        padding: 16,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 16,
    },
    button: {
        paddingHorizontal: 24,
        paddingVertical: 8,
        borderRadius: 16,
    },
    snapshotButton: {
        padding: 12,
        borderRadius: 24,
        alignItems: 'center',
    },
    snapshotText: {
        color: 'white',
        fontWeight: '600',
    },
});

export default VideoScreen;
