import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from "expo-router";
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import GameCard from './GameCard';

const Games = (): JSX.Element => {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Text style={styles.subtitle}>
                Aprende biología de forma divertida con nuestros juegos diseñados
                para desafiar tu conocimiento y reforzar conceptos clave.
            </Text>

            <Text style={styles.title}>Elige tu reto:</Text>

            <View style={styles.cardContainer}>
                <GameCard
                    title="Unir con una raya"
                    description="Relaciona términos biológicos con sus definiciones."
                    icon={<MaterialIcons name="link" size={24} color="#1b5e20" />}
                    onPress={() => router.push("/Joinwithadash")}
                />

                <GameCard
                    title="Selección Múltiple"
                    description="Responde preguntas y pon a prueba tus conocimientos."
                    icon={<FontAwesome5 name="check-circle" size={24} color="#1b5e20" />}
                    onPress={() => router.push("/MultipleSelection")}
                />

                <GameCard
                    title="Falso o Verdadero"
                    description="Descubre mitos y verdades sobre la biología."
                    icon={<Ionicons name="help-circle" size={24} color="#1b5e20" />}
                    onPress={() => router.push("/TrueOrFalse")}
                />

                <GameCard
                    title="Sopa de Letras"
                    description="Encuentra palabras clave sobre biología en el menor tiempo posible."
                    icon={<FontAwesome5 name="font" size={24} color="#1b5e20" />}
                    onPress={() => router.push("/WordSearch")}
                />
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
        fontWeight: 'bold',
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
        padding: 20,
        width: '95%',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 6,
    },
});

export default Games;
