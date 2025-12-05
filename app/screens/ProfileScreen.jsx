import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TextInput,
    TouchableOpacity,
    Image,
    Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAppContext } from '../context/AppContext';

const ProfileScreen = ({ navigation }) => {
    const { theme } = useAppContext();
    const [isEditing, setIsEditing] = useState(false);
    const [profile, setProfile] = useState({
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+1 234 567 8900',
        organization: 'Disaster Response Team',
        role: 'Drone Operator',
    });

    const handleSave = async () => {
        try {
            await AsyncStorage.setItem('userProfile', JSON.stringify(profile));
            setIsEditing(false);
            Alert.alert('Success', 'Profile updated successfully');
        } catch (error) {
            Alert.alert('Error', 'Failed to save profile');
        }
    };

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={[styles.backText, { color: theme.colors.primary }]}>‹ Back</Text>
                </TouchableOpacity>
                <Text style={[styles.title, { color: theme.colors.text }]}>Profile</Text>
                <TouchableOpacity onPress={() => isEditing ? handleSave() : setIsEditing(true)}>
                    <Text style={[styles.editButton, { color: theme.colors.primary }]}>
                        {isEditing ? 'Save' : 'Edit'}
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={styles.avatarContainer}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                        {profile.name.split(' ').map(n => n[0]).join('')}
                    </Text>
                </View>
                {isEditing && (
                    <TouchableOpacity style={styles.changePhotoButton}>
                        <Text style={styles.changePhotoText}>Change Photo</Text>
                    </TouchableOpacity>
                )}
            </View>

            <View style={styles.form}>
                <View style={styles.field}>
                    <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Name</Text>
                    <TextInput
                        style={[styles.input, {
                            backgroundColor: theme.colors.card,
                            color: theme.colors.text,
                            borderColor: theme.colors.border,
                        }]}
                        value={profile.name}
                        onChangeText={(text) => setProfile({ ...profile, name: text })}
                        editable={isEditing}
                    />
                </View>

                <View style={styles.field}>
                    <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Email</Text>
                    <TextInput
                        style={[styles.input, {
                            backgroundColor: theme.colors.card,
                            color: theme.colors.text,
                            borderColor: theme.colors.border,
                        }]}
                        value={profile.email}
                        onChangeText={(text) => setProfile({ ...profile, email: text })}
                        editable={isEditing}
                        keyboardType="email-address"
                    />
                </View>

                <View style={styles.field}>
                    <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Phone</Text>
                    <TextInput
                        style={[styles.input, {
                            backgroundColor: theme.colors.card,
                            color: theme.colors.text,
                            borderColor: theme.colors.border,
                        }]}
                        value={profile.phone}
                        onChangeText={(text) => setProfile({ ...profile, phone: text })}
                        editable={isEditing}
                        keyboardType="phone-pad"
                    />
                </View>

                <View style={styles.field}>
                    <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Organization</Text>
                    <TextInput
                        style={[styles.input, {
                            backgroundColor: theme.colors.card,
                            color: theme.colors.text,
                            borderColor: theme.colors.border,
                        }]}
                        value={profile.organization}
                        onChangeText={(text) => setProfile({ ...profile, organization: text })}
                        editable={isEditing}
                    />
                </View>

                <View style={styles.field}>
                    <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Role</Text>
                    <TextInput
                        style={[styles.input, {
                            backgroundColor: theme.colors.card,
                            color: theme.colors.text,
                            borderColor: theme.colors.border,
                        }]}
                        value={profile.role}
                        onChangeText={(text) => setProfile({ ...profile, role: text })}
                        editable={isEditing}
                    />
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
    editButton: {
        fontSize: 16,
        fontWeight: '600',
    },
    avatarContainer: {
        alignItems: 'center',
        marginVertical: 32,
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#007AFF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontSize: 48,
        fontWeight: 'bold',
        color: 'white',
    },
    changePhotoButton: {
        marginTop: 16,
    },
    changePhotoText: {
        color: '#007AFF',
        fontSize: 16,
    },
    form: {
        padding: 16,
    },
    field: {
        marginBottom: 24,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
    },
});

export default ProfileScreen;
