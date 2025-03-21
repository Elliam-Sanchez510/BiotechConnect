import WordSearchGrid from "@/screens/WordSearchGrid";
import WordSearchInstructions from "@/screens/WordSearchInstructions";
import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

const WordSearch = () => {
    const [wordsFound, setWordsFound] = useState<string[]>([]);

    const handleWordFound = (word: string) => {
        if (!wordsFound.includes(word)) {
            setWordsFound((prev) => [...prev, word]);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Sopa de Letras de Biología</Text>
            <WordSearchInstructions />
            <WordSearchGrid onWordFound={handleWordFound} />

            <View style={styles.foundWords}>
                <Text style={styles.subtitle}>Palabras encontradas:</Text>
                <Text style={styles.foundText}>
                    {wordsFound.join(", ") || "Ninguna"}
                </Text>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 10,
        backgroundColor: "#e8f5e9",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#1b5e20",
        marginBottom: 20,
    },
    foundWords: {
        marginTop: 20,
        alignItems: "center",
    },
    subtitle: {
        fontSize: 18,
        fontWeight: "bold",
    },
    foundText: {
        fontSize: 16,
        fontStyle: "italic",
    },
});

export default WordSearch;
