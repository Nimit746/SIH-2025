import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Switch,
    TouchableOpacity,
} from 'react-native';
import { useAppContext } from '../context/AppContext';

const PreferencesScreen = ({ navigation }) => {
    const { theme, notificationsEnabled, updateNotifications } = useAppContext();

    const [preferences, setPreferences] = useState({
        autoSave: true,
        offlineMode: false,
        dataSync: true,
        soundEffects: true,
        vibration: true,
        highQualityMaps: false,
        batteryWarning: true,
        connectionAlerts: true,
    });

    const handleToggle = (key) => {
        setPreferences({ ...preferences, [key]: !preferences[key] });
    };

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={[styles.backText, { color: theme.colors.primary }]}>‹ Back</Text>
                </TouchableOpacity>
                <Text style={[styles.title, { color: theme.colors.text }]}>Preferences</Text>
                <View style={{ width: 50 }} />
            </View>

            {/* General Preferences */}
            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>
                    GENERAL
                </Text>

                <View style={[styles.item, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                    <Text style={[styles.itemText, { color: theme.colors.text }]}>Auto Save</Text>
                    <Switch value={preferences.autoSave} onValueChange={() => handleToggle('autoSave')} />
                </View>

                <View style={[styles.item, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                    <Text style={[styles.itemText, { color: theme.colors.text }]}>Offline Mode</Text>
                    <Switch value={preferences.offlineMode} onValueChange={() => handleToggle('offlineMode')} />
                </View>

                <View style={[styles.item, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                    <Text style={[styles.itemText, { color: theme.colors.text }]}>Data Sync</Text>
                    <Switch value={preferences.dataSync} onValueChange={() => handleToggle('dataSync')} />
                </View>
            </View>

            {/* Display Preferences */}
            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>
                    DISPLAY
                </Text>

                <View style={[styles.item, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                    <Text style={[styles.itemText, { color: theme.colors.text }]}>High Quality Maps</Text>
                    <Switch value={preferences.highQualityMaps} onValueChange={() => handleToggle('highQualityMaps')} />
                </View>
            </View>

            {/* Audio Preferences */}
            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>
                    AUDIO & HAPTICS
                </Text>

                <View style={[styles.item, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                    <Text style={[styles.itemText, { color: theme.colors.text }]}>Sound Effects</Text>
                    <Switch value={preferences.soundEffects} onValueChange={() => handleToggle('soundEffects')} />
                </View>

                <View style={[styles.item, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                    <Text style={[styles.itemText, { color: theme.colors.text }]}>Vibration</Text>
                    <Switch value={preferences.vibration} onValueChange={() => handleToggle('vibration')} />
                </View>
            </View>

            {/* Alert Preferences */}
            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>
                    ALERTS
                </Text>

                <View style={[styles.item, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                    <Text style={[styles.itemText, { color: theme.colors.text }]}>Battery Warnings</Text>
                    <Switch value={preferences.batteryWarning} onValueChange={() => handleToggle('batteryWarning')} />
                </View>

                <View style={[styles.item, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                    <Text style={[styles.itemText, { color: theme.colors.text }]}>Connection Alerts</Text>
                    <Switch value={preferences.connectionAlerts} onValueChange={() => handleToggle('connectionAlerts')} />
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
    },
    backButton: {
        paddingRight: 16,
    },
    backText: {
        fontSize: 24,
        fontWeight: '600',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        flex: 1,
    },
    section: {
        marginTop: 24,
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '600',
        paddingHorizontal: 16,
        marginBottom: 8,
    },
    item: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
    },
    itemText: {
        fontSize: 16,
    },
});

export default PreferencesScreen;
