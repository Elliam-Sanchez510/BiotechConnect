import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from "expo-router";

const Games = (): JSX.Element => {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Text style={styles.subtitle}>
                📖 Aprende biología de forma divertida con nuestros juegos diseñados
                para desafiar tu conocimiento y reforzar conceptos clave.
            </Text>

            <Text style={styles.title}>Elige tu reto:</Text>

            <View style={styles.cardContainer}>
                <TouchableOpacity
                    style={styles.gameCard}
                    onPress={() => router.push("/Joinwithadash")}
                >
                    <Text style={styles.gameTitle}>Unir con una raya 🔗</Text>
                    <Text style={styles.gameDescription}>
                        Relaciona términos biológicos con sus definiciones.
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.gameCard}
                    onPress={() => router.push("/MultipleSelection")}
                >
                    <Text style={styles.gameTitle}>Selección Múltiple ✅</Text>
                    <Text style={styles.gameDescription}>
                        Responde preguntas y pon a prueba tus conocimientos.
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.gameCard}
                    onPress={() => router.push("/TrueOrFalse")}
                >
                    <Text style={styles.gameTitle}>Falso o Verdadero ❌✔️</Text>
                    <Text style={styles.gameDescription}>
                        Descubre mitos y verdades sobre la biología.
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.gameCard}
                    onPress={() => router.push("/WordSearch")}
                >
                    <Text style={styles.gameTitle}>Sopa de Letras 🔠</Text>
                    <Text style={styles.gameDescription}>
                        Encuentra palabras clave sobre biología en el menor tiempo posible.
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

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
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#1b5e20',
    },
    cardContainer: {
        backgroundColor: '#2e7d32',
        borderRadius: 15,
        padding: 15,
        width: '90%',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 6,
    },
    gameCard: {
        backgroundColor: "#ffffff",
        paddingVertical: 12,
        paddingHorizontal: 15,
        borderRadius: 10,
        marginBottom: 10,
        width: '100%',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 3,
    },
    gameTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1b5e20',
    },
    gameDescription: {
        fontSize: 14,
        color: '#4CAF50',
    },
});

export default Games;
