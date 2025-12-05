import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    Switch,
    Modal,
    TextInput,
    Alert,
} from 'react-native';
import { useAppContext } from '../context/AppContext';

const SettingsScreen = ({ navigation }) => {
    const {
        isDarkMode,
        updateDarkMode,
        language,
        updateLanguage,
        units,
        updateUnits,
        notificationsEnabled,
        updateNotifications,
        defaultAltitude,
        flightSpeed,
        returnHomeAltitude,
        updateDroneSettings,
        mapProvider,
        updateMapProvider,
        theme,
    } = useAppContext();

    // Modal states
    const [showLanguageModal, setShowLanguageModal] = useState(false);
    const [showUnitsModal, setShowUnitsModal] = useState(false);
    const [showMapModal, setShowMapModal] = useState(false);
    const [showAltitudeModal, setShowAltitudeModal] = useState(false);
    const [showSpeedModal, setShowSpeedModal] = useState(false);
    const [showReturnAltModal, setShowReturnAltModal] = useState(false);

    const [tempAltitude, setTempAltitude] = useState(defaultAltitude);
    const [tempSpeed, setTempSpeed] = useState(flightSpeed);
    const [tempReturnAlt, setTempReturnAlt] = useState(returnHomeAltitude);

    const getLanguageName = (code) => {
        const map = { en: 'English', hi: 'Hindi', es: 'Spanish', fr: 'French', de: 'German' };
        return map[code] || code;
    };

    const handleDarkModeToggle = (value) => {
        updateDarkMode(value);
        Alert.alert('Theme Updated', value ? 'Dark mode enabled' : 'Light mode enabled');
    };

    const handleLanguageChange = (lang) => {
        updateLanguage(lang);
        setShowLanguageModal(false);
        Alert.alert('Language Updated', `Language changed to ${lang}`);
    };

    const handleUnitsChange = (unit) => {
        updateUnits(unit);
        setShowUnitsModal(false);
        Alert.alert('Units Updated', `Units changed to ${unit}`);
    };

    const handleMapProviderChange = (provider) => {
        updateMapProvider(provider);
        setShowMapModal(false);
    };

    const handleSaveDroneSetting = (type) => {
        const altitude = type === 'altitude' ? tempAltitude : defaultAltitude;
        const speed = type === 'speed' ? tempSpeed : flightSpeed;
        const returnAlt = type === 'return' ? tempReturnAlt : returnHomeAltitude;

        if (isNaN(altitude) || isNaN(speed) || isNaN(returnAlt)) {
            Alert.alert('Error', 'Please enter valid numbers');
            return;
        }

        updateDroneSettings(altitude, speed, returnAlt);
        setShowAltitudeModal(false);
        setShowSpeedModal(false);
        setShowReturnAltModal(false);
        Alert.alert('Success', 'Drone settings updated');
    };

    const SelectionModal = ({ visible, onClose, title, options, onSelect }) => (
        <Modal visible={visible} transparent animationType="slide">
            <View style={styles.modalOverlay}>
                <View style={[styles.modalContent, { backgroundColor: theme.colors.card }]}>
                    <Text style={[styles.modalTitle, { color: theme.colors.text }]}>{title}</Text>
                    {options.map((option, index) => (
                        <TouchableOpacity
                            key={index}
                            style={[styles.modalOption, { borderColor: theme.colors.border }]}
                            onPress={() => onSelect(option)}>
                            <Text style={[styles.modalOptionText, { color: theme.colors.text }]}>{option}</Text>
                        </TouchableOpacity>
                    ))}
                    <TouchableOpacity style={styles.modalCancel} onPress={onClose}>
                        <Text style={styles.modalCancelText}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );

    const InputModal = ({ visible, onClose, title, value, setValue, onSave }) => (
        <Modal visible={visible} transparent animationType="slide">
            <View style={styles.modalOverlay}>
                <View style={[styles.modalContent, { backgroundColor: theme.colors.card }]}>
                    <Text style={[styles.modalTitle, { color: theme.colors.text }]}>{title}</Text>
                    <TextInput
                        style={[styles.input, {
                            backgroundColor: theme.colors.background,
                            color: theme.colors.text,
                            borderColor: theme.colors.border,
                        }]}
                        value={value}
                        onChangeText={setValue}
                        keyboardType="numeric"
                        placeholderTextColor={theme.colors.textSecondary}
                    />
                    <View style={styles.modalButtons}>
                        <TouchableOpacity style={styles.saveButton} onPress={onSave}>
                            <Text style={styles.saveButtonText}>Save</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                            <Text style={styles.cancelButtonText}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <Text style={[styles.title, { color: theme.colors.text }]}>Settings</Text>

            {/* Account Section */}
            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>ACCOUNT</Text>

                <TouchableOpacity
                    style={[styles.settingItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                    onPress={() => navigation.navigate('Profile')}>
                    <Text style={[styles.settingText, { color: theme.colors.text }]}>Profile</Text>
                    <Text style={styles.arrow}>›</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.settingItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                    onPress={() => navigation.navigate('Preferences')}>
                    <Text style={[styles.settingText, { color: theme.colors.text }]}>Preferences</Text>
                    <Text style={styles.arrow}>›</Text>
                </TouchableOpacity>

                <View style={[styles.settingItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                    <Text style={[styles.settingText, { color: theme.colors.text }]}>Notifications</Text>
                    <Switch value={notificationsEnabled} onValueChange={updateNotifications} />
                </View>
            </View>

            {/* Drone Settings */}
            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>DRONE SETTINGS</Text>

                <TouchableOpacity
                    style={[styles.settingItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                    onPress={() => setShowAltitudeModal(true)}>
                    <Text style={[styles.settingText, { color: theme.colors.text }]}>Default Altitude</Text>
                    <Text style={[styles.settingValue, { color: theme.colors.primary }]}>{defaultAltitude}m</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.settingItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                    onPress={() => setShowSpeedModal(true)}>
                    <Text style={[styles.settingText, { color: theme.colors.text }]}>Flight Speed</Text>
                    <Text style={[styles.settingValue, { color: theme.colors.primary }]}>{flightSpeed} m/s</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.settingItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                    onPress={() => setShowReturnAltModal(true)}>
                    <Text style={[styles.settingText, { color: theme.colors.text }]}>Return Home Altitude</Text>
                    <Text style={[styles.settingValue, { color: theme.colors.primary }]}>{returnHomeAltitude}m</Text>
                </TouchableOpacity>
            </View>

            {/* App Settings */}
            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>APP SETTINGS</Text>

                <TouchableOpacity
                    style={[styles.settingItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                    onPress={() => setShowLanguageModal(true)}>
                    <Text style={[styles.settingText, { color: theme.colors.text }]}>Language</Text>
                    <Text style={[styles.settingValue, { color: theme.colors.primary }]}>{getLanguageName(language)}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.settingItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                    onPress={() => setShowUnitsModal(true)}>
                    <Text style={[styles.settingText, { color: theme.colors.text }]}>Units</Text>
                    <Text style={[styles.settingValue, { color: theme.colors.primary }]}>{units}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.settingItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                    onPress={() => setShowMapModal(true)}>
                    <Text style={[styles.settingText, { color: theme.colors.text }]}>Map Provider</Text>
                    <Text style={[styles.settingValue, { color: theme.colors.primary }]}>{mapProvider}</Text>
                </TouchableOpacity>

                <View style={[styles.settingItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                    <Text style={[styles.settingText, { color: theme.colors.text }]}>Dark Mode</Text>
                    <Switch value={isDarkMode} onValueChange={handleDarkModeToggle} />
                </View>
            </View>

            {/* About */}
            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>ABOUT</Text>

                <View style={[styles.settingItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                    <Text style={[styles.settingText, { color: theme.colors.text }]}>Version</Text>
                    <Text style={[styles.settingValue, { color: theme.colors.textSecondary }]}>1.0.0</Text>
                </View>

                <TouchableOpacity
                    style={[styles.settingItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                    onPress={() => Alert.alert('Terms of Service', 'Terms of Service content')}>
                    <Text style={[styles.settingText, { color: theme.colors.text }]}>Terms of Service</Text>
                    <Text style={styles.arrow}>›</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.settingItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                    onPress={() => Alert.alert('Privacy Policy', 'Privacy Policy content')}>
                    <Text style={[styles.settingText, { color: theme.colors.text }]}>Privacy Policy</Text>
                    <Text style={styles.arrow}>›</Text>
                </TouchableOpacity>
            </View>

            {/* Modals */}
            <SelectionModal
                visible={showLanguageModal}
                onClose={() => setShowLanguageModal(false)}
                title="Select Language"
                options={['English', 'Hindi', 'Spanish', 'French', 'German']}
                onSelect={handleLanguageChange}
            />

            <SelectionModal
                visible={showUnitsModal}
                onClose={() => setShowUnitsModal(false)}
                title="Select Units"
                options={['Metric', 'Imperial']}
                onSelect={handleUnitsChange}
            />

            <SelectionModal
                visible={showMapModal}
                onClose={() => setShowMapModal(false)}
                title="Select Map Provider"
                options={['OpenStreetMap', 'Google Maps', 'Mapbox']}
                onSelect={handleMapProviderChange}
            />

            <InputModal
                visible={showAltitudeModal}
                onClose={() => setShowAltitudeModal(false)}
                title="Default Altitude (meters)"
                value={tempAltitude}
                setValue={setTempAltitude}
                onSave={() => handleSaveDroneSetting('altitude')}
            />

            <InputModal
                visible={showSpeedModal}
                onClose={() => setShowSpeedModal(false)}
                title="Flight Speed (m/s)"
                value={tempSpeed}
                setValue={setTempSpeed}
                onSave={() => handleSaveDroneSetting('speed')}
            />

            <InputModal
                visible={showReturnAltModal}
                onClose={() => setShowReturnAltModal(false)}
                title="Return Home Altitude (meters)"
                value={tempReturnAlt}
                setValue={setTempReturnAlt}
                onSave={() => handleSaveDroneSetting('return')}
            />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        padding: 16,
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
    settingItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
    },
    settingText: {
        fontSize: 16,
    },
    settingValue: {
        fontSize: 16,
    },
    arrow: {
        fontSize: 20,
        color: '#999',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    modalOption: {
        paddingVertical: 16,
        borderBottomWidth: 1,
    },
    modalOptionText: {
        fontSize: 16,
        textAlign: 'center',
    },
    modalCancel: {
        marginTop: 16,
        paddingVertical: 16,
    },
    modalCancelText: {
        fontSize: 16,
        color: '#FF3B30',
        textAlign: 'center',
        fontWeight: '600',
    },
    input: {
        borderWidth: 1,
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        marginBottom: 20,
    },
    modalButtons: {
        flexDirection: 'row',
        gap: 12,
    },
    saveButton: {
        flex: 1,
        backgroundColor: '#007AFF',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
    },
    cancelButton: {
        flex: 1,
        backgroundColor: '#f0f0f0',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
    },
    saveButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
    cancelButtonText: {
        color: '#333',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default SettingsScreen;
