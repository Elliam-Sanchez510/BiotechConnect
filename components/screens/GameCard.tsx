import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface GameCardProps {
    title: string;
    description: string;
    icon: JSX.Element;
    onPress: () => void;
}

const GameCard: React.FC<GameCardProps> = ({ title, description, icon, onPress }) => {
    return (
        <TouchableOpacity style={styles.gameCard} onPress={onPress}>
            <View style={styles.gameContent}>
                {icon}
                <View style={styles.textContainer}>
                    <Text style={styles.gameTitle}>{title}</Text>
                    <Text style={styles.gameDescription}>{description}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    gameCard: {
        backgroundColor: "#ffffff",
        paddingVertical: 15,
        paddingHorizontal: 15,
        borderRadius: 10,
        marginBottom: 15,
        width: '100%',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 3,
    },
    gameContent: {
        flexDirection: "row",
        alignItems: "center",
    },
    textContainer: {
        flex: 1,
    },
    gameTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1b5e20',
    },
    gameDescription: {
        fontSize: 14,
        color: '#4CAF50',
        flexWrap: "wrap",
    },
});

export default GameCard;
