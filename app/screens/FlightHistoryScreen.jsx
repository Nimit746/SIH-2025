import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useAppSelector } from '../store/hooks';
import { useAppContext } from '../context/AppContext';

const FlightHistoryScreen = () => {
    const { theme } = useAppContext();
    const flights = useAppSelector(state => state.flightHistory.flights);

    const renderFlightItem = ({ item }) => (
        <View style={[styles.flightCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
            <View style={[styles.mapThumbnail, { backgroundColor: theme.colors.placeholder }]}>
                <Text style={{ color: theme.colors.text }}>Map</Text>
            </View>
            <View style={styles.flightInfo}>
                <Text style={{ color: theme.colors.text }}>Date: {item.date}</Text>
                <Text style={{ color: theme.colors.text }}>Duration: {item.duration}</Text>
                <Text style={{ color: theme.colors.text }}>Distance: {item.distance}</Text>
            </View>
        </View>
    );

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <Text style={[styles.title, { color: theme.colors.text }]}>Flight History</Text>

            {flights.length > 0 ? (
                <FlatList
                    data={flights}
                    renderItem={renderFlightItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.listContainer}
                />
            ) : (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyIcon}>📜</Text>
                    <Text style={[styles.emptyText, { color: theme.colors.text }]}>No flight history available</Text>
                    <Text style={[styles.emptySubtext, { color: theme.colors.textSecondary }]}>Flight data will appear here once drones complete missions</Text>
                </View>
            )}
        </View>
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
    listContainer: {
        padding: 16,
    },
    flightCard: {
        flexDirection: 'row',
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
        borderWidth: 1,
    },
    mapThumbnail: {
        width: 60,
        height: 60,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    flightInfo: {
        flex: 1,
        justifyContent: 'space-around',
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

export default FlightHistoryScreen;
