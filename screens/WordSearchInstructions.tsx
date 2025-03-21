import React from "react";
import { View, Text, StyleSheet } from "react-native";

const WordSearchInstructions = () => {
    return (
        <View style={styles.instructions}>
            <Text style={styles.title}>Instrucciones:</Text>
            <Text style={styles.text}>
                Encuentra las palabras relacionadas con la biología que están escondidas
                en la sopa de letras. Las palabras pueden estar en cualquier dirección:
                horizontal, vertical o diagonal.
            </Text>

            <Text style={styles.title}>Palabras para encontrar:</Text>
            <Text style={styles.words}>
                Células, ADN, Fotosíntesis, Órgano, Tejido, Especie, Mitosis, Clorofila,
                Bacteria, Ecosistema, Genética, Enzima, Respiración
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    instructions: {
        margin: 10,
        padding: 10,
        backgroundColor: "#f5f5f5",
        borderRadius: 10,
    },
    title: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 5,
    },
    text: {
        fontSize: 14,
        marginBottom: 10,
    },
    words: {
        fontSize: 14,
        fontStyle: "italic",
    },
});

export default WordSearchInstructions;
