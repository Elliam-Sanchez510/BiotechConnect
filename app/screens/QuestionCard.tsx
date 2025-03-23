import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface QuestionCardProps {
    question: string;
    options: string[];
    correctAnswer: string;
    selectedOption: string | null;
    onSelect: (option: string) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, options, correctAnswer, selectedOption, onSelect }) => {
    return (
        <View style={styles.card}>
            <Text style={styles.question}>{question}</Text>
            {options.map((option, index) => (
                <TouchableOpacity
                    key={index}
                    style={[
                        styles.option,
                        selectedOption === option && {
                            backgroundColor: option === correctAnswer ? "green" : "red",
                        },
                    ]}
                    onPress={() => onSelect(option)}
                    disabled={selectedOption !== null}
                >
                    <Text style={styles.optionText}>{option}</Text>
                </TouchableOpacity>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fff",
        padding: 20,
        borderRadius: 10,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 5,
        elevation: 3,
        width: "90%",
        marginBottom: 20,
    },
    question: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 10,
        textAlign: "center",
    },
    option: {
        backgroundColor: "#1e88e5",
        padding: 10,
        borderRadius: 5,
        marginVertical: 5,
        alignItems: "center",
    },
    optionText: {
        color: "#fff",
        fontSize: 16,
    },
});

export default QuestionCard;
