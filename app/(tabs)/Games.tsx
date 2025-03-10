import GameList from '@/components/games/GameList';
import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';

interface GamesProps {
    navigation: any;
  }

const { width } = Dimensions.get('window');

export function Games() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Juegos Educativos</Text>
            <Text style={styles.subtitle}>
                📖 Aprende biología de forma divertida con nuestros juegos diseñados
                para desafiar tu conocimiento y reforzar conceptos clave.
            </Text>
            
            <GameList />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#e8f5e9',
        paddingHorizontal: width * 0.05,
        paddingTop: 20,
    },
    title: {
        fontSize: width * 0.07,
        fontWeight: 'bold',
        color: '#2e7d32',
        textAlign: 'center',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: width * 0.045,
        color: '#388e3c',
        textAlign: 'center',
        marginBottom: 20,
    },
});

export default Games;
