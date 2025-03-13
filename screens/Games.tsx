import React from 'react';
import { View, Text, StyleSheet, Dimensions, ScrollView, TouchableOpacity } from 'react-native';

const { width } = Dimensions.get('window');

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
                style={{ backgroundColor: "#2e7d32", padding: 10, borderRadius: 5, marginBottom: 10 }}>
                <Text>Juegos</Text>
            </TouchableOpacity>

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
