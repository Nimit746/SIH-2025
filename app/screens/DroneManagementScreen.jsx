import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useAppSelector } from '../store/hooks';
import { useAppContext } from '../context/AppContext';

const DroneManagementScreen = () => {
    const { theme } = useAppContext();
    const drones = useAppSelector(state => state.drone.drones);

    const renderDroneItem = ({ item }) => (
        <View style={[styles.droneCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
            <View style={styles.droneIcon}>
                <Text>🚁</Text>
            </View>
            <View style={styles.droneInfo}>
                <Text style={[styles.droneName, { color: theme.colors.text }]}>{item.name}</Text>
                <Text style={{ color: theme.colors.text }}>Status: {item.status}</Text>
                {item.battery && <Text style={{ color: theme.colors.text }}>Battery: {item.battery}%</Text>}
                {item.lastSeen && <Text style={{ color: theme.colors.text }}>Last Seen: {item.lastSeen}</Text>}
            </View>
            <View style={styles.menuIcon}>
                <Text style={{ color: theme.colors.text }}>⋮</Text>
            </View>
        </View>
    );

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={styles.header}>
                <Text style={[styles.title, { color: theme.colors.text }]}>Drone Management</Text>
                <Text style={[styles.addButton, { color: theme.colors.text }]}>+</Text>
            </View>

            <View style={styles.tabContainer}>
                <Text style={[styles.tab, { color: theme.colors.text }]}>Registered</Text>
                <Text style={[styles.tab, { color: theme.colors.text }]}>Map View</Text>
            </View>

            {drones.length > 0 ? (
                <FlatList
                    data={drones}
                    renderItem={renderDroneItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.listContainer}
                />
            ) : (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyIcon}>🚁</Text>
                    <Text style={[styles.emptyText, { color: theme.colors.text }]}>No drones registered</Text>
                    <Text style={[styles.emptySubtext, { color: theme.colors.textSecondary }]}>Add drones to start tracking and managing your fleet</Text>
                </View>
            )}
        </View>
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
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    addButton: {
        fontSize: 32,
        fontWeight: '300',
    },
    tabContainer: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    tab: {
        marginRight: 24,
        paddingBottom: 8,
    },
    listContainer: {
        padding: 16,
    },
    droneCard: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 8,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
    },
    droneIcon: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    droneInfo: {
        flex: 1,
    },
    droneName: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    menuIcon: {
        padding: 8,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 32,
    },
    emptyIcon: {
        fontSize: 64,
        marginBottom: 16,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 14,
        textAlign: 'center',
    },
});

export default DroneManagementScreen;
