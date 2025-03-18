import React from "react";
import { View, Text, StyleSheet } from "react-native";

type QuestionCardProps = {
    question: string;
    answer: string;
    explanation: string;
    index: number;
};

const QuestionCard = ({ question, answer, explanation, index }: QuestionCardProps) => {
    return (
        <View style={styles.questionContainer}>
            <Text style={styles.question}>Pregunta {index + 1}:</Text>
            <Text style={styles.text}>{question}</Text>
            <Text style={styles.answer}>{answer} ✅</Text>
            <Text style={styles.explanation}>Explicación: {explanation}</Text>
            <View style={styles.separator} />
        </View>
    );
};

const styles = StyleSheet.create({
    questionContainer: {
        marginBottom: 20,
    },
    question: {
        fontSize: 18,
        fontWeight: "bold",
    },
    text: {
        fontSize: 16,
        marginBottom: 5,
    },
    answer: {
        fontSize: 16,
        color: "green",
        marginBottom: 5,
    },
    explanation: {
        fontSize: 14,
        color: "#555",
    },
    separator: {
        height: 1,
        backgroundColor: "#ddd",
        marginVertical: 10,
    },
});

export default QuestionCard;
