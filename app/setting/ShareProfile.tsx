import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export function ShareProfile() {
    const handleShare = (platform: string) => {
        Alert.alert(`Compartir en ${platform}`, `Tu perfil se compartirá en ${platform}.`);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Compartir Perfil</Text>

            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.button} onPress={() => handleShare('Facebook')}>
                    <Ionicons name="logo-facebook" size={24} color="#fff" style={styles.icon} />
                    <Text style={styles.buttonText}>Compartir en Facebook</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.button} onPress={() => handleShare('Twitter')}>
                    <Ionicons name="logo-twitter" size={24} color="#fff" style={styles.icon} />
                    <Text style={styles.buttonText}>Compartir en Twitter</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.button} onPress={() => handleShare('Instagram')}>
                    <Ionicons name="logo-instagram" size={24} color="#fff" style={styles.icon} />
                    <Text style={styles.buttonText}>Compartir en Instagram</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.button} onPress={() => handleShare('WhatsApp')}>
                    <Ionicons name="logo-whatsapp" size={24} color="#fff" style={styles.icon} />
                    <Text style={styles.buttonText}>Compartir en WhatsApp</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f4f4f9',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
    },
    title: {
        fontSize: width < 400 ? 24 : 32,
        fontWeight: '600',
        color: '#2C3E50',
        marginBottom: 20,
    },
    buttonContainer: {
        width: '100%',
        marginTop: 20,
    },
    button: {
        backgroundColor: '#007BFF',
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
        alignItems: 'center',
        flexDirection: 'row',
    },
    icon: {
        marginRight: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: width < 400 ? 16 : 18,
        fontWeight: '500',
    },
});

export default ShareProfile;
