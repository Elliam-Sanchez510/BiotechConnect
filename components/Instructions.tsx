import React from "react";
import { Text, View, StyleSheet } from "react-native";

const Instructions = () => {
    return (
        <View>
            <Text style={styles.instructionsTitle}>Instrucciones:</Text>
            <Text style={styles.instructions}>1. Lee cada afirmación cuidadosamente.</Text>
            <Text style={styles.instructions}>2. Responde con "Verdadero" o "Falso".</Text>
            <Text style={styles.instructions}>3. Compara tus respuestas con las explicaciones para aprender más sobre biología.</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    instructionsTitle: {
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 20,
        marginBottom: 10,
    },
    instructions: {
        fontSize: 16,
        marginBottom: 5,
    },
});

export default Instructions;
