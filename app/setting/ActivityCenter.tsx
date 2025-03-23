import React from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const activities = [
    { id: 1, title: 'Publicación en Facebook', icon: 'logo-facebook' },
    { id: 2, title: 'Me gusta en Instagram', icon: 'logo-instagram' },
    { id: 3, title: 'Comentario en Twitter', icon: 'logo-twitter' },
    { id: 4, title: 'Nuevo seguidor en LinkedIn', icon: 'logo-linkedin' },
    { id: 5, title: 'Mensaje en WhatsApp', icon: 'logo-whatsapp' },
];

export function ActivityCenter() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Centro de Actividades</Text>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                {activities.map((activity) => (
                    <View key={activity.id} style={styles.activityItem}>
                        <Ionicons name={activity.icon} size={24} color="#007BFF" />
                        <Text style={styles.activityText}>{activity.title}</Text>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f4f4f9',
    },
    title: {
        fontSize: width < 400 ? 24 : 32,
        fontWeight: '600',
        color: '#2C3E50',
        marginBottom: 20,
    },
    scrollContainer: {
        paddingBottom: 20,
    },
    activityItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
    },
    activityText: {
        marginLeft: 10,
        fontSize: width < 400 ? 16 : 18,
        color: '#333',
    },
});

export default ActivityCenter;
