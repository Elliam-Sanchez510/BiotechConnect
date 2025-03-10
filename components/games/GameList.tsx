import React from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions } from 'react-native';
import GameCard from './GameCard';

const { width } = Dimensions.get('window');

const games = [
    { id: '1', name: 'Unir con una raya', description: 'Relaciona términos biológicos con sus definiciones.', icon: 'link-outline' },
    { id: '2', name: 'Selección Múltiple', description: 'Responde preguntas y pon a prueba tus conocimientos.', icon: 'checkmark-circle-outline' },
    { id: '3', name: 'Falso y Verdadero', description: 'Descubre mitos y verdades sobre la biología.', icon: 'close-circle-outline' },
    { id: '4', name: 'Sopa de Letras', description: 'Encuentra palabras clave sobre biología en el menor tiempo posible.', icon: 'grid-outline' }
] as const;

export const GameList = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>🌱 Elige tu reto</Text>
            <FlatList
                data={games}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <GameCard name={item.name} description={item.description} icon={item.icon} />
                )}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#4caf50',
        padding: width * 0.05,
        borderRadius: 15,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 5,
    },
    title: {
        fontSize: width * 0.06,
        fontWeight: 'bold',
        color: '#fff',
        textAlign: 'center',
        marginBottom: 10,
    },
});

export default GameList;
