import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface GamesProps {
    navigation: any;
}

const Games = ({ navigation }: GamesProps): JSX.Element => {
    return (
        <View style={styles.container}>
            <Text style={styles.subtitle}>
                📖 Aprende biología de forma divertida con nuestros juegos diseñados
                para desafiar tu conocimiento y reforzar conceptos clave.
            </Text>
            <TouchableOpacity
                onPress={() => navigation.navigate("Juegos")}
                style={styles.button}
            >
                <Text style={styles.buttonText}>Ver lista de Juegos</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#e8f5e9',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 20,
        paddingHorizontal: 20,
    },
    subtitle: {
        color: '#388e3c',
        textAlign: 'center',
        marginBottom: 20,
        fontSize: 16,
    },
    button: {
        backgroundColor: "#2e7d32",
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 5,
        marginBottom: 10,
        justifyContent: 'center',
        alignItems: 'center',
        maxWidth: '80%',
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
    },
});

export default Games;
