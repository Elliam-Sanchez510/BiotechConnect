import React from "react";
import { Text, View, StyleSheet, TouchableOpacity } from "react-native";

const BindInstructions = ({ onStartGame }: { onStartGame: () => void }) => {
    return (
        <View style={styles.instructionsContainer}>
            <Text style={styles.instructionsTitle}>Instrucciones:</Text>
            <Text style={styles.instructions}>1. Lee cada definición en la columna A y encuentra su correspondencia en la columna B.</Text>
            <Text style={styles.instructions}>2. Usa una línea para unir la pregunta de la columna A con la respuesta correcta de la columna B.</Text>
            <Text style={styles.instructions}>3. Verifica tus respuestas y lee las explicaciones para reforzar el conocimiento.</Text>

            <TouchableOpacity style={styles.startButton} onPress={onStartGame}>
                <Text style={styles.buttonText}>Comenzar Juego</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    instructionsContainer: {
        padding: 20,
    },
    instructionsTitle: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 10,
    },
    instructions: {
        fontSize: 16,
        marginBottom: 5,
    },
    startButton: {
        marginTop: 20,
        backgroundColor: "#007BFF",
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 5,
        alignItems: "center",
    },
    buttonText: {
        color: "#FFF",
        fontSize: 16,
    },
});

export default BindInstructions;
