import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";

interface MatchItemProps {
    text: string;
    onPress: () => void;
    isSelected: boolean;
    isMatched: boolean;
}

const MatchItem: React.FC<MatchItemProps> = ({ text, onPress, isSelected, isMatched }) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={[
                styles.item,
                isSelected && styles.selected,
                isMatched && styles.matched
            ]}
            disabled={isMatched}
        >
            <Text style={styles.text}>{text}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    item: {
        padding: 12,
        borderWidth: 2,
        borderColor: "#000",
        marginVertical: 5,
        borderRadius: 8,
        backgroundColor: "#fff",
    },
    selected: {
        backgroundColor: "#ffeb3b",
    },
    matched: {
        backgroundColor: "#4caf50",
    },
    text: {
        fontSize: 16,
        textAlign: "center",
    },
});

export default MatchItem;
