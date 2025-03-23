import { questions } from "@/components/data";
import QuestionCard from "@/components/screens/QuestionCard";
import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

const MultipleSelection = (): JSX.Element => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [isFinished, setIsFinished] = useState(false);
    const [score, setScore] = useState(0);

    const handleAnswer = (option: string) => {
        setSelectedOption(option);
        if (option === questions[currentQuestion].correctAnswer) {
            setScore(score + 1);
        }
    };

    const handleNextQuestion = () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
            setSelectedOption(null);
        } else {
            setIsFinished(true);
        }
    };

    return (
        <View style={styles.container}>
            {isFinished ? (
                <View style={styles.resultContainer}>
                    <Text style={styles.resultText}>¡Juego terminado!</Text>
                    <Text style={styles.resultText}>Tu puntaje: {score} / {questions.length}</Text>
                </View>
            ) : (
                <>
                    <QuestionCard
                        question={questions[currentQuestion].question}
                        options={questions[currentQuestion].options}
                        correctAnswer={questions[currentQuestion].correctAnswer}
                        selectedOption={selectedOption}
                        onSelect={handleAnswer}
                    />
                    {selectedOption && (
                        <TouchableOpacity style={styles.nextButton} onPress={handleNextQuestion}>
                            <Text style={styles.nextButtonText}>Siguiente pregunta</Text>
                        </TouchableOpacity>
                    )}
                </>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
        padding: 20,
    },
    nextButton: {
        backgroundColor: "#28a745",
        padding: 10,
        borderRadius: 5,
        marginTop: 20,
    },
    nextButtonText: {
        color: "#fff",
        fontSize: 16,
    },
    resultContainer: {
        alignItems: "center",
    },
    resultText: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 10,
    },
});

export default MultipleSelection;
