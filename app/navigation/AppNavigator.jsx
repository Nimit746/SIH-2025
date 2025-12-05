import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { useAppContext } from '../context/AppContext';

// Import screens
import DashboardScreen from '../screens/DashboardScreen';
import FlightHistoryScreen from '../screens/FlightHistoryScreen';
import DroneManagementScreen from '../screens/DroneManagementScreen';
import MapScreen from '../screens/MapScreen';
import VideoScreen from '../screens/VideoScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import PreferencesScreen from '../screens/PreferencesScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Settings Stack Navigator
const SettingsStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="SettingsMain" component={SettingsScreen} />
            <Stack.Screen name="Profile" component={ProfileScreen} />
            <Stack.Screen name="Preferences" component={PreferencesScreen} />
        </Stack.Navigator>
    );
};

const AppNavigator = () => {
    const { isDarkMode, theme } = useAppContext();

    // Use React Navigation's built-in themes as base and merge with app theme colors
    const navigationTheme = isDarkMode
        ? {
            ...DarkTheme,
            colors: {
                ...DarkTheme.colors,
                primary: theme.colors.primary,
                background: theme.colors.background,
                card: theme.colors.card,
                text: theme.colors.text,
                border: theme.colors.border,
                notification: theme.colors.primary,
            },
        }
        : {
            ...DefaultTheme,
            colors: {
                ...DefaultTheme.colors,
                primary: theme.colors.primary,
                background: theme.colors.background,
                card: theme.colors.card,
                text: theme.colors.text,
                border: theme.colors.border,
                notification: theme.colors.primary,
            },
        };

    return (
        <NavigationContainer theme={navigationTheme}>
            <Tab.Navigator
                screenOptions={{
                    headerShown: false,
                    tabBarActiveTintColor: theme.colors.primary,
                    tabBarInactiveTintColor: theme.colors.textSecondary,
                    tabBarStyle: {
                        backgroundColor: theme.colors.card,
                        borderTopColor: theme.colors.border,
                    },
                }}>
                <Tab.Screen
                    name="Dashboard"
                    component={DashboardScreen}
                    options={{
                        tabBarIcon: ({ color }) => <Text style={{ color }}>🏠</Text>,
                    }}
                />
                <Tab.Screen
                    name="History"
                    component={FlightHistoryScreen}
                    options={{
                        tabBarIcon: ({ color }) => <Text style={{ color }}>📜</Text>,
                    }}
                />
                <Tab.Screen
                    name="Drones"
                    component={DroneManagementScreen}
                    options={{
                        tabBarIcon: ({ color }) => <Text style={{ color }}>🚁</Text>,
                    }}
                />
                <Tab.Screen
                    name="Map"
                    component={MapScreen}
                    options={{
                        tabBarIcon: ({ color }) => <Text style={{ color }}>🗺️</Text>,
                    }}
                />
                <Tab.Screen
                    name="Video"
                    component={VideoScreen}
                    options={{
                        tabBarIcon: ({ color }) => <Text style={{ color }}>📹</Text>,
                    }}
                />
                <Tab.Screen
                    name="Settings"
                    component={SettingsStack}
                    options={{
                        tabBarIcon: ({ color }) => <Text style={{ color }}>⚙️</Text>,
                    }}
                />
            </Tab.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
