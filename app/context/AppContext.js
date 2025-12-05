import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AppContext = createContext();

const languageMap = {
    'English': 'en',
    'Hindi': 'hi',
    'Spanish': 'es',
    'French': 'fr',
    'German': 'de',
};

export const AppProvider = ({ children }) => {
    // Theme
    const [isDarkMode, setIsDarkMode] = useState(false);

    // Language
    const [language, setLanguage] = useState('en');

    // Units
    const [units, setUnits] = useState('Metric');

    // Notifications
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);

    // Drone Settings
    const [defaultAltitude, setDefaultAltitude] = useState('100');
    const [flightSpeed, setFlightSpeed] = useState('5');
    const [returnHomeAltitude, setReturnHomeAltitude] = useState('120');

    // Map Provider
    const [mapProvider, setMapProvider] = useState('OpenStreetMap');

    const loadAllSettings = useCallback(async () => {
        try {
            const keys = [
                'darkMode',
                'language',
                'units',
                'notifications',
                'defaultAltitude',
                'flightSpeed',
                'returnHomeAltitude',
                'mapProvider',
            ];

            const values = await AsyncStorage.multiGet(keys);

            values.forEach(([key, value]) => {
                if (value !== null) {
                    switch (key) {
                        case 'darkMode':
                            setIsDarkMode(value === 'true');
                            break;
                        case 'language':
                            setLanguage(languageMap[value] || value);
                            break;
                        case 'units':
                            setUnits(value);
                            break;
                        case 'notifications':
                            setNotificationsEnabled(value === 'true');
                            break;
                        case 'defaultAltitude':
                            setDefaultAltitude(value);
                            break;
                        case 'flightSpeed':
                            setFlightSpeed(value);
                            break;
                        case 'returnHomeAltitude':
                            setReturnHomeAltitude(value);
                            break;
                        case 'mapProvider':
                            setMapProvider(value);
                            break;
                    }
                }
            });
        } catch (error) {
            console.error('Error loading settings:', error);
        }
    }, []);

    // Load all settings from AsyncStorage on mount
    useEffect(() => {
        loadAllSettings();
    }, [loadAllSettings]);

    const updateDarkMode = async (value) => {
        setIsDarkMode(value);
        await AsyncStorage.setItem('darkMode', String(value));
    };

    const updateLanguage = async (lang) => {
        const langCode = languageMap[lang] || lang;
        setLanguage(langCode);
        await AsyncStorage.setItem('language', lang);
    };

    const updateUnits = async (value) => {
        setUnits(value);
        await AsyncStorage.setItem('units', value);
    };

    const updateNotifications = async (value) => {
        setNotificationsEnabled(value);
        await AsyncStorage.setItem('notifications', String(value));
    };

    const updateDroneSettings = async (altitude, speed, returnAlt) => {
        setDefaultAltitude(altitude);
        setFlightSpeed(speed);
        setReturnHomeAltitude(returnAlt);

        await AsyncStorage.multiSet([
            ['defaultAltitude', altitude],
            ['flightSpeed', speed],
            ['returnHomeAltitude', returnAlt],
        ]);
    };

    const updateMapProvider = async (provider) => {
        setMapProvider(provider);
        await AsyncStorage.setItem('mapProvider', provider);
    };

    // Theme colors
    const theme = {
        dark: isDarkMode,
        colors: isDarkMode ? {
            background: '#121212',
            card: '#1E1E1E',
            text: '#FFFFFF',
            textSecondary: '#B3B3B3',
            border: '#2C2C2C',
            primary: '#007AFF',
            success: '#34C759',
            warning: '#FF9500',
            error: '#FF3B30',
            placeholder: '#3A3A3C',
        } : {
            background: '#F5F5F5',
            card: '#FFFFFF',
            text: '#000000',
            textSecondary: '#666666',
            border: '#E0E0E0',
            primary: '#007AFF',
            success: '#34C759',
            warning: '#FF9500',
            error: '#FF3B30',
            placeholder: '#E0E0E0',
        },
    };

    const value = {
        // Theme
        isDarkMode,
        updateDarkMode,
        theme,

        // Language
        language,
        updateLanguage,

        // Units
        units,
        updateUnits,

        // Notifications
        notificationsEnabled,
        updateNotifications,

        // Drone Settings
        defaultAltitude,
        flightSpeed,
        returnHomeAltitude,
        updateDroneSettings,

        // Map Provider
        mapProvider,
        updateMapProvider,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within AppProvider');
    }
    return context;
};
