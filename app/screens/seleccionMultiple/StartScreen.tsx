import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface StartScreenProps {
    onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Trivia de Conocimiento</Text>
            <Text style={styles.subtitle}>Responde 10 preguntas y pon a prueba tus conocimientos</Text>

            <TouchableOpacity
                style={styles.startButton}
                onPress={onStart}
            >
                <Text style={styles.startButtonText}>Comenzar Juego</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#2E7D32',
        marginBottom: 15,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 18,
        color: '#6C757D',
        textAlign: 'center',
        marginBottom: 40,
        paddingHorizontal: 20,
    },
    startButton: {
        backgroundColor: '#4CAF50',
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 5,
    },
    startButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default StartScreen;