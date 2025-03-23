import Instructions from "@/components/screens/trueOrFalse/Instructions";
import { trueOrFalseData } from "@/components/screens/trueOrFalse/TrueOrFalseData.ts";
import React, { useState } from "react";
import { View, Text, StyleSheet, Button, ScrollView } from "react-native";

const TrueOrFalseGame = (): JSX.Element => {
    const [gameStarted, setGameStarted] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [userAnswer, setUserAnswer] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [score, setScore] = useState(0);

    const handleAnswer = (answer: string) => {
        const correct = trueOrFalseData[currentIndex].answer === answer;
        setUserAnswer(answer);
        setIsCorrect(correct);

        if (correct) {
            setScore(score + 1);
        }
    };

    const handleNextQuestion = () => {
        if (currentIndex < trueOrFalseData.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setUserAnswer(null);
            setIsCorrect(null);
        }
    };

    const handleFinishGame = () => {
        alert(`¡Juego terminado! Tu puntuación final es ${score} de ${trueOrFalseData.length}`);
    };

    const startGame = () => {
        setGameStarted(true);
    };

    const currentQuestion = trueOrFalseData[currentIndex];

    return (
        <ScrollView style={styles.container}>
            {!gameStarted ? (
                <View style={styles.instructionsContainer}>
                    <Instructions />
                    <Button title="Comenzar Juego" onPress={startGame} />
                </View>
            ) : (
                <View>
                    <Text style={styles.title}>Juego de Falso o Verdadero</Text>

                    <View style={styles.questionContainer}>
                        <Text style={styles.question}>Pregunta {currentIndex + 1}:</Text>
                        <Text style={styles.text}>{currentQuestion.question}</Text>

                        {userAnswer === null && (
                            <View style={styles.buttonContainer}>
                                <Button
                                    title="Verdadero"
                                    onPress={() => handleAnswer("Verdadero")}
                                />
                                <Button
                                    title="Falso"
                                    onPress={() => handleAnswer("Falso")}
                                />
                            </View>
                        )}

                        {userAnswer && (
                            <Text style={[styles.feedback, { color: isCorrect ? "green" : "red" }]}>
                                {isCorrect ? "¡Correcto!" : "Incorrecto."}
                            </Text>
                        )}

                        {userAnswer && (
                            <Text style={styles.explanation}>
                                Explicación: {currentQuestion.explanation}
                            </Text>
                        )}
                    </View>

                    {userAnswer && currentIndex < trueOrFalseData.length - 1 && (
                        <Button
                            title="Siguiente pregunta"
                            onPress={handleNextQuestion}
                        />
                    )}

                    {currentIndex === trueOrFalseData.length - 1 && userAnswer && (
                        <Button
                            title="Terminar juego"
                            onPress={handleFinishGame}
                        />
                    )}

                    <Text style={styles.score}>Puntuación: {score} de {trueOrFalseData.length}</Text>
                </View>
            )}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#f5f5f5",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 10,
    },
    instructionsContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 20,
    },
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
    buttonContainer: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginVertical: 10,
    },
    feedback: {
        fontSize: 16,
        marginVertical: 10,
    },
    explanation: {
        fontSize: 14,
        color: "#555",
    },
    score: {
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 20,
        textAlign: "center",
    },
});

export default TrueOrFalseGame;
