import React from 'react';
import { Text, View, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

type GameCardProps = {
    name: string;
    description: string;
    icon: 'link-outline' | 'checkmark-circle-outline' | 'close-circle-outline' | 'grid-outline';
};

export const GameCard: React.FC<GameCardProps> = ({ name, description, icon }) => {
    return (
        <TouchableOpacity style={styles.card}>
            <Ionicons name={icon} size={width * 0.08} color="#fff" style={styles.icon} />
            <View style={styles.textContainer}>
                <Text style={styles.gameText}>{name}</Text>
                <Text style={styles.description} numberOfLines={2}>{description}</Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#66bb6a',
        padding: width * 0.04,
        marginVertical: 8,
        borderRadius: 10,
        width: '100%',
    },
    icon: {
        marginRight: width * 0.04,
    },
    textContainer: {
        flex: 1,
    },
    gameText: {
        fontSize: width * 0.05,
        fontWeight: 'bold',
        color: '#fff',
    },
    description: {
        fontSize: width * 0.04,
        color: '#e0f2f1',
        flexWrap: 'wrap',
    },
});

export default GameCard;
